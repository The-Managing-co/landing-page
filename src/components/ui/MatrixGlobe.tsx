'use client';

import React, { useEffect, useRef } from 'react';

interface MatrixPixel {
  lat: number;
  lon: number;
  isLand: boolean;
  isNode: boolean;
  phase: number;
}

/** Geographic land mask so spherical matrix pixels form recognizable pixelated countries. */
const isWorldLand = (latRad: number, lonRad: number): boolean => {
  const lat = (latRad * 180) / Math.PI;
  let lon = (lonRad * 180) / Math.PI;
  while (lon > 180) lon -= 360;
  while (lon < -180) lon += 360;

  // North America (Alaska, Canada, USA, Mexico, Central America)
  if (lat >= 55 && lat <= 71 && lon >= -166 && lon <= -130) return true;
  if (lat >= 49 && lat <= 71 && lon >= -130 && lon <= -56) {
    if (lat >= 53 && lat <= 63 && lon >= -94 && lon <= -78) return false; // Hudson Bay
    return true;
  }
  if (lat >= 60 && lat <= 82 && lon >= -54 && lon <= -18) return true; // Greenland
  if (lat >= 26 && lat < 49 && lon >= -125 && lon <= -68) {
    if (lat <= 30 && lon >= -97 && lon <= -83) return false; // Gulf of Mexico
    return true;
  }
  if (lat >= 15 && lat < 26 && lon >= -112 && lon <= -87) return true; // Mexico
  if (lat >= 8 && lat < 16 && lon >= -92 && lon <= -77) return true; // Central America

  // South America
  if (lat >= 1 && lat <= 12 && lon >= -79 && lon <= -50) return true;
  if (lat >= -20 && lat < 1 && lon >= -81 && lon <= -35) return true;
  if (lat >= -38 && lat < -20 && lon >= -73 && lon <= -49) return true;
  if (lat >= -55 && lat < -38 && lon >= -74 && lon <= -63) return true;

  // Europe & UK
  if (lat >= 50 && lat <= 59 && lon >= -10 && lon <= 2) return true; // UK & Ireland
  if (lat >= 36 && lat < 55 && lon >= -9 && lon <= 38) return true; // Mainland Europe
  if (lat >= 55 && lat <= 70 && lon >= 5 && lon <= 32) return true; // Scandinavia

  // Africa & Madagascar
  if (lat >= 12 && lat <= 36 && lon >= -17 && lon <= 42) return true; // North Africa
  if (lat >= 4 && lat < 12 && lon >= -15 && lon <= 50) return true; // West/East Horn
  if (lat >= -15 && lat < 4 && lon >= 9 && lon <= 41) return true; // Central Africa
  if (lat >= -34 && lat < -15 && lon >= 14 && lon <= 35) return true; // Southern Africa
  if (lat >= -25 && lat <= -12 && lon >= 44 && lon <= 50) return true; // Madagascar

  // Middle East & Asia
  if (lat >= 13 && lat <= 38 && lon >= 35 && lon <= 62) return true; // Middle East
  if (lat >= 38 && lat <= 73 && lon >= 38 && lon <= 172) return true; // Northern Eurasia
  if (lat >= 8 && lat < 38 && lon >= 66 && lon <= 90) return true; // India
  if (lat >= 19 && lat < 38 && lon >= 90 && lon <= 132) return true; // East Asia / China
  if (lat >= 10 && lat < 22 && lon >= 95 && lon <= 109) return true; // Mainland SE Asia
  if (lat >= 31 && lat <= 45 && lon >= 130 && lon <= 145) return true; // Japan
  if (lat >= -8 && lat <= 8 && lon >= 96 && lon <= 140) return true; // Maritime SE Asia

  // Australia & New Zealand
  if (lat >= -38 && lat <= -12 && lon >= 114 && lon <= 153) return true;
  if (lat >= -46 && lat <= -34 && lon >= 166 && lon <= 178) return true;

  return false;
};

/** Lightweight 3D pixelated matrix globe rendered inside the Hero horizon dome. */
export default function MatrixGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    let width = 0;
    let height = 0;
    let isDark = document.documentElement.classList.contains('dark');

    const observer = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Higher-density spherical pixel grid so countries form crisp pixel silhouettes
    const pixels: MatrixPixel[] = [];
    const latSteps = 44;
    for (let i = 2; i < latSteps - 1; i++) {
      const lat = (Math.PI * i) / latSteps - Math.PI / 2;
      const ringRadius = Math.cos(lat);
      const lonSteps = Math.max(12, Math.round(112 * ringRadius));

      for (let j = 0; j < lonSteps; j++) {
        const lon = (2 * Math.PI * j) / lonSteps - Math.PI;
        const land = isWorldLand(lat, lon);
        const seed = Math.abs(Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1;
        pixels.push({
          lat,
          lon,
          isLand: land,
          isNode: land && seed < 0.08,
          phase: seed * Math.PI * 2,
        });
      }
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let angle = -0.35;
    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        angle += 0.002;
        time += 0.035;
      }

      const rx = Math.max(width * 0.72, 540);
      const ry = Math.max(height * 0.95, 420);
      const centerX = width / 2;
      const centerY = ry + 6;
      const perspectiveBase = 1100;

      // Faint meridian grid arcs
      ctx.lineWidth = 0.75;
      for (let m = 0; m < 6; m++) {
        const mLon = (m * Math.PI) / 6 + angle;
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= 28; s++) {
          const lat = (Math.PI * s) / 28 - Math.PI / 2;
          const x3d = rx * Math.cos(lat) * Math.sin(mLon);
          const y3d = -ry * Math.sin(lat);
          const z3d = rx * Math.cos(lat) * Math.cos(mLon);
          if (z3d <= 0) {
            started = false;
            continue;
          }
          const scale = perspectiveBase / (perspectiveBase + z3d * 0.65);
          const px = centerX + x3d * scale;
          const py = centerY + y3d * scale;
          if (py > height + 10) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.strokeStyle = isDark ? 'rgba(233, 202, 50, 0.07)' : 'rgba(10, 10, 10, 0.05)';
        ctx.stroke();
      }

      // Render crisp pixel squares for countries and ocean matrix grid
      for (let i = 0; i < pixels.length; i++) {
        const pxData = pixels[i];
        const rotLon = pxData.lon + angle;
        const x3d = rx * Math.cos(pxData.lat) * Math.sin(rotLon);
        const y3d = -ry * Math.sin(pxData.lat);
        const z3d = rx * Math.cos(pxData.lat) * Math.cos(rotLon);

        if (z3d <= 0) continue;

        const scale = perspectiveBase / (perspectiveBase + z3d * 0.65);
        const screenX = centerX + x3d * scale;
        const screenY = centerY + y3d * scale;

        if (screenY < -6 || screenY > height + 6 || screenX < -10 || screenX > width + 10) {
          continue;
        }

        const depth = Math.min(1, z3d / rx);
        const edgeFade = Math.max(0, 1 - Math.abs(screenX - centerX) / (width * 0.56));
        const verticalFade = Math.max(0, 1 - screenY / (height * 1.15));
        const alpha = depth * edgeFade * verticalFade;

        if (alpha <= 0.02) continue;

        if (pxData.isNode) {
          const pulse = 0.72 + Math.sin(time + pxData.phase) * 0.28;
          const size = Math.max(3, Math.round(4.2 * scale));
          ctx.fillStyle = isDark
            ? `rgba(233, 202, 50, ${Math.min(1, alpha * 1.65 * pulse)})`
            : `rgba(202, 138, 4, ${Math.min(1, alpha * 1.3 * pulse)})`;
          ctx.fillRect(
            Math.round(screenX - size / 2),
            Math.round(screenY - size / 2),
            size,
            size
          );
        } else if (pxData.isLand) {
          const size = Math.max(2.5, Math.round(3.4 * scale));
          ctx.fillStyle = isDark
            ? `rgba(240, 237, 228, ${Math.min(0.92, alpha * 1.1)})`
            : `rgba(10, 10, 10, ${Math.min(0.58, alpha * 0.7)})`;
          ctx.fillRect(
            Math.round(screenX - size / 2),
            Math.round(screenY - size / 2),
            size,
            size
          );
        } else {
          const size = Math.max(1.5, Math.round(2 * scale));
          ctx.fillStyle = isDark
            ? `rgba(240, 237, 228, ${alpha * 0.16})`
            : `rgba(10, 10, 10, ${alpha * 0.1})`;
          ctx.fillRect(
            Math.round(screenX - size / 2),
            Math.round(screenY - size / 2),
            size,
            size
          );
        }
      }

      if (!reducedMotion) {
        frameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full block" />;
}

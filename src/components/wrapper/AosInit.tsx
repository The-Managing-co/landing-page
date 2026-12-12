'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

/** Initializes AOS once on the client for scroll-triggered animations. */
export default function AosInit() {
  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: 'ease-out-cubic',
      once: true,
      offset: 40,
    });
  }, []);

  return null;
}

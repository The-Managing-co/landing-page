import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import AosInit from '../components/wrapper/AosInit';
import './globals.css';

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'The Managing Co',
  description: 'It is a digital agency provide Web Development, AI Development, Mobile App Development and SEO Services.',
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className={`${geistSans.className} font-sans antialiased bg-white text-zinc-950 dark:bg-[#09090b] dark:text-neutral-100 selection:bg-cyan-500 selection:text-black transition-colors duration-300`}>
        <AosInit />
        {children}
      </body>
    </html>
  );
}
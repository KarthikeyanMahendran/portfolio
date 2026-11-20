import { Lexend, Plus_Jakarta_Sans } from 'next/font/google';
import localFont from 'next/font/local';

/*
 * Geist, self-hosted via next/font/local (files ship with the `geist` package).
 * Loaded here instead of `geist/font/*` so the mono face also gets a metric-matched
 * fallback (`adjustFontFallback`). `display: optional` (fonts are preloaded) guarantees
 * zero layout shift: the face is used if it arrives in the first ~100ms, never swapped later.
 */
export const geistSans = localFont({
  src: '../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2',
  variable: '--font-geist-sans',
  weight: '100 900',
  display: 'optional',
  adjustFontFallback: 'Arial',
});

export const geistMono = localFont({
  src: '../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2',
  variable: '--font-geist-mono',
  weight: '100 900',
  display: 'optional',
  adjustFontFallback: 'Arial',
  fallback: ['ui-monospace', 'monospace'],
});

/** Lexend — the ZenoHosp product font, used only inside the ZenoHosp simulation. */
export const lexend = Lexend({
  subsets: ['latin'],
  variable: '--font-lexend',
  display: 'swap',
  preload: false,
});

/** Plus Jakarta Sans — the Influenzo product font, used only in its simulation. */
export const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  preload: false,
});

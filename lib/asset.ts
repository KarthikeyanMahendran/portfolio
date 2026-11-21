/**
 * Prefix for files in /public. Empty on Vercel; '/portfolio' on GitHub Pages
 * (project sites are served from a sub-path). next/image and plain links don't add it.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const asset = (path: string): string => `${basePath}${path}`;

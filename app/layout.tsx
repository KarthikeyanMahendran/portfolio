import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { UiProvider } from '@/components/providers/UiProvider';
import { profile } from '@/content/profile';
import { siteUrl } from '@/content/site';
import { prePaintScript } from '@/lib/prePaint';
import { geistMono, geistSans, jakarta, lexend } from './fonts';
import '@/styles/globals.css';

const title = `${profile.name} — Full-Stack Engineer`;
const description =
  'Full-stack engineer building multi-tenant platforms: hospital software live in 3+ hospitals for 5,000+ patients, plus mail and exam systems used by thousands.';

export const metadata: Metadata = {
  // Origin only: Next adds the base path itself to generated image URLs.
  metadataBase: new URL(new URL(siteUrl).origin),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  applicationName: profile.handle,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    'Karthikeyan Mahendran',
    'Full-Stack Engineer',
    'Backend Engineer',
    'Spring Boot',
    'React',
    'Distributed Systems',
    'Multi-tenant',
    'MCP',
    'LLM tooling',
    'Chennai',
  ],
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    type: 'profile',
    url: `${siteUrl}/`,
    siteName: profile.handle,
    title,
    description,
    firstName: 'Karthikeyan',
    lastName: 'Mahendran',
  },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
};

/* Literal colours are required here by the browser chrome API; they mirror --c-bg. */
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0b' },
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
  ],
  colorScheme: 'dark light',
  width: 'device-width',
  initialScale: 1,
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: 'Member of Technical Staff Intern',
  worksFor: { '@type': 'Organization', name: 'ZenoHosp (ZenloCare Pvt Ltd)' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: profile.education.school },
  address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressCountry: 'IN' },
  sameAs: [profile.links.linkedin.href, ...profile.links.github.map((g) => g.href)],
  knowsAbout: [
    'Java',
    'Spring Boot',
    'React',
    'PostgreSQL',
    'Apache Kafka',
    'Docker',
    'MLflow',
    'MCP',
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-recruiter="false"
      data-boot="pending"
      className={`${geistSans.variable} ${geistMono.variable} ${lexend.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaintScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body>
        <UiProvider>{children}</UiProvider>
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}

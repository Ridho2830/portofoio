import { SmoothScroll } from '@/components/SmoothScroll';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { getSiteUrl } from '@/lib/site-url';
import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Inter } from 'next/font/google';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-instrument-serif'
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: '#0A0A0B',
  width: 'device-width',
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PORTFOLIO_CONTENT.site.fullName} — ${PORTFOLIO_CONTENT.site.role}`,
    template: `%s | ${PORTFOLIO_CONTENT.site.fullName}`
  },
  description:
    "Portfolio of Rafly Ridho' Sukardi — Software & AI Engineer building fast, reliable Next.js, TypeScript, Laravel, and applied AI/ML products.",
  keywords: [
    "Rafly Ridho' Sukardi",
    'Rafly Sukardi',
    'Software Engineer Indonesia',
    'Full-Stack Developer',
    'Next.js TypeScript Engineer',
    'Applied AI Developer',
    'University of Mataram Informatics'
  ],
  authors: [{ name: PORTFOLIO_CONTENT.site.fullName, url: siteUrl }],
  creator: PORTFOLIO_CONTENT.site.fullName,
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: `${PORTFOLIO_CONTENT.site.fullName} — Portfolio`,
    title: `${PORTFOLIO_CONTENT.site.fullName} — ${PORTFOLIO_CONTENT.site.role}`,
    description:
      'Full-stack web applications, grounded AI integrations, and spatial mobile systems built with clean architecture and restrained editorial craft.'
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PORTFOLIO_CONTENT.site.fullName} — ${PORTFOLIO_CONTENT.site.role}`,
    description:
      'Full-stack web applications, grounded AI integrations, and spatial mobile systems.'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PORTFOLIO_CONTENT.site.fullName,
    jobTitle: PORTFOLIO_CONTENT.site.role,
    url: siteUrl,
    email: `mailto:${PORTFOLIO_CONTENT.site.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mataram',
      addressRegion: 'West Nusa Tenggara',
      addressCountry: 'ID'
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'University of Mataram'
    },
    sameAs: PORTFOLIO_CONTENT.footer.socials.map((s) => s.href)
  };

  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-bg text-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

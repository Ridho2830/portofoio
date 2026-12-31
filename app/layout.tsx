import { SmoothScroll } from '@/components/SmoothScroll';
import { getSiteUrl } from '@/lib/site-url';
import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap'
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap'
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap'
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0A0D0C' },
    { media: '(prefers-color-scheme: light)', color: '#F5F7F6' }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rafly Ridho' Sukardi — Software & AI Engineer",
    template: "%s | Rafly Ridho' Sukardi"
  },
  description:
    "Personal portfolio of Rafly Ridho' Sukardi — Software & AI Engineer building full-stack Next.js/Laravel platforms, applied AI systems, and spatial mobile applications from Mataram, Indonesia.",
  keywords: [
    "Rafly Ridho' Sukardi",
    'Software Engineer',
    'AI Engineer',
    'Full-Stack Developer',
    'Next.js',
    'TypeScript',
    'Laravel',
    'TensorFlow Lite',
    'Unity AR',
    'Mataram Indonesia'
  ],
  authors: [{ name: "Rafly Ridho' Sukardi" }],
  creator: "Rafly Ridho' Sukardi",
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: "Rafly Ridho' Sukardi",
    title: "Rafly Ridho' Sukardi — Software & AI Engineer",
    description:
      'Full-stack web architecture, applied machine learning, and spatial mobile systems.'
  },
  twitter: {
    card: 'summary_large_image',
    title: "Rafly Ridho' Sukardi — Software & AI Engineer",
    description:
      'Full-stack web architecture, applied machine learning, and spatial mobile systems.'
  },
  robots: {
    index: true,
    follow: true
  }
};

// Synchronous pre-paint script to prevent wrong-theme flash (FOUC).
// Uses saved localStorage preference when set; otherwise follows OS light mode or defaults to dark obsidian violet.
const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('rafly-theme');var t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.setAttribute('data-theme',t);document.documentElement.style.colorScheme=t;}catch(e){}})();`;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-bg font-sans text-primary antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

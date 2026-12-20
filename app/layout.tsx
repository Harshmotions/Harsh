import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import JsonLd from '@/components/JsonLd';
import { person, website } from '@/lib/seo';
import './globals.css';

// The fonts live in app/fonts, so a build never has to download them from Google Fonts
// (a failed download there once broke a Vercel build). Each file is the variable Latin file
// Google served for these weights, and every weight gets its own face pointing at it, as in
// Google's own stylesheet, so text renders exactly as before. Characters outside Latin fall
// back to the system font, as they did then. The size-matched stand-in fonts shown until a
// font loads are declared in globals.css with Google's exact numbers, so nothing shifts.

const sora = localFont({
  variable: '--font-sora',
  src: [
    { path: './fonts/sora-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/sora-latin.woff2', weight: '500', style: 'normal' },
    { path: './fonts/sora-latin.woff2', weight: '600', style: 'normal' },
    { path: './fonts/sora-latin.woff2', weight: '700', style: 'normal' },
    { path: './fonts/sora-latin.woff2', weight: '800', style: 'normal' },
  ],
  adjustFontFallback: false,
  fallback: ['Sora Fallback'],
  display: 'swap',
});

const bricolage = localFont({
  variable: '--font-bricolage',
  src: [
    { path: './fonts/bricolage-grotesque-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/bricolage-grotesque-latin.woff2', weight: '600', style: 'normal' },
  ],
  declarations: [{ prop: 'font-stretch', value: '100%' }],
  adjustFontFallback: false,
  fallback: ['Bricolage Grotesque Fallback'],
  display: 'swap',
});

const inter = localFont({
  variable: '--font-inter',
  src: [
    { path: './fonts/inter-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/inter-latin.woff2', weight: '500', style: 'normal' },
    { path: './fonts/inter-latin.woff2', weight: '600', style: 'normal' },
  ],
  adjustFontFallback: false,
  fallback: ['Inter Fallback'],
  display: 'swap',
});

const playfair = localFont({
  variable: '--font-playfair',
  // Only ever used in italic ("by" in the logo, the hero's last word); skipping the
  // upright face saves a preloaded ~38 KB font file on every page.
  src: [
    { path: './fonts/playfair-display-italic-latin.woff2', weight: '400', style: 'italic' },
    { path: './fonts/playfair-display-italic-latin.woff2', weight: '700', style: 'italic' },
  ],
  adjustFontFallback: false,
  fallback: ['Playfair Display Fallback'],
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.motionbyharsh.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Harsh Powar | Motion Designer',
    template: '%s | Harsh Powar',
  },
  description:
    'Performance ads, motion graphics, and long-form edits for brands that measure what works.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Harsh Powar',
    title: 'Harsh Powar | Motion Designer',
    description:
      'Performance ads, motion graphics, and long-form edits for brands that measure what works.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Harsh Powar | Motion Designer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Harsh Powar | Motion Designer',
    description:
      'Performance ads, motion graphics, and long-form edits for brands that measure what works.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // The inline script below sets attributes on <html> before hydration
    <html lang="en" className={`${bricolage.variable} ${sora.variable} ${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        {/* First visit to the home page in a session: show the intro (components/IntroLoader)
            and hold the hero's entrance until it lifts. Runs before first paint so neither
            the intro nor the hero flashes. --intro is cleared once everything has played,
            so a later client-side visit to the home page starts the hero straight away. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(location.pathname==='/'&&!sessionStorage.getItem('mbh-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){sessionStorage.setItem('mbh-intro','1');var d=document.documentElement;d.setAttribute('data-intro','');d.style.setProperty('--intro','1.45s');setTimeout(function(){d.removeAttribute('data-intro');d.style.removeProperty('--intro')},6500)}}catch(e){}`,
          }}
        />
        {/* Zoom for the hero composition on screens past 1440px (see .hero-grid in
            globals.css): as large as fits a centred box about 76% of the screen wide
            (never less than the 1344px design) and the full-screen hero's height
            (412px design height, minus ~170px for the nav and breathing room).
            Set before first paint so the hero never jumps. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;function z(){var w=innerWidth,h=innerHeight,s=1;if(w>=1440){var box=Math.min(w-96,Math.max(1344,0.76*w));s=Math.max(1,Math.min(box/1344,(h-170)/412,1.8))}d.style.setProperty('--hero-zoom',s.toFixed(4))}z();addEventListener('resize',z)})();`,
          }}
        />
      </head>
      <body className="antialiased">
        {/* Who the site is about, for search engines: Harsh Powar, Motion Designer */}
        <JsonLd data={{ '@context': 'https://schema.org', '@graph': [person, website] }} />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

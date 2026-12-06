import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { site } from '@/lib/site';

// Fonts are self-hosted with next/font/local (exact latin woff2 files Google Fonts serves, same families,
// weights, styles, display and CSS variables) so builds never fetch fonts.googleapis.com: next/font/google
// randomly failed builds (vercel/next.js#99114). Google's size-adjusted fallback faces live in the global CSS.
const inter = localFont({
  src: [{ path: "./fonts/inter-latin.woff2", weight: "100 900", style: "normal" }],
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  variable: "--font-inter", display: "swap", adjustFontFallback: false, fallback: ["Inter Fallback"],
});
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-600-latin.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-700-latin.woff2", weight: "700", style: "normal" },
    { path: "./fonts/poppins-800-latin.woff2", weight: "800", style: "normal" },
  ],
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  variable: "--font-poppins", display: "swap", adjustFontFallback: false, fallback: ["Poppins Fallback"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://riverbendhvac.com'),
  title: {
    default: `${site.name} | Chattanooga's 24/7 HVAC Experts`,
    template: `%s | ${site.name}`,
  },
  description: `${site.shortPitch} Call ${site.phone} for a free estimate.`,
  keywords: [
    'Chattanooga HVAC',
    'AC repair Chattanooga',
    'Chattanooga heating',
    'HVAC contractor TN',
    'emergency HVAC Chattanooga',
    'Carrier dealer Chattanooga',
    'Hixson HVAC',
    'Ooltewah HVAC',
    'Cleveland TN HVAC',
    'Ringgold GA HVAC',
  ],
  openGraph: {
    type: 'website',
    title: `${site.name} | Chattanooga's 24/7 HVAC Experts`,
    description: site.shortPitch,
    url: 'https://riverbendhvac.com',
    siteName: site.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | Chattanooga's 24/7 HVAC Experts`,
    description: site.shortPitch,
  },
  robots: { index: true, follow: true },
};

const ldJson = {
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  name: site.name,
  description: site.shortPitch,
  url: 'https://riverbendhvac.com',
  telephone: site.phoneRaw,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    addressCountry: 'US',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 35.0456, longitude: -85.3097 },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: site.google.rating,
    reviewCount: site.google.reviews,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-white text-navy-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
        />
        {children}
      </body>
    </html>
  );
}

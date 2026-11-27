import type { Metadata, Viewport } from 'next';
import { Barlow, Inter } from 'next/font/google';
import './globals.css';

const barlow = Barlow({
  variable: '--font-barlow',
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const siteUrl = 'https://demo-tattoo.vercel.app';

const title = 'Mantena Tattoo | Tatuador Agnaldo Junior em BH';
const description =
  'Estúdio de tatuagem e piercing em BH. Arte autoral por Agnaldo Junior, biossegurança e artes exclusivas. Rua Jacutinga, 655, Padre Eustáquio. (31) 97542-5077.';
const ogImageAlt = 'Mantena Tattoo — tatuador Agnaldo Junior em Belo Horizonte';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    'tatuagem',
    'tattoo',
    'belo horizonte',
    'padre eustáquio',
    'mantena tattoo',
    'agnaldo junior',
    'piercing',
    'cover up',
  ],
  authors: [{ name: 'Agnaldo Junior' }],
  robots: { index: true, follow: true },
  alternates: { canonical: './' },
  openGraph: {
    type: 'website',
    url: '/',
    title,
    description,
    siteName: 'Mantena Tattoo',
    locale: 'pt_BR',
    images: [{ url: '/og-image.webp', width: 1200, height: 630, alt: ogImageAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.webp'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#F8133C',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TattooParlor',
  name: 'Mantena Tattoo',
  description,
  url: siteUrl,
  image: `${siteUrl}/og-image.webp`,
  logo: `${siteUrl}/images/mini-logo.webp`,
  telephone: '+55-31-97542-5077',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rua Jacutinga, 655 - Padre Eustáquio',
    addressLocality: 'Belo Horizonte',
    addressRegion: 'MG',
    addressCountry: 'BR',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '10:00',
      closes: '16:00',
    },
  ],
  founder: { '@type': 'Person', name: 'Agnaldo Junior' },
  employee: { '@type': 'Person', name: 'Agnaldo Junior' },
  sameAs: ['https://www.instagram.com/mantenatattoo'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${barlow.variable} ${inter.variable} dark scroll-smooth`}>
      <body className="bg-[#121213] text-white font-sans antialiased selection:bg-[#F8133C] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

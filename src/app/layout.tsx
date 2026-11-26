import type { Metadata } from 'next';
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

export const metadata: Metadata = {
  title: 'Mantena Tattoo Studio - Indie Tattoo Studio',
  description: 'We are an indie tattoo studio with professional tattoo artists and premium custom designs',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${barlow.variable} ${inter.variable} dark scroll-smooth`}>
      <body className="bg-[#121213] text-white font-sans antialiased selection:bg-[#F8133C] selection:text-white">
        {children}
      </body>
    </html>
  );
}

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
  title: 'Mantena Tattoo - Estúdio de Tatuagem em Belo Horizonte | Padre Eustáquio',
  description:
    'Estúdio de tatuagem e piercing em Belo Horizonte - MG. Tatuadores profissionais, artes exclusivas e biossegurança. Rua Jacutinga, 655, Padre Eustáquio. Tel: (31) 97542-5077.',
  keywords: [
    'tatuagem',
    'tattoo',
    'belo horizonte',
    'padre eustáquio',
    'mantena tattoo',
    'piercing',
    'cover up',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${barlow.variable} ${inter.variable} dark scroll-smooth`}>
      <body className="bg-[#121213] text-white font-sans antialiased selection:bg-[#F8133C] selection:text-white">
        {children}
      </body>
    </html>
  );
}

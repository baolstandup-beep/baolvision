import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import CustomCursor from '@/components/CustomCursor';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['500', '600', '700', '800']
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600']
});

export const metadata: Metadata = {
  metadataBase: new URL('https://baolupgraphic.sn'),
  title: 'BAOL UP GRAPHIC — Agence Créative & Stratégie Visuelle | Sénégal',
  description: 'Donnez vie à votre image. Faites grandir votre impact. Agence créative sénégalaise d’envergure internationale : Branding, Identité Visuelle, Web Design, Infographie, Packaging & Motion Design.',
  keywords: [
    'Agence graphique Sénégal',
    'Infographiste Sénégal',
    'Graphiste Touba',
    'Agence communication Touba',
    'Création logo Sénégal',
    'Création site web Sénégal',
    'Branding Sénégal',
    'Packaging Sénégal',
    'BAOL UP GRAPHIC'
  ],
  authors: [{ name: 'BAOL UP GRAPHIC' }],
  creator: 'BAOL UP GRAPHIC',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://baolupgraphic.sn',
    title: 'BAOL UP GRAPHIC — Agence Créative & Branding',
    description: 'Donnez vie à votre image. Faites grandir votre impact.',
    siteName: 'BAOL UP GRAPHIC',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=1200&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'BAOL UP GRAPHIC — Agence Créative'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BAOL UP GRAPHIC — Agence Créative',
    description: 'Donnez vie à votre image. Faites grandir votre impact.',
    images: ['https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=1200&auto=format&fit=crop']
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${plusJakartaSans.variable} ${inter.variable}`}>
      <body className="antialiased min-h-screen flex flex-col selection:bg-[#ff5e14] selection:text-white">
        <CustomCursor />
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

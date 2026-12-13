import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';

const geistDisplay = Geist({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const geistBody = Geist({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://buffetflamboyant.com.br'),
  title: 'Buffet Flamboyant | 25 Anos — Alta Gastronomia, Festas e Locação de Materiais em Marília',
  description: 'Buffet Flamboyant com 25 anos de excelência em Marília e região. Especializado em casamentos, formaturas, aniversários de 15 anos, eventos corporativos e locação completa de materiais para festas.',
  keywords: ['buffet', 'marília', 'eventos', 'casamentos', 'formaturas', '15 anos', 'aniversários', 'locação de materiais', 'buffet flamboyant', 'alta gastronomia', '25 anos'],
  authors: [{ name: 'Buffet Flamboyant' }],
  creator: 'Buffet Flamboyant',
  publisher: 'Buffet Flamboyant',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://buffetflamboyant.com.br',
    siteName: 'Buffet Flamboyant',
    title: 'Buffet Flamboyant | 25 Anos — Alta Gastronomia e Eventos em Marília',
    description: '25 anos de tradição em alta gastronomia e cenografia. Celebre seu casamento, formatura ou 15 anos com sofisticação incomparável.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Buffet Flamboyant - 25 Anos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buffet Flamboyant | 25 Anos',
    description: 'Alta gastronomia, casamentos, formaturas e locação de materiais em Marília.',
    images: ['/images/og-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${geistDisplay.variable} ${geistBody.variable} ${geistMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&display=swap" rel="stylesheet" />
        <link rel="dns-prefetch" href="https://wa.me" />
      </head>
      <body className="antialiased">
        {children}
        <Toaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            className: 'glass',
            style: {
              background: 'rgba(20, 20, 20, 0.9)',
              border: '1px solid rgba(234, 179, 8, 0.3)',
              color: '#fafafa',
            },
          }}
        />
      </body>
    </html>
  );
}

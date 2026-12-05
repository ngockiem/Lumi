import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Cormorant_Garamond, Spline_Sans_Mono } from 'next/font/google';
import { siteInfo } from '@/data/lumiData';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['vietnamese', 'latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-be-vietnam',
  display: 'swap',
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-spline-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const ogImage = `${basePath}/imgs/hero_yoga_balance.webp`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteInfo.title,
  description: siteInfo.description,
  openGraph: {
    title: siteInfo.title,
    description: siteInfo.description,
    type: 'website',
    locale: 'vi_VN',
    siteName: siteInfo.brandName,
    images: [
      {
        url: ogImage,
        width: 1600,
        height: 1200,
        alt: siteInfo.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteInfo.title,
    description: siteInfo.description,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: '#115347',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`scroll-smooth ${cormorant.variable} ${beVietnamPro.variable} ${splineSansMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased overflow-x-hidden selection:bg-secondary-container/40 selection:text-on-surface">
        {children}
      </body>
    </html>
  );
}

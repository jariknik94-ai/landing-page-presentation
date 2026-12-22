import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { seo, siteUrl } from '@/data/seo';
import { site } from '@/data/site';
import './globals.scss';

const golos = localFont({
  src: './fonts/GolosText.woff2',
  variable: '--font-body',
  weight: '400 800',
  display: 'swap',
  preload: false,
});
const sourceSerif = localFont({
  src: [
    { path: './fonts/SourceSerif4.woff2', style: 'normal', weight: '400' },
    { path: './fonts/SourceSerif4-Italic.woff2', style: 'italic', weight: '400' },
  ],
  variable: '--font-display',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: '/',
    siteName: site.name,
    title: seo.title,
    description: seo.description,
    images: [
      {
        url: seo.image,
        width: 1200,
        height: 630,
        alt: `${site.name} — профессиональное портфолио`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
    images: [seo.image],
  },
  icons: {
    icon: '/assets/logo.svg',
    apple: [
      { url: '/icons/apple-touch-icon-120.png', sizes: '120x120', type: 'image/png' },
      { url: '/icons/apple-touch-icon-152.png', sizes: '152x152', type: 'image/png' },
      { url: '/icons/apple-touch-icon-167.png', sizes: '167x167', type: 'image/png' },
      { url: '/icons/apple-touch-icon-180.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${golos.variable} ${sourceSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}

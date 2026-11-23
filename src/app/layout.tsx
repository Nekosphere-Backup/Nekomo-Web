import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nekomo',
  description:
    'This website has been retired. Nekomo now lives in the Nekomo app — get it from the links below.',
  metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
  applicationName: 'Nekomo',
  openGraph: {
    siteName: 'Nekomo',
    title: 'Nekomo',
    description: 'This website has been retired. Get the Nekomo app from the links below.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: 'Nekomo',
    description: 'This website has been retired. Get the Nekomo app from the links below.',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0C0508',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-accent="crimson">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}

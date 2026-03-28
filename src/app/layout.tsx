import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NeuroMarket - Decentralized AI Marketplace',
  description:
    'Discover, use, and monetize cutting-edge AI models on the blockchain',
  keywords: [
    'AI',
    'blockchain',
    'marketplace',
    'machine learning',
    'decentralized',
    'serverless',
    'IPFS',
  ],
  authors: [{ name: 'NeuroMarket Team' }],
  creator: 'NeuroMarket Team',
  publisher: 'NeuroMarket',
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
  openGraph: {
    title: 'NeuroMarket - Decentralized AI Marketplace',
    description:
      'Discover, use, and monetize cutting-edge AI models on the blockchain',
    type: 'website',
    locale: 'en_US',
    siteName: 'NeuroMarket',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NeuroMarket - Decentralized AI Marketplace',
    description:
      'Discover, use, and monetize cutting-edge AI models on the blockchain',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#3b82f6' },
    { media: '(prefers-color-scheme: dark)', color: '#3b82f6' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="bg-background min-h-full font-sans antialiased">
        <div id="root" className="relative flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}

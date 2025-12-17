import { ThemeProvider } from '@/components/layout/theme-provider';
import '@/styles/globals.css';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://betaversion.io'),
  title: {
    default: 'BetaVersion.IO',
    template: '%s | BetaVersion.IO',
  },
  description:
    'A modern, enterprise-grade Next.js application built with TypeScript and Tailwind CSS',
  keywords: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Web Development',
    'Enterprise',
    'Full Stack',
  ],
  authors: [{ name: 'BetaVersion.IO Team' }],
  creator: 'BetaVersion.IO',
  publisher: 'BetaVersion.IO',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_BASE_URL || 'https://betaversion.io',
    title: 'BetaVersion.IO',
    description:
      'A modern, enterprise-grade Next.js application built with TypeScript and Tailwind CSS',
    siteName: 'BetaVersion.IO',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BetaVersion.IO',
    description:
      'A modern, enterprise-grade Next.js application built with TypeScript and Tailwind CSS',
    creator: '@betaversion',
  },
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
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_BASE_URL || 'https://betaversion.io',
  },
  category: 'technology',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href={process.env.NEXT_PUBLIC_BASE_URL || 'https://betaversion.io'} />
        <link rel="author" href="/humans.txt" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          storageKey="betaversion-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

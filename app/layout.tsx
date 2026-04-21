import type { Metadata, Viewport } from 'next';
import { Inter, Orbitron, JetBrains_Mono } from 'next/font/google';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { ScanlineOverlay } from '@/components/ui/ScanlineOverlay';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['500', '700', '900'],
  variable: '--font-orbitron',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://centralpaghostbusters.com'
  ),
  title: {
    default: 'Central PA Ghostbusters — Who you gonna call?',
    template: '%s • Central PA Ghostbusters',
  },
  description:
    'A volunteer Ghostbusters fan charity crew based in Central Pennsylvania. Parades, fundraisers, appearances, conventions. $120K+ raised for local charities since 2009.',
  openGraph: {
    title: 'Central PA Ghostbusters',
    description:
      'A volunteer Ghostbusters fan charity crew based in Central Pennsylvania.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#05060A',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${orbitron.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-dvh overflow-x-hidden">
        <Navigation />
        <main className="pt-16 md:pt-20">{children}</main>
        <Footer />
        <ScanlineOverlay />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Oswald, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingCallButton from '@/components/FloatingCallButton';
import { company } from '@/config/site';

const display = Oswald({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ironrootlandscaping.com'),
  title: {
    default: `${company.name} | Premium Landscaping & Hardscaping`,
    template: `%s | ${company.name}`,
  },
  description:
    'Professional landscape design, interlocking, retaining walls, and outdoor transformations built with precision. Licensed, insured, and built to last.',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: `${company.name} | Premium Landscaping & Hardscaping`,
    description:
      'Professional landscape design, interlocking, retaining walls, and outdoor transformations built with precision.',
    siteName: company.name,
    type: 'website',
    locale: 'en_CA',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${company.name} | Premium Landscaping & Hardscaping`,
    description: 'Landscaping, hardscaping, and outdoor transformations built with precision.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} ${mono.variable} font-body`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingCallButton />
      </body>
    </html>
  );
}

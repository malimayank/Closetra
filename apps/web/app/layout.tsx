import './globals.css';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { Providers } from '@/components/providers';

export const metadata: Metadata = {
  title: 'Veloura',
  description: 'Your AI-Powered Digital Wardrobe & Personal Stylist'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-black focus:px-3 focus:py-2 focus:text-white">
          Skip to main content
        </a>
        <Providers>
          <SiteHeader />
          <main id="main-content" className="mx-auto min-h-[calc(100vh-4rem)] max-w-6xl px-4 py-8">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}

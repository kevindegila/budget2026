import type { Metadata } from 'next';
import Script from 'next/script';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Budget Bénin 2026 - Visualisation des finances publiques',
  description: 'Explorez le budget de l\'État béninois 2026-2028 de manière interactive. Données issues des DPPD officiels.',
  keywords: ['Bénin', 'budget', 'finances publiques', 'DPPD', '2026', 'transparence'],
  authors: [{ name: 'Budget Citoyen Bénin' }],
  openGraph: {
    title: 'Budget Bénin 2026',
    description: 'Visualisation interactive du budget de l\'État béninois',
    type: 'website',
    locale: 'fr_FR',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <Script
          defer
          src="https://stats.kevindegila.com/script.js"
          data-website-id="0b847b8c-0f26-4cba-9388-e4eac04541c8"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

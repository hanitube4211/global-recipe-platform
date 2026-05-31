import type { Metadata } from 'next';
import Script from 'next/script';
import { ReactNode } from 'react';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: {
    template: '%s | Global Recipe Platform',
    default: 'Global Recipe Platform - 100,000+ Recipes',
  },
  description:
    'Discover recipes from 60+ cuisines worldwide. Find recipes by dietary preference, occasion, cooking method, and more. 100,000+ recipes with ratings, reviews, and user collections.',
  keywords: [
    'recipes',
    'cooking',
    'food',
    'cuisine',
    'ingredients',
    'meal plans',
    'diet',
    'vegetarian',
    'vegan',
    'keto',
  ],
  authors: [{ name: 'Global Recipe Platform' }],
  creator: 'Global Recipe Platform',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://globalrecipeplatform.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://globalrecipeplatform.com',
    title: 'Global Recipe Platform - 100,000+ Recipes',
    description:
      'Discover recipes from 60+ cuisines worldwide. Find recipes by dietary preference, occasion, cooking method, and more.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Global Recipe Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Global Recipe Platform - 100,000+ Recipes',
    description:
      'Discover recipes from 60+ cuisines worldwide. Find recipes by dietary preference, occasion, cooking method, and more.',
    images: ['/twitter-image.png'],
    creator: '@globalrecipeplatform',
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || 'https://globalrecipeplatform.com',
  },
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
    'max-video-preview': -1,
  },
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_MEASUREMENT_ID');
            `,
          }}
        />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body>
        <div className="flex flex-col min-h-screen">
          {/* Header */}
          <header className="bg-secondary text-white shadow-md sticky top-0 z-50">
            <nav className="container py-4 flex justify-between items-center">
              <a href="/" className="text-2xl font-bold flex items-center gap-2">
                <span className="text-3xl">🍽️</span>
                <span>Global Recipes</span>
              </a>
              <div className="hidden md:flex gap-6">
                <a href="/recipes" className="hover:text-accent transition">
                  Recipes
                </a>
                <a href="/cuisines" className="hover:text-accent transition">
                  Cuisines
                </a>
                <a href="/occasions" className="hover:text-accent transition">
                  Occasions
                </a>
                <a href="/search" className="hover:text-accent transition">
                  Search
                </a>
                <a href="/blog" className="hover:text-accent transition">
                  Blog
                </a>
              </div>
              <div className="flex gap-4">
                <a href="/auth/login" className="btn bg-accent text-black hover:opacity-90 px-4 py-2">
                  Login
                </a>
                <a href="/auth/signup" className="btn bg-primary text-white hover:opacity-90 px-4 py-2">
                  Sign Up
                </a>
              </div>
            </nav>
          </header>

          {/* Main Content */}
          <main className="flex-1 container py-8">
            {children}
          </main>

          {/* Footer */}
          <footer className="bg-gray-900 text-white py-12 mt-12">
            <div className="container grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-bold mb-4">About</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="/about" className="hover:text-accent">About Us</a></li>
                  <li><a href="/contact" className="hover:text-accent">Contact</a></li>
                  <li><a href="/careers" className="hover:text-accent">Careers</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4">Explore</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="/recipes" className="hover:text-accent">All Recipes</a></li>
                  <li><a href="/cuisines" className="hover:text-accent">Cuisines</a></li>
                  <li><a href="/blog" className="hover:text-accent">Blog</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4">Legal</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="/privacy" className="hover:text-accent">Privacy Policy</a></li>
                  <li><a href="/terms" className="hover:text-accent">Terms of Service</a></li>
                  <li><a href="/cookies" className="hover:text-accent">Cookie Policy</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4">Follow</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="https://facebook.com/globalrecipeplatform" target="_blank" rel="noopener noreferrer" className="hover:text-accent">Facebook</a></li>
                  <li><a href="https://twitter.com/globalrecipe" target="_blank" rel="noopener noreferrer" className="hover:text-accent">Twitter</a></li>
                  <li><a href="https://instagram.com/globalrecipeplatform" target="_blank" rel="noopener noreferrer" className="hover:text-accent">Instagram</a></li>
                </ul>
              </div>
            </div>
            <div className="container border-t border-gray-800 pt-8 text-center text-sm">
              <p>&copy; 2024 Global Recipe Platform. All rights reserved. | <a href="/privacy" className="hover:text-accent">Privacy</a> | <a href="/terms" className="hover:text-accent">Terms</a></p>
            </div>
          </footer>
        </div>

        {/* Core Web Vitals Monitoring */}
        <Script
          id="web-vitals"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
                  getCLS(console.log);
                  getFID(console.log);
                  getFCP(console.log);
                  getLCP(console.log);
                  getTTFB(console.log);
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}

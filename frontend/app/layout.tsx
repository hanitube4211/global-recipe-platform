import type { Metadata } from 'next';
import { ReactNode } from 'react';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Global Recipe Platform',
  description: 'Discover, create, and share recipes from cuisines around the world',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="flex flex-col min-h-screen">
          <header className="bg-secondary text-white shadow-md">
            <nav className="container py-4 flex justify-between items-center">
              <a href="/" className="text-2xl font-bold">
                🍽️ Global Recipes
              </a>
              <div className="flex gap-6">
                <a href="/recipes" className="hover:text-accent transition">
                  Recipes
                </a>
                <a href="/cuisines" className="hover:text-accent transition">
                  Cuisines
                </a>
                <a href="/occasions" className="hover:text-accent transition">
                  Occasions
                </a>
                <a href="/blog" className="hover:text-accent transition">
                  Blog
                </a>
                <a href="/auth/login" className="hover:text-accent transition">
                  Login
                </a>
              </div>
            </nav>
          </header>

          <main className="flex-1 container py-8">
            {children}
          </main>

          <footer className="bg-gray-800 text-white text-center py-8 mt-12">
            <p>&copy; 2024 Global Recipe Platform. All rights reserved.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}

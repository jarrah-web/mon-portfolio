import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/components/theme-provider';
import ScrollProgress from '@/components/ScrollProgress';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata = {
  title: 'Mon Portfolio - Développeuse Full Stack',
  description: 'Portfolio de développeuse Full Stack spécialisée en Node.js et Laravel',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollProgress />
          <Navbar />
          <div className="pt-16 min-h-screen bg-background text-foreground">
            {children}
          </div>
          <div className="pb-16 md:pb-0">
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}


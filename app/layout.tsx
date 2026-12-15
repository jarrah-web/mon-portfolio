import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/components/theme-provider';
import { MotionProvider } from '@/components/MotionPrimitives';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Mame Diarra Dieng — Développeuse Full-Stack & Systèmes d’Information',
  description:
    "Portfolio de Mame Diarra Dieng, développeuse Full-Stack diplômée en Conception des Systèmes d'Information (EPF Africa) : Laravel, React, Next.js, Go, Flutter, automatisation n8n et support IT.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>
            <Navbar />
            <div className="pt-16 min-h-screen bg-background text-foreground">
              {children}
            </div>
            <Footer />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

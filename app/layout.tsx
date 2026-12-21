import './globals.css';
import type { Metadata } from 'next';
import Providers from '@/src/providers/providers';
import { Geist, Geist_Mono } from 'next/font/google';
import AuthDialog from '@/components/cuitin/auth/auth-dialog';
import Header from '@/components/cuitin/layout/header';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Cuitin',
  description: 'A forum app for sharing threads, comments, and votes.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <Providers>
          <AuthDialog />
          <Header />
          <div className="flex min-h-screen items-center justify-center bg-zinc-100 font-sans dark:bg-black">
            <main className="flex min-h-screen w-full max-w-5xl flex-col items-center justify-between md:px-16 px-3 bg-white dark:bg-black sm:items-start">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}

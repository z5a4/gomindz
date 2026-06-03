import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import { AppLayout } from '@/components/AppLayout';

const pjs = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-pjs',
});

export const metadata: Metadata = {
  title: 'GoMindz - Kanban Board',
  description: 'A pixel-perfect notes management application',
  icons: {
    icon: '/Logomark.ico',
    shortcut: '/Logomark.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${pjs.variable} ${pjs.className} font-sans antialiased text-slate-900 bg-white min-h-screen`}>
        <Providers>
          <AppLayout>
            {children}
          </AppLayout>
        </Providers>
      </body>
    </html>
  );
}

import { Manrope } from 'next/font/google';
import { Toaster } from 'sonner';

import { cn } from '@/shared/lib/shadcn/utils';

import { Footer } from '@/widgets/footer/Footer';
import { Header } from '@/widgets/header/Header';
import { QuickActions } from '@/widgets/quick-actions/QuickActions';

import './globals.css';
import { ReactQueryProvider } from './providers/react-query';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin', 'cyrillic'],
});

export const metadata = {
  title: 'ASD',
  description: 'ASD frontend',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={cn(
          'bg-appPrimary text-textPrimary font-(family-name:--font-manrope)',
          manrope.variable,
        )}
      >
        <ReactQueryProvider>
          <div className="max-w-page mx-auto flex min-h-dvh w-full flex-col">
            <Header />
            {children}
            <Footer />
            <QuickActions />
          </div>
          <Toaster />
        </ReactQueryProvider>
      </body>
    </html>
  );
}

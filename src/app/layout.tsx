import { Toaster } from 'sonner';

import './globals.css';
import { ReactQueryProvider } from './providers/react-query';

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
      <body className="bg-appPrimary text-textPrimary flex min-h-dvh flex-col">
        <ReactQueryProvider>
          {children}
          <Toaster />
        </ReactQueryProvider>
      </body>
    </html>
  );
}

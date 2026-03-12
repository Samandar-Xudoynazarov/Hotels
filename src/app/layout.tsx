import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { HotelProvider } from '@/context/HotelContext';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Hilton Hotels Uzbekistan',
  description: 'Hilton Hotels – Toshkent, Samarqand va Buxorodagi premium mehmonxonalar',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body className={inter.className}>
        <HotelProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: { background: '#003580', color: '#fff', borderRadius: '10px' },
            }}
          />
        </HotelProvider>
      </body>
    </html>
  );
}

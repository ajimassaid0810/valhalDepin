//app/layout.tsx

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './provider';
import Navbar from './components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Valhalla Grid - DePIN x RWA Governance',
  description: 'Decentralized Public Asset Integrity & Treasury Monitoring',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <html lang="en">
   <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
   </head>
   <body className={inter.className}>
        <Providers>
          <Navbar />
          {/* Add padding top karena navbar fixed */}
          <div className="pt-16">
            {children}
          </div>
        </Providers>
      </body>
   </html>
      
    
  );
}
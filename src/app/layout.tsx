import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/hooks/use-auth';
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })


export const metadata: Metadata = {
  title: 'Aura Nodes - Premium Minecraft Hosting',
  description:
    'High-performance Minecraft server hosting with NVMe SSDs, DDoS protection, and instant setup. Starting from $0.9/GB RAM. Join Aura Nodes today!',
  keywords: ['Minecraft hosting', 'server hosting', 'game hosting', 'vps hosting', 'Aura Nodes'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background antialiased`}>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}

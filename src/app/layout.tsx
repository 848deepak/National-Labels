import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { AuthProvider } from '@/hooks/useAuth'
import { CartProvider } from '@/hooks/useCart'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'National Labels - Premium Metal Designs & Industrial Labels Since 1983',
  description: 'Quality Without Compromise. Premium manufacturer of customized metal designs, industrial labels, name plates, and 3D embossed signs. Get your quote today!',
  keywords: 'industrial labels, name plates, 3D signs, metal designs, brass labels, stainless steel labels, custom engraving',
  authors: [{ name: 'National Labels' }],
  creator: 'National Labels',
  publisher: 'National Labels',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://nationallabs.in'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'National Labels - Premium Metal Designs & Industrial Labels',
    description: 'Quality Without Compromise. Premium manufacturer of customized metal designs, industrial labels, name plates, and 3D embossed signs.',
    url: 'https://nationallabs.in',
    siteName: 'National Labels',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'National Labels - Premium Metal Designs',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'National Labels - Premium Metal Designs & Industrial Labels',
    description: 'Quality Without Compromise. Premium manufacturer of customized metal designs, industrial labels, name plates, and 3D embossed signs.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className={`${inter.className} antialiased`}>
        <AuthProvider>
          <CartProvider>
            <Navigation />
            <main className="pt-20">
              {children}
            </main>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}

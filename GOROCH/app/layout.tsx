import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins'
})

export const metadata: Metadata = {
  title: 'Goroch Tech Solutions | KRA, NTSA, eCitizen & IT Services in Kenya',
  description: 'Professional KRA PIN registration, NTSA services, eCitizen assistance, software installation, PC repairs, and laptop sales. Fast, reliable IT solutions in Kenya.',
  keywords: 'KRA PIN, NTSA, eCitizen, computer repairs, laptop sales, software installation, Kenya IT services, Goroch Tech',
  authors: [{ name: 'Goroch Tech Solutions' }],
  openGraph: {
    title: 'Goroch Tech Solutions | IT Services & Government Portal Assistance',
    description: 'Your trusted partner for KRA, NTSA, eCitizen services, computer repairs, and software solutions in Kenya.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

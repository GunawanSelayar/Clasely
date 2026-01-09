import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Clasely Services | Solusi Profesional Terpercaya',
  description: 'Kami menyediakan layanan jasa profesional terbaik untuk kebutuhan bisnis Anda.',
}

import LiquidBackground from '@/app/components/LiquidBackground'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          font-sans 
          antialiased 
          min-h-screen 
          flex 
          flex-col 
          bg-black 
          text-white
          relative
        `}
      >
        {/* Global Liquid Background */}
        <LiquidBackground />

        <Navbar />

        <main className="flex-1 pt-20 relative z-10">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  )
}

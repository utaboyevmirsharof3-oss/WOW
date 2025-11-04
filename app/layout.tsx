import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'LearnAI Nexus - Next-Generation AI Learning Platform',
  description: 'Revolutionary AI-powered educational platform with 300+ expert agents, voice interaction, and multilingual support',
  keywords: ['AI', 'Education', 'Learning', 'AI Agents', 'Multilingual', 'Voice Learning'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

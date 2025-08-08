import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '가온(Newgaon) - 얼굴인식 기술 전문회사 | AI 출결관리 솔루션',
  description: 'AI 기반 얼굴인식 기술로 스마트 출결관리, e-Learning 학습분석, 근태관리 솔루션을 제공하는 전문 기업 가온입니다.',
  keywords: ['얼굴인식', '출결관리', 'e-Learning', '학습분석', '근태관리', 'AI', '가온', 'Newgaon'],
  authors: [{ name: 'Newgaon' }],
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    title: '가온(Newgaon) - 얼굴인식 기술 전문회사',
    description: 'AI 기반 얼굴인식 기술로 교육, 출결, 근태관리의 혁신을 이끌어갑니다.',
    type: 'website',
    url: 'https://newgaon.co.kr',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen bg-white">
          {children}
        </div>
      </body>
    </html>
  )
}

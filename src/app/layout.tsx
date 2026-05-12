import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider'
import { CustomCursor } from '@/components/layout/CustomCursor'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { LanguageProvider } from '@/components/layout/LanguageProvider'

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Royal Construction | Spaces Built to Last Generations',
  description:
    'Royal constructs premium residential and commercial properties for clients who measure quality in decades, not years.',
  openGraph: {
    title: 'Royal Construction',
    description: 'Precision-built interiors and architectural spaces for clients who expect permanence.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable}`}
    >
      <body>
        <LanguageProvider>
          <ThemeProvider>
            <SmoothScrollProvider>
              <CustomCursor />
              {children}
            </SmoothScrollProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}

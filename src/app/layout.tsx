import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import ThemeProvider from '@/components/providers/theme'
import { cn } from '@/lib/utils'
import Header from '@/components/ui/header'
import { getLocale, getMessages } from 'next-intl/server'
import { NextIntlClientProvider } from 'next-intl'
import {Analytics} from '@vercel/analytics/next';
import { Toaster } from 'sonner';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900'
})
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900'
})

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()

  return {
    metadataBase: new URL('https://bentooo.vercel.app'),
    title: {
      default: 'Manuel Bento - Software Developer',
      template: '%s | MB'
    },
    description: 'Passionate about technology, specialized in Frontend Development.',
    keywords: ['developer', 'portfolio', 'frontend', 'manuelbento19', 'Manuel Bento'],
    alternates: {
      types: {
        'application/rss+xml': locale === 'en' ? '/feed.en.xml' : '/feed.xml'
      }
    },
    openGraph: {
      title: 'Manuel Bento',
      description: 'Passionate about technology, specialized in Frontend Development.',
      url: 'https://bentooo.vercel.app',
      siteName: 'Manuel Bento',
      images: [
        {
          url: 'https://bentooo.vercel.app/og.png',
          width: 1200,
          height: 630
        }
      ],
      locale: locale === 'en' ? 'en_US' : 'pt_PT',
      type: 'website'
    },
    twitter: {
      title: 'Manuel Bento',
      card: 'summary_large_image',
      images: [
        {
          url: 'https://bentooo.vercel.app/og.png',
          width: 1200,
          height: 630
        }
      ]
    },
    icons: {
      shortcut: '/favicon.ico'
    }
  }
}

export default async function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale()
  const messages = await getMessages()

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={cn(geistSans.variable, geistMono.variable, 'antialiased')}
      >
        <ThemeProvider>
          <NextIntlClientProvider messages={messages}>
            <Header />
            <main className='min-h-screen flex-1'>{children}</main>
            <Toaster />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
      <Analytics/>
    </html>
  )
}

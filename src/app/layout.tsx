import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import ThemeProvider from '@/components/providers/theme'
import { cn } from '@/lib/utils'
import Header from '@/components/ui/header'
import { getLocale, getMessages } from 'next-intl/server'
import { NextIntlClientProvider } from 'next-intl'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'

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
      default:
        'Manuel Bento — Software Developer · Frontend Lead · Product Builder',
      template: '%s | Manuel Bento'
    },
    description:
      'I build software, lead frontend teams, and turn ideas into useful digital products. Software developer, frontend lead, and product builder exploring applied AI.',
    keywords: [
      'Manuel Bento',
      'software developer',
      'product builder',
      'frontend lead',
      'applied AI',
      'LLMs',
      'RAG',
      'software architecture',
      'React',
      'Next.js',
      'TypeScript',
      'portfolio',
      'Angola'
    ],
    authors: [{ name: 'Manuel Bento', url: 'https://bentooo.vercel.app' }],
    creator: 'Manuel Bento',
    alternates: {
      types: {
        'application/rss+xml': locale === 'en' ? '/feed.en.xml' : '/feed.xml'
      }
    },
    openGraph: {
      title:
        'Manuel Bento — Software Developer · Frontend Lead · Product Builder',
      description:
        'I build software, lead frontend teams, and turn ideas into useful digital products. Exploring applied AI along the way.',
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
      title:
        'Manuel Bento — Software Developer · Frontend Lead · Product Builder',
      description:
        'I build software, lead frontend teams, and turn ideas into useful digital products. Exploring applied AI along the way.',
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
      <Analytics />
    </html>
  )
}

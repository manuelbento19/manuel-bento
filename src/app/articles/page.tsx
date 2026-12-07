import type { Metadata } from 'next'
import ArticleList from './_partials/list'
import { getLocale, getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { RssIcon } from 'lucide-react'
import { type Locale } from '@/i18n/config'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('articles')
  return {
    title: t('title'),
    description: t('description')
  }
}

export default async function Articles() {
  const translation = await getTranslations('articles')
  const locale = await getLocale()

  return (
    <div className='flex w-full px-4 pb-16'>
      <div className='container flex flex-col space-y-10 pt-4'>
        <div className='max-w-2xl space-y-4'>
          <div className='flex items-start justify-between gap-4'>
            <div>
              <p className='text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground'>
                {translation('eyebrow')}
              </p>
              <h1 className='mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-200 md:text-4xl'>
                {translation('title')}
              </h1>
            </div>
            <Link
              href={locale === 'en' ? '/feed.en.xml' : '/feed.xml'}
              target='_blank'
              aria-label='RSS feed'
              className='mt-1 shrink-0 rounded-lg border border-border/60 p-2 text-muted-foreground transition-colors hover:border-orange-500/60 hover:text-orange-500'
            >
              <RssIcon className='size-4' />
            </Link>
          </div>
          <p className='text-sm text-muted-foreground md:text-base md:leading-relaxed'>
            {translation('description')}
          </p>
        </div>
        <ArticleList locale={locale as Locale} />
      </div>
    </div>
  )
}

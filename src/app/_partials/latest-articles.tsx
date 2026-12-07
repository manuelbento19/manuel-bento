import { Button } from '@/components/ui/button'
import SectionHeading from '@/components/ui/section-heading'
import { getArticles } from '@/lib/articles'
import { formatDate } from '@/lib/utils'
import { type Locale } from '@/i18n/config'
import { ArrowRightIcon } from '@radix-ui/react-icons'
import { ArrowUpRight } from 'lucide-react'
import { getLocale, getTranslations } from 'next-intl/server'
import Link from 'next/link'

export default async function LatestArticles() {
  const locale = (await getLocale()) as Locale
  const t = await getTranslations('home.articles')
  const articles = getArticles(locale).slice(0, 3)

  return (
    <section className='space-y-6'>
      <SectionHeading
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description')}
        action={
          <Button asChild variant='outline' size='sm'>
            <Link href='/articles'>
              {t('viewAll')}
              <ArrowRightIcon className='ml-2 size-4' />
            </Link>
          </Button>
        }
      />
      <div className='divide-y divide-border/60 border-y border-border/60'>
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={article.url}
            className='group flex flex-col gap-2 py-5 transition-colors sm:flex-row sm:items-start sm:justify-between sm:gap-8'
          >
            <div className='max-w-xl space-y-1.5'>
              <div className='flex flex-wrap items-center gap-3 text-xs text-muted-foreground'>
                <time dateTime={article.date}>
                  {formatDate(article.date, locale)}
                </time>
                <span className='rounded border border-border/70 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider'>
                  {article.locale === 'en' ? 'EN' : 'PT'}
                </span>
              </div>
              <h3 className='text-base font-semibold tracking-tight transition-colors group-hover:text-muted-foreground md:text-lg'>
                {article.title}
              </h3>
              <p className='line-clamp-2 text-sm leading-relaxed text-muted-foreground'>
                {article.description}
              </p>
            </div>
            <ArrowUpRight className='hidden size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground sm:block' />
          </Link>
        ))}
      </div>
    </section>
  )
}

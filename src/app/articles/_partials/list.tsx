import React from 'react'
import ArticleCard from './card'
import { getArticles } from '@/lib/articles'
import { type Locale } from '@/i18n/config'

export default function ArticleList({ locale }: { locale: Locale }) {
  const articles = getArticles(locale)

  return (
    <section className='grid grid-cols-1 gap-6 py-2 md:grid-cols-2'>
      {articles.map((item) => (
        <ArticleCard key={item.slug} article={item} />
      ))}
    </section>
  )
}

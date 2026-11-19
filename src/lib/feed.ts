import { getArticles } from '@/lib/articles'
import { type Locale } from '@/i18n/config'

export const siteUrl = 'https://bentooo.vercel.app'

const feedMeta: Record<Locale, { title: string; description: string; language: string }> = {
  pt: {
    title: 'Manuel Bento — Artigos',
    description: 'Artigos e conhecimentos de software por Manuel Bento.',
    language: 'pt'
  },
  en: {
    title: 'Manuel Bento — Articles',
    description: 'Software articles and insights by Manuel Bento.',
    language: 'en'
  }
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function toRssDate(date: string): string {
  return new Date(date).toUTCString()
}

export function articlesFeed(locale: Locale): string {
  const articles = getArticles(locale)
  const meta = feedMeta[locale]

  const items = articles
    .map((article) => `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${siteUrl}${article.url}</link>
      <guid isPermaLink="true">${siteUrl}${article.url}</guid>
      <pubDate>${toRssDate(article.date)}</pubDate>
      <description>${escapeXml(article.description)}</description>
    </item>`)
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${meta.title}</title>
    <link>${siteUrl}/articles</link>
    <description>${meta.description}</description>
    <language>${meta.language}</language>
    <lastBuildDate>${toRssDate(new Date().toISOString())}</lastBuildDate>
    <atom:link href="${siteUrl}/feed${locale === 'en' ? '.en' : ''}.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`
}

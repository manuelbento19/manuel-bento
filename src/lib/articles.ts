import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { bundleMDX } from 'mdx-bundler'
import { type Locale, defaultLocale } from '@/i18n/config'

export type Article = {
  slug: string
  title: string
  description: string
  wallpaper?: string
  tags: string[]
  date: string
  url: string
  locale: Locale
  body?: string
}

const articlesDir = path.join(process.cwd(), 'content', 'articles')
const translationsDir = path.join(articlesDir, 'en')

function toIsoString(date: unknown): string {
  if (date instanceof Date) return date.toISOString()
  return new Date(date as string).toISOString()
}

function resolveArticleFile(slug: string, locale: Locale): { filePath: string; fileLocale: Locale } {
  const translatedPath = path.join(translationsDir, `${slug}.mdx`)
  if (locale === 'en' && fs.existsSync(translatedPath)) {
    return { filePath: translatedPath, fileLocale: 'en' }
  }
  return { filePath: path.join(articlesDir, `${slug}.mdx`), fileLocale: 'pt' }
}

function parseFile(filePath: string, fileLocale: Locale): Article {
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data } = matter(raw)
  const slug = path.basename(filePath, '.mdx')

  return {
    slug,
    title: data.title,
    description: data.description,
    wallpaper: data.wallpaper,
    tags: data.tags ?? [],
    date: toIsoString(data.date),
    url: `/articles/${slug}`,
    locale: fileLocale
  }
}

export function getArticles(locale: Locale = defaultLocale): Article[] {
  return fs
    .readdirSync(articlesDir)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, '')
      const { filePath, fileLocale } = resolveArticleFile(slug, locale)
      return parseFile(filePath, fileLocale)
    })
    .sort((a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf())
}

export function getArticleMeta(slug: string, locale: Locale = defaultLocale): Article | null {
  const { filePath, fileLocale } = resolveArticleFile(slug, locale)
  if (!fs.existsSync(filePath)) return null
  return parseFile(filePath, fileLocale)
}

export async function getArticle(slug: string, locale: Locale = defaultLocale): Promise<Article | null> {
  const { filePath, fileLocale } = resolveArticleFile(slug, locale)
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf8')
  const { content } = matter(raw)
  const { code } = await bundleMDX({ source: content, cwd: path.dirname(filePath) })

  return { ...parseFile(filePath, fileLocale), body: code }
}

export async function getArticleContent(slug: string, locale: Locale = defaultLocale): Promise<string | null> {
  const { filePath } = resolveArticleFile(slug, locale)
  if (!fs.existsSync(filePath)) return null
  return matter(fs.readFileSync(filePath, 'utf8')).content
}

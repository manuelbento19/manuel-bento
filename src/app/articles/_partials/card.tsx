'use client'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { type Article } from '@/lib/articles'
import { formatDate } from '@/lib/utils'
import { useLocale } from 'next-intl'
import ArticlePreview from '@/components/ui/article-preview'

type Props = {
  article: Article
}

export default function ArticleCard({ article }: Props) {
  const locale = useLocale()
  const [canHover, setCanHover] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => {
    setPos({ x: e.clientX, y: e.clientY })
  }

  const previewPos = () => {
    const width = 320
    const height = 260
    const left =
      pos.x + 16 + width < window.innerWidth ? pos.x + 16 : pos.x - 16 - width
    const top =
      pos.y + 16 + height < window.innerHeight
        ? pos.y + 16
        : pos.y - 16 - height
    return { left, top }
  }

  return (
    <Card
      className='flex flex-col'
      onMouseMove={handleMouseMove}
      onMouseEnter={() => canHover && setShowPreview(true)}
      onMouseLeave={() => setShowPreview(false)}
    >
      <Link href={article.url} className='group flex h-full flex-col'>
        <CardHeader className='relative flex flex-row items-center gap-3 px-0 py-3 pl-3 text-sm before:absolute before:inset-y-0 before:left-0 before:my-auto before:h-8 before:w-[.18rem] before:rounded-sm before:bg-zinc-400 dark:before:bg-zinc-600'>
          <time
            dateTime={article.date}
            className='text-xs text-zinc-500 dark:text-zinc-400'
          >
            {formatDate(article.date, locale as 'pt' | 'en')}
          </time>
          <span className='rounded border border-border/70 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground'>
            {article.locale === 'en' ? 'EN' : 'PT'}
          </span>
        </CardHeader>
        <CardContent className='flex flex-1 flex-col gap-2 px-0'>
          <CardTitle className='text-base font-semibold leading-snug text-zinc-800 transition-colors group-hover:text-muted-foreground dark:text-zinc-200 md:text-lg'>
            {article.title}
          </CardTitle>
          <CardDescription className='line-clamp-3 text-pretty text-sm leading-relaxed'>
            {article.description}
          </CardDescription>
          <div className='mt-auto flex flex-wrap gap-1.5 pt-3'>
            {article.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className='rounded-full border border-border/70 px-2 py-0.5 text-[11px] text-muted-foreground'
              >
                #{tag}
              </span>
            ))}
          </div>
        </CardContent>
      </Link>

      {showPreview &&
        typeof document !== 'undefined' &&
        createPortal(
          <motion.div
            className='pointer-events-none fixed z-50 shadow-2xl'
            style={{ left: previewPos().left, top: previewPos().top }}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <ArticlePreview article={article} />
          </motion.div>,
          document.body
        )}
    </Card>
  )
}

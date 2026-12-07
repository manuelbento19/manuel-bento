import type { Metadata } from 'next'
import Hero from '../_partials/hero'
import Skills from '../_partials/skills'
import { getMessages, getTranslations } from 'next-intl/server'
import { TranslateDTO } from '@/types'
import { ArrowUpRight, CheckIcon } from 'lucide-react'
import Link from 'next/link'
import { cvContact } from '@/lib/constants'

function renderStrong(content: string) {
  const parts = content.split(/(<strong>.*?<\/strong>)/g)

  return parts.map((part, index) => {
    const match = /^<strong>(.*?)<\/strong>$/.exec(part)
    if (match) return <strong key={index}>{match[1]}</strong>
    return <span key={index}>{part}</span>
  })
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('about.hero')
  return {
    title: t('title'),
    description: t('description')
  }
}

export default async function About() {
  const translations = await getMessages()
  const { about } = translations as TranslateDTO
  const cv = await getTranslations('cv')
  const homeContact = await getTranslations('home.contact')

  return (
    <div className='flex w-full px-4 pb-16 text-zinc-900 dark:text-zinc-200'>
      <div className='container flex flex-col gap-12 pt-32 md:gap-16 md:pt-36'>
        <Hero />

        <section className='grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-start'>
          <div className='space-y-4'>
            {about.hero.data.map((item) => (
              <p key={item} className='text-sm leading-relaxed md:text-base'>
                {item}
              </p>
            ))}
          </div>
          <aside className='rounded-xl border border-border/60 p-5'>
            <p className='mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground'>
              {about.focusLabel}
            </p>
            <ul className='space-y-2.5'>
              {about.hero.focus.map((item) => (
                <li
                  key={item}
                  className='flex items-start gap-2 text-sm leading-relaxed text-muted-foreground'
                >
                  <CheckIcon className='mt-0.5 size-4 shrink-0 text-emerald-500' />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <Skills />

        <section className='space-y-5'>
          <div className='border-b border-border/60 pb-3'>
            <p className='text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground'>
              {about.headings[3]}
            </p>
            <h2 className='mt-1 text-2xl font-semibold tracking-tight md:text-3xl'>
              {cv('experience')}
            </h2>
          </div>
          <div className='space-y-4'>
            {about.work.map((item) => (
              <article key={item.company} className='box p-5'>
                <header className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
                  <h3 className='text-base font-semibold'>{item.title}</h3>
                  <span className='text-xs text-muted-foreground'>
                    {item.started_date} — {item.due_date}
                  </span>
                </header>
                <p className='text-sm text-muted-foreground'>{item.company}</p>
                <p className='mt-3 text-sm leading-relaxed'>
                  {item.description}
                </p>
                <ul className='mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground'>
                  {item.list.map((jobKey) => (
                    <li key={jobKey}>{renderStrong(jobKey)}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <div className='grid gap-6 md:grid-cols-2'>
          <section className='space-y-5'>
            <div className='border-b border-border/60 pb-3'>
              <p className='text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground'>
                {about.headings[1]}
              </p>
              <h2 className='mt-1 text-2xl font-semibold tracking-tight'>
                {cv('education')}
              </h2>
            </div>
            <div className='space-y-3'>
              {about.education.map((item) => (
                <div key={item.provider} className='box p-4'>
                  <header className='flex items-baseline justify-between gap-2'>
                    <h3 className='font-semibold'>{item.provider}</h3>
                  </header>
                  <p className='text-sm text-muted-foreground'>{item.title}</p>
                  <p className='mt-1 text-xs text-muted-foreground'>
                    {item.started_date} — {item.due_date}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className='space-y-5'>
            <div className='border-b border-border/60 pb-3'>
              <p className='text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground'>
                {about.headings[2]}
              </p>
              <h2 className='mt-1 text-2xl font-semibold tracking-tight'>
                {cv('certifications')}
              </h2>
            </div>
            <div className='space-y-3'>
              {about.license.map((item) => (
                <div key={item.provider} className='box p-4'>
                  <Link
                    href={item.link ?? '#'}
                    className='group flex items-start justify-between gap-3'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <div>
                      <h3 className='font-semibold group-hover:underline'>
                        {item.title}
                      </h3>
                      <p className='text-sm text-muted-foreground'>
                        {item.provider}
                      </p>
                      <p className='mt-1 text-xs text-muted-foreground'>
                        {item.due_date}
                      </p>
                    </div>
                    <ArrowUpRight className='mt-0.5 size-4 shrink-0 text-muted-foreground' />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className='flex flex-col justify-between gap-3 rounded-xl border border-border/60 p-5 sm:flex-row sm:items-center'>
          <p className='text-sm text-muted-foreground'>
            {homeContact('description')}
          </p>
          <Link
            href={`mailto:${cvContact.email}`}
            className='text-sm font-medium underline-offset-4 hover:underline'
          >
            {cvContact.email}
          </Link>
        </section>
      </div>
    </div>
  )
}

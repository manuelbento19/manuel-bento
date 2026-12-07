import { Card } from '@/components/ui/card'
import SectionHeading from '@/components/ui/section-heading'
import { TranslateDTO } from '@/types'
import { ArrowUpRight } from 'lucide-react'
import { getMessages } from 'next-intl/server'
import Link from 'next/link'

export default async function Building() {
  const messages = (await getMessages()) as TranslateDTO
  const { building } = messages.home

  return (
    <section className='space-y-6'>
      <SectionHeading
        eyebrow={building.eyebrow}
        title={building.title}
        description={building.description}
      />
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        {building.items.map((item) => (
          <Card key={item.name} className='flex flex-col gap-4 p-5'>
            <div className='flex items-start justify-between gap-3'>
              <div>
                <h3 className='text-lg font-semibold tracking-tight'>
                  {item.name}
                </h3>
                <p className='text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground'>
                  {item.role}
                </p>
              </div>
              <Link
                href={item.link}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`${building.viewProject}: ${item.name}`}
                className='text-muted-foreground transition-colors hover:text-foreground'
              >
                <ArrowUpRight className='size-5' />
              </Link>
            </div>
            <p className='flex-1 text-sm leading-relaxed text-muted-foreground'>
              {item.description}
            </p>
            <div className='flex flex-wrap items-center gap-2'>
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className='rounded-full border border-border/70 px-2.5 py-1 text-[11px] text-muted-foreground'
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href={item.link}
              target='_blank'
              rel='noopener noreferrer'
              className='w-fit text-sm font-medium underline-offset-4 hover:underline'
            >
              {item.linkLabel}
            </Link>
          </Card>
        ))}
      </div>
    </section>
  )
}

import { Constants } from '@/lib'
import { Card, CardContent } from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import { Icon } from '@iconify/react'
import { TranslateDTO } from '@/types'
import { getMessages } from 'next-intl/server'

export default async function Skills() {
  const messages = await getMessages()
  const {
    about: { headings, skillsLabel }
  } = messages as TranslateDTO

  return (
    <section className='space-y-4'>
      <div className='border-b border-border/60 pb-3'>
        <p className='text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground'>
          {skillsLabel}
        </p>
        <h2 className='mt-1 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-200 md:text-3xl'>
          {headings[0]}
        </h2>
      </div>
      <div className='grid auto-rows-fr grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3'>
        {Constants.skills.map((category) => (
          <Card key={category.name} className='h-full'>
            <Tag icon={category.icon}>{category.name}</Tag>
            <CardContent className='flex flex-wrap gap-1.5 px-0 pt-3'>
              {category.list.map(({ name, icon }) => (
                <span
                  key={name}
                  title={name}
                  className='inline-flex items-center gap-1.5 rounded-md border border-border/60 px-2 py-1 text-[11px] text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground'
                >
                  <Icon icon={icon} className='size-4 shrink-0' aria-hidden />
                  {name}
                </span>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

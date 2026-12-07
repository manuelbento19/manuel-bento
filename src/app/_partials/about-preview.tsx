import { Button } from '@/components/ui/button'
import SectionHeading from '@/components/ui/section-heading'
import { TranslateDTO } from '@/types'
import { ArrowRightIcon, CheckIcon } from '@radix-ui/react-icons'
import { getMessages } from 'next-intl/server'
import Link from 'next/link'

export default async function AboutPreview() {
  const messages = (await getMessages()) as TranslateDTO
  const { about } = messages.home
  const focus = messages.about.hero.focus

  return (
    <section className='space-y-6'>
      <SectionHeading eyebrow={about.eyebrow} title={about.title} />
      <div className='grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-start'>
        <div className='space-y-4'>
          <p className='text-sm leading-relaxed text-muted-foreground md:text-base'>
            {about.description}
          </p>
          <p className='text-sm leading-relaxed text-muted-foreground md:text-base'>
            {messages.about.hero.data[2]}
          </p>
          <Button asChild variant='ghost' className='-ml-3'>
            <Link href='/about'>
              {about.cta}
              <ArrowRightIcon className='ml-2 size-4' />
            </Link>
          </Button>
        </div>
        <ul className='space-y-2.5 rounded-xl border border-border/60 p-5'>
          {focus.slice(0, 5).map((item) => (
            <li
              key={item}
              className='flex items-start gap-2 text-sm leading-relaxed text-muted-foreground'
            >
              <CheckIcon className='mt-0.5 size-4 shrink-0 text-emerald-500' />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

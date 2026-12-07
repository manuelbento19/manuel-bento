import { Button } from '@/components/ui/button'
import { cvContact } from '@/lib/constants'
import { TranslateDTO } from '@/types'
import { ArrowRightIcon, EnvelopeClosedIcon } from '@radix-ui/react-icons'
import { getMessages } from 'next-intl/server'
import Link from 'next/link'

export default async function ContactCta() {
  const messages = (await getMessages()) as TranslateDTO
  const { contact } = messages.home

  return (
    <section className='rounded-2xl border border-border/60 bg-secondary/40 p-6 md:p-8'>
      <div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
        <div className='max-w-xl space-y-2'>
          <p className='text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground'>
            {contact.eyebrow}
          </p>
          <h2 className='text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-3xl'>
            {contact.title}
          </h2>
          <p className='text-sm leading-relaxed text-muted-foreground md:text-base'>
            {contact.description}
          </p>
        </div>
        <div className='flex shrink-0 flex-wrap items-center gap-2'>
          <Button asChild>
            <a href={`mailto:${cvContact.email}`}>
              <EnvelopeClosedIcon className='mr-2 size-4' />
              {contact.email}
            </a>
          </Button>
          <Button asChild variant='outline'>
            <Link href='/contact'>
              {contact.cta}
              <ArrowRightIcon className='ml-2 size-4' />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

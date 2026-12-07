import { getMessages, getTranslations } from 'next-intl/server'
import { TranslateDTO } from '@/types'
import type { Metadata } from 'next'
import {
  GitHubLogoIcon,
  LinkedInLogoIcon,
  TwitterLogoIcon,
  InstagramLogoIcon,
  EnvelopeClosedIcon
} from '@radix-ui/react-icons'
import { ArrowUpRight } from 'lucide-react'
import { Icon } from '@iconify/react'
import { socials } from '@/lib/socials'
import { cvContact } from '@/lib/constants'
import Link from 'next/link'

const icons = {
  email: EnvelopeClosedIcon,
  github: GitHubLogoIcon,
  linkedin: LinkedInLogoIcon,
  twitter: TwitterLogoIcon,
  instagram: InstagramLogoIcon,
  medium: () => <Icon icon='simple-icons:medium' className='size-5' />,
  npm: () => <Icon icon='mdi:npm' className='size-5' />
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('contact')
  return {
    title: t('title'),
    description: t('description')
  }
}

export default async function Contact() {
  const messages = await getMessages()
  const contactPage = (messages as TranslateDTO).contact
  const home = (messages as TranslateDTO).home

  return (
    <div className='flex w-full px-4 pb-16 text-zinc-900 dark:text-zinc-200'>
      <div className='container flex flex-col gap-10 pt-32 md:pt-36'>
        <section className='max-w-2xl space-y-4'>
          <p className='text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground'>
            {contactPage.eyebrow}
          </p>
          <h1 className='text-3xl font-bold tracking-tight md:text-4xl'>
            {contactPage.title}
          </h1>
          <p className='text-sm leading-relaxed text-muted-foreground md:text-base'>
            {contactPage.description}
          </p>
          <p className='inline-flex items-center gap-2 text-xs text-muted-foreground'>
            <span className='size-1.5 rounded-full bg-emerald-500' />
            {home.hero.available}
          </p>
        </section>

        <section>
          <Link
            href={`mailto:${cvContact.email}`}
            className='group flex flex-col gap-3 rounded-2xl border border-border/60 p-5 transition-colors hover:border-foreground/25 sm:flex-row sm:items-center sm:justify-between'
          >
            <div className='flex items-center gap-4'>
              <div className='flex size-11 items-center justify-center rounded-xl bg-secondary'>
                <EnvelopeClosedIcon className='size-5' />
              </div>
              <div>
                <p className='text-xs text-muted-foreground'>
                  {home.contact.email}
                </p>
                <p className='text-sm font-medium'>{cvContact.email}</p>
              </div>
            </div>
            <ArrowUpRight className='size-5 text-muted-foreground transition-colors group-hover:text-foreground' />
          </Link>
        </section>

        <section className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
          {socials
            .filter((social) => social.key !== 'email')
            .map((social) => {
              const IconComp = icons[social.key as keyof typeof icons]
              return (
                <a
                  key={social.key}
                  href={social.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='box flex items-center gap-4 p-4 transition-colors hover:border-foreground/25'
                >
                  <div className='flex size-10 items-center justify-center rounded-lg bg-secondary'>
                    <IconComp className='size-5' />
                  </div>
                  <div className='flex flex-col'>
                    <span className='text-xs text-muted-foreground'>
                      {social.label}
                    </span>
                    <span className='text-sm font-medium'>{social.handle}</span>
                  </div>
                </a>
              )
            })}
        </section>
      </div>
    </div>
  )
}

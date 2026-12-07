import { Button } from '@/components/ui/button'
import {
  GitHubLogoIcon,
  LinkedInLogoIcon,
  TwitterLogoIcon,
  InstagramLogoIcon,
  EnvelopeClosedIcon,
  ArrowRightIcon
} from '@radix-ui/react-icons'
import { Icon } from '@iconify/react'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import HeroImage from './hero-image'
import { socials } from '@/lib/socials'

const icons = {
  email: EnvelopeClosedIcon,
  github: GitHubLogoIcon,
  linkedin: LinkedInLogoIcon,
  twitter: TwitterLogoIcon,
  instagram: InstagramLogoIcon,
  medium: () => <Icon icon='simple-icons:medium' className='size-5' />,
  npm: () => <Icon icon='mdi:npm' className='size-8' />
}

type Props = {
  showActions?: boolean
}

export default async function Hero({ showActions = false }: Props) {
  const translation = await getTranslations('about')
  const home = await getTranslations('home.hero')

  return (
    <section className='flex w-full flex-col items-start justify-between gap-10 pb-4 text-zinc-900 dark:text-zinc-200 md:flex-row md:items-center'>
      <div className='max-w-xl space-y-6'>
        <div className='space-y-3'>
          <p className='inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground'>
            <span className='size-1.5 rounded-full bg-emerald-500' />
            {home('available')}
          </p>
          <h1 className='text-4xl font-bold tracking-tight md:text-5xl'>
            Manuel Bento
          </h1>
          <h2 className='text-balance text-lg font-medium text-muted-foreground md:text-xl'>
            {translation('hero.title')}
          </h2>
        </div>

        <p className='max-w-lg text-base leading-relaxed text-muted-foreground'>
          {translation('hero.description')}
        </p>

        {showActions && (
          <div className='flex flex-wrap items-center gap-2'>
            <Button asChild>
              <Link href='/projects'>
                {home('ctaProjects')}
                <ArrowRightIcon className='ml-2 size-4' />
              </Link>
            </Button>
            <Button asChild variant='outline'>
              <Link href='/articles'>{home('ctaArticles')}</Link>
            </Button>
            <Button asChild variant='ghost'>
              <Link href='/contact'>{home('ctaContact')}</Link>
            </Button>
          </div>
        )}

        <div className='flex items-center gap-2'>
          {socials.map((social) => {
            const Icon = icons[social.key as keyof typeof icons]
            return (
              <Button
                size='sm'
                variant='outline'
                className='px-2.5 py-2.5 transition-colors hover:border-foreground/30'
                asChild
                key={social.key}
              >
                <a
                  href={social.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={social.label}
                >
                  <Icon className='size-4' />
                </a>
              </Button>
            )
          })}
        </div>
      </div>

      <HeroImage />
    </section>
  )
}

import type { Metadata } from 'next'
import ProjectList from './_partials/list'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('projects')
  return {
    title: t('title'),
    description: t('description')
  }
}

export default async function Projects() {
  const translation = await getTranslations('projects')

  return (
    <div className='flex w-full px-4 pb-16'>
      <div className='container flex flex-col space-y-10 pt-32 md:pt-36'>
        <div className='max-w-2xl'>
          <p className='text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground'>
            {translation('eyebrow')}
          </p>
          <h1 className='mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-200 md:text-4xl'>
            {translation('title')}
          </h1>
          <p className='mt-4 text-sm text-muted-foreground md:text-base md:leading-relaxed'>
            {translation('description')}
          </p>
        </div>
        <ProjectList />
      </div>
    </div>
  )
}

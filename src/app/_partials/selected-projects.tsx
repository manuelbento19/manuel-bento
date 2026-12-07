import { Button } from '@/components/ui/button'
import SectionHeading from '@/components/ui/section-heading'
import { getProjects } from '@/lib/projects'
import { ArrowRightIcon } from '@radix-ui/react-icons'
import { getLocale, getTranslations } from 'next-intl/server'
import Link from 'next/link'
import ProjectCard from '@/app/projects/_partials/card'

export default async function SelectedProjects() {
  const locale = await getLocale()
  const t = await getTranslations('home.projects')
  const projects = getProjects(locale).slice(0, 4)

  return (
    <section className='space-y-6'>
      <SectionHeading
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description')}
        action={
          <Button asChild variant='outline' size='sm'>
            <Link href='/projects'>
              {t('viewAll')}
              <ArrowRightIcon className='ml-2 size-4' />
            </Link>
          </Button>
        }
      />
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}

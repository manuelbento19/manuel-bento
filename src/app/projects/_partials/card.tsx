'use client'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { Project } from '@/types'
import { getProjectSlug } from '@/lib/projects'
import { getTechnologyName } from '@/lib/technologies'
import { Icon } from '@iconify/react'
import Link from 'next/link'
import React from 'react'
import { LazyComponent } from '@bentoo/react-lazy'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

type Props = {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  const slug = getProjectSlug(project.title)

  return (
    <Card className='group flex flex-col'>
      <CardHeader className='relative aspect-[16/10] overflow-hidden rounded-lg border p-0'>
        <Link
          href={`/projects/${slug}`}
          aria-label={`${project.title} project page`}
          className='absolute inset-0'
        >
          <LazyComponent fallback={<div className='figure absolute inset-0' />}>
            <Image
              src={project.wallpaper}
              alt={project.title}
              width={800}
              height={500}
              sizes='(max-width: 768px) 100vw, 50vw'
              className='size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]'
            />
          </LazyComponent>
        </Link>
      </CardHeader>
      <CardContent className='flex-1 space-y-2.5 px-0 py-4'>
        <div className='flex items-start justify-between gap-3'>
          <CardTitle className='font-semibold tracking-tight'>
            <Link
              href={`/projects/${slug}`}
              className='underline-offset-4 hover:underline'
            >
              {project.title}
            </Link>
          </CardTitle>
          <Link
            href={`/projects/${slug}`}
            aria-label={`${project.title} project page`}
            className='text-muted-foreground transition-colors hover:text-foreground'
          >
            <ArrowUpRight className='size-4' />
          </Link>
        </div>
        <CardDescription className='text-pretty text-xs leading-relaxed md:text-sm'>
          {project.description}
        </CardDescription>
      </CardContent>
      <CardFooter className='mt-auto flex items-center justify-between p-0'>
        <div className='flex items-center gap-1'>
          {project.link.repo && (
            <Button size='sm' variant='ghost' className='px-2' asChild>
              <Link
                href={project.link.repo}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`${project.title} GitHub repository`}
              >
                <Icon icon='mdi:github' className='size-4' />
              </Link>
            </Button>
          )}
          <ul className='flex items-center gap-1.5 pl-1'>
            {project.techs.map((item) => (
              <li
                key={item}
                title={getTechnologyName(item)}
                className='text-muted-foreground transition-colors hover:text-foreground'
              >
                <Icon icon={item} className='size-4' aria-hidden />
                <span className='sr-only'>{getTechnologyName(item)}</span>
              </li>
            ))}
          </ul>
        </div>
        {project.link.host && (
          <Button size='sm' variant='ghost' className='px-2' asChild>
            <Link
              href={project.link.host}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`Visit ${project.title}`}
            >
              <Icon icon='ion:navigate-outline' className='size-4' />
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

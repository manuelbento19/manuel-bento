import React from 'react'
import { cn } from '@/lib/utils'

type Props = {
  eyebrow: string
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className
}: Props) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 border-b border-border/60 pb-4 sm:flex-row sm:items-end sm:justify-between',
        className
      )}
    >
      <div className='max-w-xl space-y-2'>
        <p className='text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground'>
          {eyebrow}
        </p>
        <h2 className='text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-3xl'>
          {title}
        </h2>
        {description && (
          <p className='text-sm leading-relaxed text-muted-foreground'>
            {description}
          </p>
        )}
      </div>
      {action && <div className='shrink-0'>{action}</div>}
    </div>
  )
}

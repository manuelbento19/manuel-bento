'use client'
import { LazyComponent } from '@bentoo/react-lazy'
import Image from 'next/image'

export default function HeroImage() {
  return (
    <div className='relative h-64 w-full max-w-64 shrink-0 overflow-hidden rounded-2xl border border-border/60 bg-secondary p-0 grayscale transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:grayscale-0 md:h-72 md:w-72 md:max-w-72 md:rotate-2'>
      <LazyComponent fallback={<div className='figure absolute inset-0' />}>
        <Image
          src='/myself-square.png'
          alt='Manuel Bento'
          width={512}
          height={512}
          priority
          className='size-full object-cover'
        />
      </LazyComponent>
    </div>
  )
}

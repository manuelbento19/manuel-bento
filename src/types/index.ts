import { AbstractIntlMessages } from 'next-intl'
import { type Article } from '@/lib/articles'

export type Project = {
  title: string
  description: string
  longDescription?: string
  features?: string[]
  link: {
    repo?: string
    host?: string
  }
  techs: string[]
  wallpaper: string
}

export type TranslateDTO = AbstractIntlMessages & {
  locales: {
    pt: string
    en: string
  }
  layout: {
    header: {
      label: string
      link: string
    }[]
  }
  about: {
    hero: {
      title: string
      description: string
      data: string[]
      focus: string[]
    }
    headings: string[]
    focusLabel: string
    skillsLabel: string
    education: {
      title: string
      provider: string
      started_date: string
      due_date: string
    }[]
    license: {
      title: string
      provider: string
      due_date: string
      link?: string
    }[]
    work: {
      title: string
      company: string
      started_date: string
      due_date: string
      description: string
      list: string[]
    }[]
  }
  projects: {
    eyebrow: string
    title: string
    description: string
    features: string
    data: Project[]
  }
  articles: {
    eyebrow: string
    title: string
    description: string
    comments: string
    data: Article[]
  }
  notFound: {
    title: string
    subtitle: string
    action: string
  }
  contact: {
    eyebrow: string
    title: string
    description: string
  }
  home: {
    hero: {
      available: string
      ctaProjects: string
      ctaArticles: string
      ctaContact: string
    }
    building: {
      eyebrow: string
      title: string
      description: string
      viewProject: string
      items: {
        name: string
        role: string
        description: string
        link: string
        linkLabel: string
        tags: string[]
      }[]
    }
    projects: {
      eyebrow: string
      title: string
      description: string
      viewAll: string
    }
    about: {
      eyebrow: string
      title: string
      description: string
      cta: string
    }
    articles: {
      eyebrow: string
      title: string
      description: string
      viewAll: string
    }
    contact: {
      eyebrow: string
      title: string
      description: string
      cta: string
      email: string
    }
  }
  common: {
    back: string
    previous: string
    next: string
    readTime: string
  }
  claps: {
    ariaLabel: string
    alreadyClapped: string
    error: string
  }
  cv: {
    title: string
    print: string
    profile: string
    bio: string
    experience: string
    projects: string
    technologies: string
    education: string
    skills: string
    certifications: string
    languages: string
    contact: string
    present: string
    location: string
    languagesList: {
      name: string
      level: string
    }[]
  }
}

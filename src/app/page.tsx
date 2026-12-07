import Hero from './_partials/hero'
import Building from './_partials/building'
import SelectedProjects from './_partials/selected-projects'
import AboutPreview from './_partials/about-preview'
import LatestArticles from './_partials/latest-articles'
import ContactCta from './_partials/contact-cta'

export default function Home() {
  return (
    <div className='flex w-full px-4 pb-16'>
      <div className='container flex flex-col gap-16 pt-32 md:gap-20 md:pt-36'>
        <Hero showActions />
        <Building />
        <SelectedProjects />
        <AboutPreview />
        <LatestArticles />
        <ContactCta />
      </div>
    </div>
  )
}

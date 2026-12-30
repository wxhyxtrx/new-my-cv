import { useEffect } from 'react'
import { About } from '@/components/organisms/about'
import { Contact } from '@/components/organisms/contact'
import { Experience } from '@/components/organisms/experience'
import { Header } from '@/components/organisms/header'
import { Overview } from '@/components/organisms/overview'
import { Projects } from '@/components/organisms/projects'
import { PortfolioLayout } from '@/components/templates/portfolio-layout'

export function Home() {
  // The browser looks for the #section before React has drawn it, so go there once it exists.
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <PortfolioLayout header={<Header />}>
      <Overview />
      <Experience />
      <Projects />
      <About />
      <Contact />
    </PortfolioLayout>
  )
}

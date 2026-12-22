import { AboutSection } from '../components/home/AboutSection'
import { ContactSection } from '../components/home/ContactSection'
import { HeroSection } from '../components/home/HeroSection'
import { HomeFooter } from '../components/home/HomeFooter'
import { HomeHeader } from '../components/home/HomeHeader'
import { ProjectsSection } from '../components/home/ProjectsSection'
import { useLanguage } from '../context/languageContext'

export function HomePage() {
  const { lang, t } = useLanguage()
  const home = t.home
  const projects = t.projects

  return (
    <div className="bg-canvas text-ink min-h-screen transition-colors">
      <title>{home.meta.title}</title>

      <HomeHeader brand={home.brand} nav={home.nav} />

      <main>
        <HeroSection brand={home.brand} hero={home.hero} channels={home.contact.channels} lang={lang} />
        <AboutSection about={home.about} />
        <ProjectsSection
          lang={lang}
          sectionCopy={home.projects}
          categoryLabels={projects.categories}
          statusLabels={projects.statuses}
        />
        <ContactSection contact={home.contact} />
      </main>

      <HomeFooter brand={home.brand} channels={home.contact.channels} footer={home.footer} />
    </div>
  )
}

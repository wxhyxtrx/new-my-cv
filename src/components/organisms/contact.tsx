import { Button } from '@/components/atoms/button'
import { profile } from '@/data/content'

const link = 'inline-flex min-h-11 items-center'

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mt-18 flex scroll-mt-18 flex-wrap items-center gap-x-6 gap-y-2 rounded-card bg-card px-5 py-4.5 md:px-6.5 md:py-4"
    >
      <h2 id="contact-title" className="text-[1.1875rem]">
        Contact
      </h2>
      <a href={`mailto:${profile.email}`} className={`${link} w-full md:w-auto`}>
        {profile.email}
      </a>
      <a href={profile.whatsapp.url} className={`${link} w-full md:w-auto`}>
        WhatsApp {profile.whatsapp.label}
      </a>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 md:ml-auto">
        <a href={profile.linkedin} className={link}>
          LinkedIn
        </a>
        <a href={profile.github} className={link}>
          GitHub
        </a>
        <Button asChild>
          <a href={profile.cv} download>
            Download CV
          </a>
        </Button>
      </div>
    </section>
  )
}

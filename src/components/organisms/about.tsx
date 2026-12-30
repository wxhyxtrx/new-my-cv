import { SocialLinks } from '@/components/molecules/social-links'
import { education, profile, skills } from '@/data/content'

const label = 'mb-3 text-base font-normal text-muted-foreground'
const item = 'py-1 text-[1.0625rem] text-foreground'

export function About() {
  return (
    <section id="about" className="scroll-mt-7.5 pt-18">
      <h2 className="mb-4.5 text-[clamp(1.7rem,3vw,2.25rem)] tracking-[-.02em]">About</h2>
      <div className="grid gap-9 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div className="grid gap-5 md:grid-cols-[1fr_13rem] md:items-start md:gap-10 lg:grid-cols-1 lg:content-start lg:gap-6">
          <p className="max-w-[36em] text-lg leading-[1.6] text-pretty text-foreground">{profile.about}</p>
          <div className="flex flex-wrap gap-2.5 md:flex-col lg:flex-row">
            <SocialLinks labeled github={profile.github} linkedin={profile.linkedin} email={profile.email} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-4">
          {skills.map(({ title, items }) => (
            <div key={title}>
              <h3 className={label}>{title}</h3>
              <ul>
                {items.map((skill) => (
                  <li key={skill} className={item}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-full">
            <h3 className={label}>Education</h3>
            <ul className="grid gap-x-5 gap-y-3 md:grid-cols-2">
              {education.map(({ school, text }) => (
                <li key={school} className={item}>
                  {school}
                  <small className="block text-[.9375rem] text-copy">{text}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

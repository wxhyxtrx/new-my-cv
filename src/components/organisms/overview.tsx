import { Button } from '@/components/atoms/button'
import { Card } from '@/components/atoms/card'
import { SocialLinks } from '@/components/molecules/social-links'
import { ImageSlider } from '@/components/organisms/image-slider'
import { ProfileSidebar } from '@/components/organisms/profile-sidebar'
import { Timeline } from '@/components/organisms/timeline'
import { entries, profile } from '@/data/content'

const job = entries.find((entry) => entry.kind === 'now')!
const cardTitle = 'text-[1.1875rem]'
const cardLink = 'mt-2 inline-flex min-h-11 items-center self-start'

export function Overview() {
  return (
    <div className="grid gap-3.5 lg:grid-cols-[1fr_18.5rem] lg:gap-6.5">
      <div className="grid items-center gap-3.5 xs:grid-cols-[auto_1fr] md:grid-cols-[1fr_auto_auto] md:content-start md:gap-y-4.5 lg:grid-cols-[48px_1fr_auto] lg:grid-rows-[auto_1fr] lg:gap-x-5">
        <div className="col-span-full min-w-0 pt-3.5 pb-1 text-lg md:col-span-1 md:pb-2.5 lg:col-span-2">
          <p>{profile.role}</p>
          <h1 className="mt-1 text-[clamp(2rem,4vw,3rem)] tracking-[-.025em]">{profile.name}</h1>
          <p className="mt-2">{profile.tagline}</p>
        </div>
        <Button asChild className="justify-self-start">
          <a href={profile.cv} download>
            Download CV
          </a>
        </Button>
        <div className="flex gap-2.5 lg:flex-col lg:self-start">
          <SocialLinks github={profile.github} linkedin={profile.linkedin} email={profile.email} />
        </div>
        <div className="col-span-full grid min-w-0 gap-3.5 md:grid-cols-2 lg:col-span-2 lg:col-start-2 lg:grid-cols-6 lg:grid-rows-[auto_1fr] lg:self-stretch">
          <Timeline today={new Date()} className="min-w-0 overflow-hidden md:col-span-2 lg:col-span-4" />
          <Card className="flex flex-col bg-[linear-gradient(215deg,color-mix(in_srgb,var(--now)_20%,var(--card)),var(--card)_58%)] md:col-span-2">
            <h2 className={cardTitle}>Current job</h2>
            <h3 className="mt-auto pt-11 text-2xl leading-[1.2] md:pt-6 lg:pt-11">{job.name}</h3>
            <p className="mt-2 text-[.9375rem]">{profile.currentJob.company}</p>
            <p className="mt-2.5 text-foreground">{profile.currentJob.work}</p>
            <a href={`#${job.id}`} className={cardLink}>
              Read about this job
            </a>
          </Card>
          <Card className="flex flex-col lg:col-span-2">
            <h2 className={cardTitle}>Main tools</h2>
            <p className="mt-5.5 text-lg text-foreground">{profile.mainTools}</p>
            <a href="#about" className={cardLink}>
              See all skills
            </a>
          </Card>
          <Card className="lg:col-span-2">
            <h2 className={cardTitle}>Degree</h2>
            <p className="mt-6.5 text-[2.6rem] leading-[1.1] tracking-[-.02em] text-foreground">{profile.degree.year}</p>
            <p className="text-[.9375rem]">{profile.degree.text}</p>
          </Card>
          <ImageSlider className="md:col-span-2" />
        </div>
      </div>
      <ProfileSidebar />
    </div>
  )
}

import { Badge } from '@/components/atoms/badge'
import { JobCard } from '@/components/molecules/job-card'
import { entries, jobs } from '@/data/content'
import { imageUrl } from '@/lib/images'
import { formatPeriod } from '@/lib/timeline'

export function Experience() {
  return (
    <section id="work" className="scroll-mt-7.5 pt-18">
      <h2 className="mb-4.5 text-[clamp(1.7rem,3vw,2.25rem)] tracking-[-.02em]">Experience</h2>
      <div className="grid gap-3.5">
        {jobs.map(({ id, role, stack, items }) => {
          const { name, from, to } = entries.find((entry) => entry.id === id)!
          const shown = items.filter(({ picture }) => picture && imageUrl(picture.file))
          return (
            <article
              key={id}
              id={id}
              className="grid scroll-mt-18 gap-5 rounded-card border bg-side p-3 lg:grid-cols-[1fr_3.6fr] lg:gap-4"
            >
              <header className="px-2 pt-2 lg:sticky lg:top-16 lg:self-start">
                <h3 className="text-[1.375rem] leading-[1.2] text-balance">{name}</h3>
                <p className="mt-2 text-[.9375rem]">{role}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <p className="text-[.9375rem] text-muted-foreground">{formatPeriod(from, to)}</p>
                  {to ? <Badge variant="past">Past job</Badge> : <Badge variant="now">Current job</Badge>}
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {stack.map((tool) => (
                    <li key={tool} className="flex">
                      <Badge>{tool}</Badge>
                    </li>
                  ))}
                </ul>
              </header>
              <div className="grid min-w-0 content-start gap-2.5">
                {shown.length > 0 && (
                  <div className="flex flex-col gap-2.5 md:flex-row">
                    {shown.map((item) => (
                      <JobCard key={item.title} {...item} alone={shown.length === 1} />
                    ))}
                  </div>
                )}
                {items
                  .filter((item) => !shown.includes(item))
                  .map((item) => (
                    <JobCard key={item.title} {...item} />
                  ))}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

import { Badge } from '@/components/atoms/badge'
import { JobCard } from '@/components/molecules/job-card'
import { entries, jobs } from '@/data/content'
import { imageUrl } from '@/lib/images'
import { formatPeriod } from '@/lib/timeline'
import { cn } from '@/lib/utils'

export function Experience() {
  return (
    <section id="work" className="scroll-mt-7.5 pt-18">
      <h2 className="mb-4.5 text-[clamp(1.7rem,3vw,2.25rem)] tracking-[-.02em]">Experience</h2>
      <div className="grid items-start gap-3.5 md:grid-cols-2 lg:grid-cols-[2.1fr_1fr_1fr]">
        {jobs.map(({ id, role, stack, items }, i) => {
          const { name, from, to } = entries.find((entry) => entry.id === id)!
          const wide = i === 0
          return (
            <article
              key={id}
              id={id}
              className={cn('scroll-mt-18 rounded-card border bg-side p-3', wide && 'md:col-span-2 lg:col-span-1')}
            >
              <header className="px-2 pt-2 pb-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[1.1875rem]">{name}</h3>
                  {to ? <Badge variant="past">Past job</Badge> : <Badge variant="now">Current job</Badge>}
                </div>
                <p className="mt-1 text-[.9375rem]">{role}</p>
                <p className="mt-1 text-[.9375rem] text-muted-foreground">{formatPeriod(from, to)}</p>
                <ul className="mt-3.5 flex flex-wrap gap-1.5">
                  {stack.map((tool) => (
                    <li key={tool} className="flex">
                      <Badge>{tool}</Badge>
                    </li>
                  ))}
                </ul>
              </header>
              <div className={cn('grid items-start gap-2.5', wide && 'md:grid-cols-2 lg:grid-rows-[auto_1fr]')}>
                {items.map((item, n) => (
                  <JobCard
                    key={item.title}
                    {...item}
                    className={wide && n === 0 && item.picture && imageUrl(item.picture.file) ? 'lg:row-span-2' : undefined}
                  />
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

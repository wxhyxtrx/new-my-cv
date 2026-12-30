import { Card } from '@/components/atoms/card'
import { TimelineBar } from '@/components/molecules/timeline-bar'
import { entries } from '@/data/content'
import { buildTimeline } from '@/lib/timeline'

const legend = [
  { label: 'Current job', color: 'bg-now ring-[1.5px] ring-now-edge ring-inset' },
  { label: 'Past jobs', color: 'bg-past' },
  { label: 'My projects', color: 'bg-own' },
]

export function Timeline({ today, className }: { today: Date; className?: string }) {
  const { years, months, now, bars } = buildTimeline(entries, today)
  const afterNow = `${(1 - now / months) * 100}%`

  return (
    <Card aria-labelledby="timeline" className={className}>
      <div className="flex flex-wrap justify-between gap-x-5 gap-y-1.5">
        <h2 id="timeline" className="text-[1.1875rem]">
          Timeline
        </h2>
        <ul className="flex gap-3.5 text-sm">
          {legend.map(({ label, color }) => (
            <li key={label} className="flex items-center gap-1.5">
              <i className={`size-3 shrink-0 rounded-[4px] ${color}`} />
              {label}
            </li>
          ))}
        </ul>
      </div>
      <div
        className="relative mt-4.5 pt-6.5"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, var(--border) 0 1px, transparent 1px ${100 / years.length}%)`,
        }}
      >
        <div aria-hidden="true" className="absolute top-3 bottom-0 w-0.5 bg-foreground" style={{ right: afterNow }} />
        <em
          className="absolute -top-1 rounded-md bg-foreground px-2 py-1.25 text-[.8125rem] leading-none font-semibold text-panel not-italic"
          style={{ right: afterNow }}
        >
          Now
        </em>
        <ol>
          {bars.map((bar) => (
            <li key={bar.id}>
              <TimelineBar bar={bar} months={months} />
            </li>
          ))}
        </ol>
      </div>
      <div
        aria-hidden="true"
        className="mt-2 grid text-[.8125rem] text-muted-foreground"
        style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}
      >
        {years.map((year) => (
          <span key={year}>{year}</span>
        ))}
      </div>
    </Card>
  )
}

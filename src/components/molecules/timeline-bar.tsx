import { cn } from '@/lib/utils'
import { formatPeriod, type Bar } from '@/lib/timeline'

const fill = { now: 'bg-now ring-[1.5px] ring-now-edge ring-inset', past: 'bg-past', own: 'bg-own' }

export function TimelineBar({ bar, months }: { bar: Bar; months: number }) {
  const { start, span, label } = bar
  const end = start + span
  const inside = label === 'inside'
  const column = { inside: `${start} / ${end}`, before: `1 / ${start}`, after: `${end} / -1` }[label]

  return (
    <a
      href={`#${bar.id}`}
      className="group grid min-h-[3.25rem] items-center leading-[1.2] no-underline"
      style={{ gridTemplateColumns: `repeat(${months}, 1fr)` }}
    >
      <span
        className={cn('row-start-1 h-[2.75rem] rounded-[10px] transition-[filter] duration-150 group-hover:brightness-110', fill[bar.kind])}
        style={{ gridColumn: `${start} / ${end}` }}
      />
      <span
        className={cn(
          'z-10 row-start-1 px-2 whitespace-nowrap',
          inside ? 'text-primary-foreground xs:pl-3.5' : 'bg-card',
          label === 'before' ? 'justify-self-end pr-2.5 text-right' : 'justify-self-start',
        )}
        style={{ gridColumn: column }}
      >
        <strong
          className={cn(
            'block text-[.75rem] font-medium underline-offset-3 group-hover:underline xs:text-[.9375rem]',
            !inside && 'text-foreground',
          )}
        >
          {bar.short ? (
            <>
              <span className="md:hidden">{bar.short}</span>
              <span className="max-md:hidden">{bar.name}</span>
            </>
          ) : (
            bar.name
          )}
        </strong>
        <small className={cn('block text-[.75rem] xs:text-[.8125rem]', !inside && 'text-muted-foreground')}>
          {formatPeriod(bar.from, bar.to)}
        </small>
      </span>
    </a>
  )
}

import type { Entry, Month } from '../data/content.ts'

export type Bar = Entry & { start: number; span: number; label: 'inside' | 'before' | 'after' }

const parse = (month: Month) => month.split('-').map(Number) as [year: number, month: number]

/** Months are counted from 1 = January of the earliest entry's year. */
export function buildTimeline(entries: Entry[], today: Date) {
  const firstYear = Math.min(...entries.map((e) => parse(e.from)[0]))
  const index = (month: Month) => {
    const [y, m] = parse(month)
    return (y - firstYear) * 12 + m
  }
  // A visitor's clock can be wrong: never let "now" fall before the latest start.
  const now = Math.max((today.getFullYear() - firstYear) * 12 + today.getMonth() + 1, ...entries.map((e) => index(e.from)))
  const months = Math.ceil(now / 12) * 12

  const bars = entries.map((entry): Bar => {
    const start = index(entry.from)
    const end = entry.to ? index(entry.to) : now
    const span = end - start + 1
    const label = span / months >= 0.5 ? 'inside' : months - end > start - 1 ? 'after' : 'before'
    return { ...entry, start, span, label }
  })
  return { years: Array.from({ length: months / 12 }, (_, i) => firstYear + i), months, now, bars }
}

const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function formatPeriod(from: Month, to?: Month): string {
  const format = (month: Month) => {
    const [y, m] = parse(month)
    return `${names[m - 1]} ${y}`
  }
  return `${format(from)} - ${to ? format(to) : 'Present'}`
}

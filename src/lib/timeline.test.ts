import { assert, test } from 'vitest'
import { entries } from '../data/content.ts'
import { buildTimeline, formatPeriod } from './timeline.ts'

const at = (day: string) => buildTimeline(entries, new Date(day + 'T12:00'))
const pick = (t: ReturnType<typeof at>) => t.bars.map((b) => [b.id, b.start, b.span, b.label])

test('December 2027 fills the fifth year', () => {
  const t = at('2027-12-30')
  assert.deepEqual([t.years, t.months, t.now], [[2023, 2024, 2025, 2026, 2027], 60, 60])
  assert.deepEqual(pick(t), [
    ['qoin', 2, 33, 'inside'],
    ['pokedex', 21, 2, 'after'],
    ['hoppas', 26, 3, 'after'],
    ['teman', 31, 30, 'inside'],
    ['arcadia', 37, 24, 'before'],
    ['nihongo', 48, 13, 'before'],
    ['cinemax', 49, 12, 'before'],
  ])
})

test('January 2027 adds a year and moves Now', () => {
  const t = at('2027-01-01')
  assert.deepEqual([t.years.length, t.months, t.now], [5, 60, 49])
  assert.deepEqual(pick(t), [
    ['qoin', 2, 33, 'inside'],
    ['pokedex', 21, 2, 'after'],
    ['hoppas', 26, 3, 'after'],
    ['teman', 31, 19, 'before'],
    ['arcadia', 37, 13, 'before'],
    ['nihongo', 48, 2, 'before'],
    ['cinemax', 49, 1, 'before'],
  ])
})

test('a wrong visitor clock falls back to the latest start month', () => {
  assert.deepEqual(at('2020-05-01'), at('2027-01-01'))
})

test('periods', () => {
  assert.strictEqual(formatPeriod('2023-02', '2025-10'), 'Feb 2023 - Oct 2025')
  assert.strictEqual(formatPeriod('2026-01'), 'Jan 2026 - Present')
})

import { useEffect, useState } from 'react'
import { ThemeToggle } from '@/components/molecules/theme-toggle'
import { sections } from '@/data/content'

function currentSection() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  if (window.scrollY > 0 && atBottom) return sections.at(-1)!.id
  const passed = sections.findLast(({ id }) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top
    return top !== undefined && top < 140
  })
  return (passed ?? sections[0]).id
}

export function Header() {
  const [current, setCurrent] = useState(sections[0].id)

  useEffect(() => {
    const update = () => setCurrent(currentSection())
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className="sticky top-0 z-20 bg-background">
      <nav aria-label="Sections" className="flex justify-between xs:px-2.5 md:justify-start md:gap-6.5 md:px-8.5">
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={id === current || undefined}
            className="relative flex min-h-14 items-center px-1 text-[.9375rem] text-copy no-underline xs:px-1.5 first:hidden hover:text-foreground aria-[current]:font-semibold aria-[current]:text-foreground aria-[current]:after:absolute aria-[current]:after:-bottom-px aria-[current]:after:left-1/2 aria-[current]:after:h-2.75 aria-[current]:after:w-5.5 aria-[current]:after:-translate-x-1/2 aria-[current]:after:bg-panel aria-[current]:after:[clip-path:polygon(50%_0,100%_100%,0_100%)] md:first:flex"
          >
            {label}
          </a>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  )
}

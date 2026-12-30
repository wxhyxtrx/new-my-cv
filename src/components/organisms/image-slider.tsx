import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/atoms/button'
import { NextIcon, PauseIcon, PlayIcon, PreviousIcon } from '@/components/atoms/icons'
import { slides } from '@/data/content'
import { imageUrl } from '@/lib/images'

const visible = slides.filter((slide) => imageUrl(slide.picture.file))
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function ImageSlider({ className = '' }: { className?: string }) {
  const list = useRef<HTMLUListElement>(null)
  const [playing, setPlaying] = useState(() => !reducedMotion())

  const move = (step: 1 | -1) => {
    const { clientWidth, scrollLeft } = list.current!
    const next = (Math.round(scrollLeft / clientWidth) + step + visible.length) % visible.length
    list.current!.scrollTo({ left: next * clientWidth, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    if (!playing) return
    const ul = list.current!
    let timer = 0
    // Restarting on every scroll gives each screen its full time, also after a swipe.
    const restart = () => {
      clearInterval(timer)
      timer = window.setInterval(() => {
        const inUse = ul.parentElement!.matches(':hover, :has(:focus-visible)')
        if (!inUse && !document.hidden) move(1)
      }, 5000)
    }
    restart()
    ul.addEventListener('scroll', restart, { passive: true })
    return () => {
      clearInterval(timer)
      ul.removeEventListener('scroll', restart)
    }
  }, [playing])

  return (
    <section
      aria-label="Screens from my work"
      className={`relative grid min-h-[17.5rem] overflow-hidden rounded-card bg-card md:min-h-[25rem] lg:min-h-[17.5rem] ${className}`}
    >
      <ul
        ref={list}
        tabIndex={0}
        aria-label={`${visible.length} screens, scroll sideways`}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-card [scrollbar-width:none] focus-visible:-outline-offset-3"
      >
        {visible.map(({ target, title, note, picture }, i) => (
          <li key={title} className="shrink-0 basis-full snap-start snap-always">
            <a
              href={`#${target}`}
              className="group flex h-full flex-col rounded-card pb-3.5 no-underline focus-visible:-outline-offset-3"
            >
              <img
                src={imageUrl(picture.file)}
                width={picture.width}
                height={picture.height}
                alt=""
                loading={i === 0 ? 'eager' : 'lazy'}
                className="h-0 min-h-0 w-full grow basis-0 object-cover object-left-top"
              />
              <strong className="mt-3 mr-31 ml-4.5 leading-[1.3] font-medium group-hover:underline">{title}</strong>
              <small className="mt-0.5 mr-31 ml-4.5 text-sm text-copy">{note}</small>
            </a>
          </li>
        ))}
      </ul>
      <Button
        variant="icon"
        type="button"
        className="absolute top-3 right-3 size-11 border-0 bg-secondary hover:bg-border"
        aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
        onClick={() => setPlaying(!playing)}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </Button>
      <div className="absolute right-3 bottom-3 flex gap-1.5">
        <Button variant="icon" type="button" className="size-11.5 border-0 bg-secondary hover:bg-border" aria-label="Previous screen" onClick={() => move(-1)}>
          <PreviousIcon />
        </Button>
        <Button variant="icon" type="button" className="size-11.5 border-0 bg-secondary hover:bg-border" aria-label="Next screen" onClick={() => move(1)}>
          <NextIcon />
        </Button>
      </div>
    </section>
  )
}

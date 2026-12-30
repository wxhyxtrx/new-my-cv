import { useEffect, useRef } from 'react'
import type { Picture, Project } from '@/data/content'
import { imageUrl } from '@/lib/images'
import { cn } from '@/lib/utils'

function Shot({ picture, className }: { picture: Picture; className?: string }) {
  const image = useRef<HTMLImageElement>(null)

  // Fades in once, when it scrolls into view. Without JavaScript or motion the picture is simply there.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const reveal = image.current!.animate(
      [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
      { duration: 600, easing: 'ease-out' },
    )
    reveal.pause()
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        reveal.play()
        observer.disconnect()
      },
      { threshold: 0.15 },
    )
    observer.observe(image.current!)
    return () => {
      observer.disconnect()
      reveal.cancel()
    }
  }, [])

  return (
    <img
      ref={image}
      src={imageUrl(picture.file)}
      width={picture.width}
      height={picture.height}
      alt={picture.alt}
      loading="lazy"
      className={cn('h-auto w-full rounded-xl object-cover object-left-top', className)}
    />
  )
}

function Pictures({ layout, pictures }: Pick<Project, 'layout' | 'pictures'>) {
  const shown = pictures.filter((picture) => imageUrl(picture.file))
  const stage = 'grid gap-3.5 rounded-3xl bg-secondary p-3.5 md:p-5.5'

  if (layout === 'strip')
    return (
      <div className={cn(stage, 'md:grid-cols-[1.6fr_2.323fr] md:gap-4.5')}>
        {shown.map((picture, i) => (
          <Shot key={picture.file} picture={picture} className={i === 0 ? 'aspect-[2160/1350]' : 'aspect-[2160/930]'} />
        ))}
      </div>
    )

  if (layout === 'split')
    return (
      <div className={cn(stage, 'grid-cols-2 md:grid-cols-[3.2fr_1fr_1fr] md:gap-4.5')}>
        {shown.map((picture, i) => (
          <Shot
            key={picture.file}
            picture={picture}
            className={i === 0 ? 'col-span-2 md:col-span-1 md:h-full' : 'aspect-[780/1150] md:aspect-auto md:h-full md:min-h-0 md:[contain:size]'}
          />
        ))}
      </div>
    )

  const [cover, ...rest] = shown
  return (
    <div className={cn(stage, 'md:gap-5', rest.length > 1 ? 'md:grid-cols-[2.09fr_1fr]' : 'items-start md:grid-cols-2')}>
      <Shot picture={cover} className="md:h-full" />
      <div className="grid content-between gap-3.5">
        {rest.map((picture) => (
          <figure key={picture.file}>
            <Shot picture={picture} />
            <figcaption className="mt-2 text-[.9375rem] text-foreground">{picture.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

type Props = { project: Project; name: string; period: string }

export function ProjectItem({ project, name, period }: Props) {
  const { id, layout, pictures, summary, stack, link, points } = project
  const split = layout === 'split'

  const facts = (
    <div className={cn('grid gap-7 md:grid-cols-2', split ? 'lg:block' : 'lg:grid-cols-[4fr_7fr] lg:gap-16')}>
      <div>
        <h3 className="text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] tracking-[-.03em]">{name}</h3>
        <p className="mt-3 text-[1.1875rem] leading-[1.45] text-foreground">{summary}</p>
        <p className="mt-3.5 text-sm text-muted-foreground">
          {period}
          <br />
          {stack}
        </p>
        <a href={link.url} className="mt-2 inline-flex min-h-11 items-center">
          {link.label}
        </a>
      </div>
      <dl className={cn('grid content-start gap-5.5', split ? 'lg:mt-7' : 'lg:grid-cols-3 lg:gap-8')}>
        {points.map(({ title, text }) => (
          <div key={title}>
            <dt className="text-[1.0625rem] font-medium text-foreground">{title}</dt>
            <dd className="mt-1">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )

  return (
    <article
      id={id}
      className={cn('grid scroll-mt-18 gap-6 not-first-of-type:mt-18', split && 'lg:grid-cols-[3.4fr_9fr] lg:items-center lg:gap-12')}
    >
      {split && facts}
      <Pictures layout={layout} pictures={pictures} />
      {!split && facts}
    </article>
  )
}

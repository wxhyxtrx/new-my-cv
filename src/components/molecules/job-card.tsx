import { RevealImage } from '@/components/atoms/reveal-image'
import type { Job } from '@/data/content'
import { imageUrl } from '@/lib/images'
import { cn } from '@/lib/utils'

type Props = Job['items'][number] & { alone?: boolean }

/** `alone`: the only picture of a job, so its text sits beside it instead of below. */
export function JobCard({ title, text, picture, alone }: Props) {
  const src = picture && imageUrl(picture.file)

  if (!src)
    return (
      <div className="gap-6 rounded-[14px] bg-card p-4 md:flex md:items-baseline">
        <h4 className="shrink-0 text-[1.0625rem] leading-[1.3]">{title}</h4>
        <p className="mt-1 text-[.9375rem] md:mt-0">{text}</p>
      </div>
    )

  return (
    <div
      className={cn('min-w-0 rounded-[14px] bg-card p-4 md:basis-0', alone && 'md:grid md:grid-cols-2 md:items-center md:gap-7')}
      // Growing by the picture's shape gives pictures in one row the same height, uncropped.
      style={{ flexGrow: picture.width / picture.height }}
    >
      <RevealImage
        src={src}
        width={picture.width}
        height={picture.height}
        alt={picture.alt}
        className={cn('h-auto w-full rounded-[9px]', picture.dim && 'brightness-80')}
      />
      <div className={cn('mt-3.5', alone && 'md:mt-0')}>
        <h4 className="text-[1.0625rem] leading-[1.3]">{title}</h4>
        <p className="mt-1 max-w-[34em] text-[.9375rem] text-pretty">{text}</p>
        <p className="mt-2.5 text-[.8125rem] text-muted-foreground">{picture.caption ?? 'Sample data shown'}</p>
      </div>
    </div>
  )
}

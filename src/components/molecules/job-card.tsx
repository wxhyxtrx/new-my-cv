import type { Job } from '@/data/content'
import { imageUrl } from '@/lib/images'
import { cn } from '@/lib/utils'

export function JobCard({ title, text, picture, className }: Job['items'][number] & { className?: string }) {
  const src = picture && imageUrl(picture.file)
  return (
    <div className={cn('rounded-[14px] bg-card p-4', className)}>
      {src && (
        <img
          src={src}
          width={picture.width}
          height={picture.height}
          alt={picture.alt}
          loading="lazy"
          className={cn('mb-3.5 h-auto w-full rounded-[9px]', picture.dim && 'brightness-80')}
        />
      )}
      <h4 className="text-[1.0625rem] leading-[1.3]">{title}</h4>
      <p className="mt-1 text-[.9375rem]">{text}</p>
      {src && <p className="mt-2.5 text-[.8125rem] text-muted-foreground">{picture.caption ?? 'Sample data shown'}</p>}
    </div>
  )
}

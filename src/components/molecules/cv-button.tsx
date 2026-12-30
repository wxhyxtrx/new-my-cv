import { useRef } from 'react'
import { Button } from '@/components/atoms/button'
import { cn } from '@/lib/utils'

const half = 'absolute inset-0 backface-hidden [clip-path:inset(50%_0_0)]'
const timing = { duration: 900, easing: 'ease-in-out' }

/** Folds in half like a sheet of paper on click, then opens again. The download itself never waits. */
export function CvButton({ href, className }: { href: string; className?: string }) {
  const face = useRef<HTMLSpanElement>(null)
  const flap = useRef<HTMLSpanElement>(null)

  const fold = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // The real face keeps its top half while the flap plays the bottom half.
    const topHalf = { clipPath: 'inset(0 0 50%)' }
    face.current!.animate([topHalf, topHalf], timing)
    flap.current!.animate(
      [
        { visibility: 'visible', transform: 'rotateX(0)' },
        { visibility: 'visible', transform: 'rotateX(180deg)', offset: 0.45 },
        { visibility: 'visible', transform: 'rotateX(180deg)', offset: 0.55 },
        { visibility: 'visible', transform: 'rotateX(0)' },
      ],
      timing,
    )
  }

  return (
    <a href={href} download onClick={fold} className={cn('relative inline-flex rounded-xl no-underline perspective-[500px]', className)}>
      <Button asChild>
        <span ref={face}>Download CV</span>
      </Button>
      <span ref={flap} aria-hidden className="invisible absolute inset-0 transform-3d">
        <Button asChild className={half}>
          <span>Download CV</span>
        </Button>
        <span className={cn(half, 'rotate-x-180 rounded-xl bg-[color-mix(in_srgb,var(--primary),black_28%)] [clip-path:inset(0_0_50%)]')} />
      </span>
    </a>
  )
}

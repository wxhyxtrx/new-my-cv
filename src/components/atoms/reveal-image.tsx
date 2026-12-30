import { useEffect, useRef, type ComponentProps } from 'react'

/** Fades in each time it scrolls into view. Without JavaScript or motion the picture is simply there. */
export function RevealImage(props: ComponentProps<'img'>) {
  const image = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const reveal = image.current!.animate(
      [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
      { duration: 600, easing: 'ease-out' },
    )
    reveal.pause()
    let shown = false
    const observer = new IntersectionObserver(
      (entries) => {
        const { isIntersecting, intersectionRatio } = entries.at(-1)!
        if (!shown && intersectionRatio >= 0.15) {
          shown = true
          reveal.play()
        } else if (shown && !isIntersecting) {
          // Fully off screen: rewind, ready for the next time.
          shown = false
          reveal.pause()
          reveal.currentTime = 0
        }
      },
      { threshold: [0, 0.15] },
    )
    observer.observe(image.current!)
    return () => {
      observer.disconnect()
      reveal.cancel()
    }
  }, [])

  return <img ref={image} loading="lazy" {...props} />
}

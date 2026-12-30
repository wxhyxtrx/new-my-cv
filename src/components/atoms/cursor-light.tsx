import { useEffect, useRef } from 'react'

// Bell curve: strength in % at even steps from the centre out. A straight fade shows a visible circle.
const fade = [9, 8.5, 7.1, 5.3, 3.5, 2.1, 1, 0.4, 0]
  .map((strength) => `color-mix(in srgb, var(--primary) ${strength}%, transparent)`)
  .join(', ')

/** Soft lime light that follows the mouse. Decoration only: real mouse, motion allowed. Sits behind the cards, so it never covers text. */
export function CursorLight() {
  const light = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const { style } = light.current!
    const follow = (event: PointerEvent) => {
      style.translate = `calc(${event.clientX}px - 50%) calc(${event.clientY}px - 50%)`
      style.opacity = '1'
    }
    const hide = () => {
      style.opacity = '0'
    }
    const root = document.documentElement
    window.addEventListener('pointermove', follow, { passive: true })
    root.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', follow)
      root.removeEventListener('pointerleave', hide)
    }
  }, [])

  return (
    <div
      ref={light}
      aria-hidden
      data-cursor-light
      style={{ background: `radial-gradient(closest-side, ${fade})` }}
      className="pointer-events-none fixed top-0 left-0 -z-10 hidden size-350 opacity-0 transition-opacity duration-300 motion-safe:pointer-fine:block"
    />
  )
}

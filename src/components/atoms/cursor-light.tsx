import { useEffect, useRef } from 'react'

/** Soft lime light that follows the mouse. Decoration only: dark theme, real mouse, motion allowed. Screen blending keeps white pictures white. */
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
      className="pointer-events-none fixed top-0 left-0 z-30 hidden size-175 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--primary)_9%,transparent),transparent)] opacity-0 mix-blend-screen transition-opacity duration-300 motion-safe:pointer-fine:dark:block"
    />
  )
}

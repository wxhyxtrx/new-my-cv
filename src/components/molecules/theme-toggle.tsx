import { useState } from 'react'
import { Button } from '@/components/atoms/button'
import { MoonIcon, SunIcon } from '@/components/atoms/icons'

const root = document.documentElement

export function ThemeToggle() {
  const [dark, setDark] = useState(() => root.classList.contains('dark'))

  const toggle = () => {
    root.classList.toggle('dark', !dark)
    try {
      localStorage.theme = dark ? 'light' : 'dark'
    } catch {
      // Storage is blocked: the theme still changes for this visit.
    }
    setDark(!dark)
  }

  return (
    <Button
      variant="icon"
      type="button"
      className="ml-auto size-11 self-center border-0"
      aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
      onClick={toggle}
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </Button>
  )
}

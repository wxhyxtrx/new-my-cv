import { CursorLight } from '@/components/atoms/cursor-light'
import type { ReactNode } from 'react'

export function PortfolioLayout({ header, children }: { header: ReactNode; children: ReactNode }) {
  return (
    <div className="px-1.5 pb-1.5 lg:px-3.5 lg:pb-3.5">
      <a href="#main" className="absolute -left-[999px] z-30 bg-background p-3 focus:left-4 focus:top-4">
        Skip to content
      </a>
      {header}
      <main id="main" className="isolate scroll-mt-15 [clip-path:border-box] rounded-[22px] bg-panel p-3.5 md:p-6.5 lg:rounded-[28px]">
        <CursorLight />
        {children}
      </main>
    </div>
  )
}

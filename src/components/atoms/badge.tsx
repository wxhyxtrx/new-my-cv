import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva('inline-flex shrink-0 rounded-lg whitespace-nowrap', {
  variants: {
    variant: {
      now: 'bg-now px-2.25 py-1.5 text-[.8125rem] leading-none font-semibold text-primary-foreground',
      past: 'bg-past px-2.25 py-1.5 text-[.8125rem] leading-none font-semibold text-primary-foreground',
      tag: 'bg-secondary px-2.5 py-1.75 text-[.875rem] leading-[1.2]',
    },
  },
  defaultVariants: { variant: 'tag' },
})

export function Badge({ className, variant, ...props }: ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

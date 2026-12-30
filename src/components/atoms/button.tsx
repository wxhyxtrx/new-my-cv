import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl whitespace-nowrap text-foreground no-underline transition-colors duration-150',
  {
    variants: {
      variant: {
        cta: 'min-h-12 bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary-hover active:bg-primary-active',
        icon: 'size-12 border hover:bg-secondary active:bg-border',
        outline: 'min-h-12 justify-start gap-2.5 border px-4 hover:bg-secondary active:bg-border',
      },
    },
    defaultVariants: { variant: 'cta' },
  },
)

export function Button({
  className,
  variant,
  asChild = false,
  ...props
}: ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button'
  return <Comp className={cn(buttonVariants({ variant }), className)} {...props} />
}

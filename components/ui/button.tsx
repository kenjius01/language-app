import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import * as React from 'react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  "group/button inline-flex shrink-0 touch-manipulation select-none items-center justify-center whitespace-nowrap rounded-xl border border-transparent bg-clip-padding text-sm font-bold uppercase tracking-wide outline-none transition-[background-color,border-color,color,box-shadow,transform] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/35 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'border-border bg-card text-foreground shadow-sm hover:bg-muted active:shadow-none',
        outline: 'border-border bg-transparent text-foreground hover:bg-muted',
        primary:
          'border-primary bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 active:shadow-none',
        primaryOutline: 'border-primary/30 bg-primary/8 text-primary hover:bg-primary/14',
        secondary:
          'border-secondary bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/90 active:shadow-none',
        secondaryOutline: 'border-secondary/30 bg-secondary/8 text-secondary hover:bg-secondary/14',
        danger:
          'border-danger bg-danger text-white shadow-sm hover:bg-danger/90 active:shadow-none',
        dangerOutline: 'border-danger/30 bg-danger/8 text-danger hover:bg-danger/14',
        super:
          'bg-indigo-500 text-primary-foreground border-indigo-600 border-2 border-b-4 active:border-b-0 data-[pressed=true]:border-b-2 hover:bg-indigo-500/90',
        superOutline: 'border-indigo-500/30 bg-indigo-500/8 text-indigo-500 hover:bg-indigo-500/14',
        link: 'text-primary underline-offset-4 hover:underline cursor-pointer',
        ghost:
          'border-transparent bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground',
        sidebar:
          'border-transparent bg-transparent text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
        sidebarOutline:
          'border-sidebar-primary/25 bg-sidebar-primary/12 text-sidebar-primary hover:bg-sidebar-primary/18',
        locked: 'cursor-not-allowed border-border bg-muted text-muted-foreground',
      },
      size: {
        default:
          'h-11 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: 'h-9 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5',
        lg: 'h-12 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        icon: 'size-10',
        'icon-xs':
          "size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
        'icon-sm':
          'size-8 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-md',
        'icon-lg': 'size-10',
        rounded: 'rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };

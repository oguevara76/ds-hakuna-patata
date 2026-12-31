import type { ComponentProps, ReactNode } from 'react'

const variants = {
  outline: 'border border-stone-200',
  elevated: 'shadow-md',
}

const paddings = {
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
}

type CardProps = Omit<ComponentProps<'div'>, 'title'> & {
  variant?: keyof typeof variants
  padding?: keyof typeof paddings
  title?: ReactNode
  footer?: ReactNode
}

export function Card({
  variant = 'outline',
  padding = 'md',
  title,
  footer,
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-xl bg-white text-stone-900 ${variants[variant]} ${paddings[padding]} ${className}`}
      {...props}
    >
      {title && <h3 className="mb-2 text-lg font-semibold">{title}</h3>}
      {children}
      {footer && <div className="mt-4">{footer}</div>}
    </div>
  )
}

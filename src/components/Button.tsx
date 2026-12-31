import type { Icon } from '@tabler/icons-react'
import type { ComponentProps } from 'react'

const variants = {
  solid: 'bg-blue-700 text-white hover:bg-blue-800',
  outline: 'border border-blue-700 text-blue-700 hover:bg-blue-50',
  ghost: 'text-blue-700 hover:bg-blue-50',
}

const sizes = {
  sm: { button: 'h-8 px-3 text-sm gap-1.5', icon: 16 },
  md: { button: 'h-10 px-4 text-sm gap-2', icon: 18 },
  lg: { button: 'h-12 px-6 text-base gap-2', icon: 20 },
}

type ButtonProps = ComponentProps<'button'> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  iconLeft?: Icon
  iconRight?: Icon
}

export function Button({
  variant = 'solid',
  size = 'md',
  iconLeft: IconLeft,
  iconRight: IconRight,
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const { button, icon } = sizes[size]

  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center rounded-full font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${button} ${className}`}
      {...props}
    >
      {IconLeft && <IconLeft size={icon} aria-hidden />}
      {children}
      {IconRight && <IconRight size={icon} aria-hidden />}
    </button>
  )
}

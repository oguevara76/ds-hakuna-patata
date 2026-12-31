import type { Icon } from '@tabler/icons-react'
import type { ComponentProps } from 'react'

const colors = {
  gray: 'bg-stone-100 text-stone-700',
  green: 'bg-green-100 text-green-800',
  amber: 'bg-amber-100 text-amber-900',
  red: 'bg-red-100 text-red-800',
}

const sizes = {
  sm: { badge: 'px-2 py-0.5 text-xs', icon: 12 },
  md: { badge: 'px-2.5 py-1 text-sm', icon: 14 },
}

type BadgeProps = ComponentProps<'span'> & {
  color?: keyof typeof colors
  size?: keyof typeof sizes
  icon?: Icon
}

export function Badge({
  color = 'gray',
  size = 'md',
  icon: BadgeIcon,
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${colors[color]} ${sizes[size].badge} ${className}`}
      {...props}
    >
      {BadgeIcon && <BadgeIcon size={sizes[size].icon} aria-hidden />}
      {children}
    </span>
  )
}

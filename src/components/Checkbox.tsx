import { IconCheck } from '@tabler/icons-react'
import { useId, type ComponentProps, type ReactNode } from 'react'

type CheckboxProps = Omit<ComponentProps<'input'>, 'type' | 'size'> & {
  label: ReactNode
  description?: ReactNode
}

export function Checkbox({
  label,
  description,
  id,
  className = '',
  ...props
}: CheckboxProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const descriptionId = `${inputId}-description`

  return (
    <div
      className={`flex items-start gap-3 has-disabled:opacity-50 ${className}`}
    >
      <span className="relative mt-0.5 flex size-5 shrink-0">
        <input
          id={inputId}
          type="checkbox"
          aria-describedby={description ? descriptionId : undefined}
          className="peer size-5 cursor-pointer appearance-none rounded-sm border-2 border-stone-500 checked:border-orange-700 checked:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 disabled:cursor-default"
          {...props}
        />
        <IconCheck
          size={16}
          stroke={3}
          aria-hidden
          className="pointer-events-none absolute top-0.5 left-0.5 hidden text-white peer-checked:block"
        />
      </span>
      <div>
        <label htmlFor={inputId}>{label}</label>
        {description && (
          <p id={descriptionId} className="text-sm text-stone-600">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}

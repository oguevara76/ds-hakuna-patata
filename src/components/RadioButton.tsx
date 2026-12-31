import { useId, type ComponentProps, type ReactNode } from 'react'

type RadioButtonProps = Omit<ComponentProps<'input'>, 'type' | 'size'> & {
  label: ReactNode
  description?: ReactNode
}

export function RadioButton({
  label,
  description,
  id,
  className = '',
  ...props
}: RadioButtonProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const descriptionId = `${inputId}-description`

  return (
    <div
      className={`flex items-start gap-3 has-disabled:opacity-50 ${className}`}
    >
      <input
        id={inputId}
        type="radio"
        aria-describedby={description ? descriptionId : undefined}
        className="mt-0.5 size-5 shrink-0 cursor-pointer appearance-none rounded-full border-2 border-stone-500 checked:border-6 checked:border-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 disabled:cursor-default"
        {...props}
      />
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

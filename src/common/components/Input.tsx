import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, id, className = '', ...rest },
  ref,
) {
  const inputId = id ?? rest.name
  const hasError = Boolean(error)

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <input
        id={inputId}
        ref={ref}
        aria-invalid={hasError || undefined}
        className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition ${
          hasError
            ? 'border-red-400 focus:ring-red-500'
            : 'border-slate-300 focus:ring-blue-500'
        } ${className}`}
        {...rest}
      />
      {hasError && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
})

export default Input

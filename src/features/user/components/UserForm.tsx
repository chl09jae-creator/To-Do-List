import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Input } from '../../../common/components'
import { ROLE_OPTIONS, STATUS_OPTIONS } from '../constants'
import { userFormSchema } from '../schema'
import type { UserFormValues } from '../schema'

type UserFormProps = {
  defaultValues?: UserFormValues
  submitLabel?: string
  onSubmit: (values: UserFormValues) => void
  onCancel?: () => void
}

const EMPTY_DEFAULTS: UserFormValues = {
  name: '',
  email: '',
  role: 'user',
  status: 'active',
}

export default function UserForm({
  defaultValues,
  submitLabel = '저장',
  onSubmit,
  onCancel,
}: UserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UserFormValues>({
    defaultValues: defaultValues ?? EMPTY_DEFAULTS,
    resolver: zodResolver(userFormSchema),
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="이름"
        placeholder="홍길동"
        {...register('name')}
        error={errors.name?.message}
      />
      <Input
        label="이메일"
        type="email"
        placeholder="user@example.com"
        {...register('email')}
        error={errors.email?.message}
      />
      <div className="flex flex-col gap-1">
        <label htmlFor="role" className="text-sm font-medium text-slate-700">
          권한
        </label>
        <select
          id="role"
          {...register('role')}
          className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {ROLE_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="status" className="text-sm font-medium text-slate-700">
          상태
        </label>
        <select
          id="status"
          {...register('status')}
          className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {STATUS_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex justify-end gap-2 mt-2">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            취소
          </Button>
        )}
        <Button type="submit" disabled={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
import { z } from 'zod'

export const userFormSchema = z.object({
  name: z
    .string()
    .min(1, '이름을 입력하세요')
    .max(50, '이름은 50자 이하여야 합니다'),
  email: z.string().min(1, '이메일을 입력하세요').email('올바른 이메일 형식이 아닙니다'),
  role: z.enum(['admin', 'user']),
  status: z.enum(['active', 'inactive']),
})

export type UserFormValues = z.infer<typeof userFormSchema>

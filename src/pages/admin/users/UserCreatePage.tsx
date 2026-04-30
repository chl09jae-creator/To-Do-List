import { useNavigate } from 'react-router-dom'
import { UserForm, useUsers } from '../../../features/user'
import type { UserFormValues } from '../../../features/user'

export default function UserCreatePage() {
  const navigate = useNavigate()
  const { createUser } = useUsers()

  const handleSubmit = (values: UserFormValues) => {
    const user = createUser(values)
    navigate(`/admin/users/${user.id}`)
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-800 mb-6">사용자 등록</h2>
      <div className="bg-white rounded-xl shadow-sm p-6 max-w-lg">
        <UserForm
          submitLabel="등록"
          onSubmit={handleSubmit}
          onCancel={() => navigate('/admin/users')}
        />
      </div>
    </div>
  )
}

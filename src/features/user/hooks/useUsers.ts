import { useLocalStorage } from '../../../common/hooks/useLocalStorage'
import { STORAGE_KEY } from '../constants'
import type { UserFormValues } from '../schema'
import type { User } from '../types'

export function useUsers() {
  const [users, setUsers] = useLocalStorage<User[]>(STORAGE_KEY, [])

  const createUser = (values: UserFormValues): User => {
    const user: User = {
      ...values,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setUsers(prev => [user, ...prev])
    return user
  }

  const updateUser = (id: string, values: UserFormValues) =>
    setUsers(prev => prev.map(u => (u.id === id ? { ...u, ...values } : u)))

  const deleteUser = (id: string) =>
    setUsers(prev => prev.filter(u => u.id !== id))

  const getUser = (id: string): User | undefined =>
    users.find(u => u.id === id)

  return { users, createUser, updateUser, deleteUser, getUser }
}

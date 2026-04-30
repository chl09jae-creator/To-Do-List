import { useLocalStorage } from '../../../common/hooks/useLocalStorage'
import { STORAGE_KEY } from '../constants'
import type { Todo } from '../types'

export function useTodos() {
  const [todos, setTodos] = useLocalStorage<Todo[]>(STORAGE_KEY, [])

  const addTodo = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos(prev => [...prev, { id: Date.now(), text: trimmed, done: false }])
  }

  const toggleTodo = (id: number) =>
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))

  const deleteTodo = (id: number) =>
    setTodos(prev => prev.filter(t => t.id !== id))

  const clearCompleted = () =>
    setTodos(prev => prev.filter(t => !t.done))

  return { todos, addTodo, toggleTodo, deleteTodo, clearCompleted }
}

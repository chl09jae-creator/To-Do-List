import { useMemo, useState } from 'react'
import {
  TodoFilter,
  TodoInput,
  TodoList,
  useTodos,
} from '../features/todo'
import type { FilterKey } from '../features/todo'

export default function TodoPage() {
  const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted } = useTodos()
  const [filter, setFilter] = useState<FilterKey>('all')

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter(t => !t.done)
    if (filter === 'done') return todos.filter(t => t.done)
    return todos
  }, [todos, filter])

  const remaining = todos.filter(t => !t.done).length

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-sm p-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">할 일 목록</h1>
      <TodoInput onAdd={addTodo} />
      <TodoList todos={filtered} onToggle={toggleTodo} onDelete={deleteTodo} />
      <TodoFilter
        current={filter}
        onChange={setFilter}
        remaining={remaining}
        onClearCompleted={clearCompleted}
      />
    </div>
  )
}

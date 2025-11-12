import React from 'react'
import TodoItem from './TodoItem'

export default function TodoList({ todos, filter }) {
  const filtered = todos.filter((t) => {
    if (filter === 'all') return true
    if (filter === 'done') return t.done
    if (filter === 'todo') return !t.done
    return true
  })

  if (filtered.length === 0) {
    return <p className="muted">Aucune tâche à afficher.</p>
  }

  return (
    <ul className="todo-list">
      {filtered.map((t) => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </ul>
  )
}

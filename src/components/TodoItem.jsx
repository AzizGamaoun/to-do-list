import React, { useState } from 'react'
import { useTodos } from '../context/useTodos'

export default function TodoItem({ todo }) {
  const { dispatch } = useTodos()
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(todo.text)

  function toggle() {
    dispatch({ type: 'toggle', payload: todo.id })
  }

  function remove() {
    if (confirm('Supprimer cette tâche ?')) {
      dispatch({ type: 'delete', payload: todo.id })
    }
  }

  function save() {
    const trimmed = value.trim()
    if (!trimmed) return
    dispatch({ type: 'update', payload: { id: todo.id, updates: { text: trimmed } } })
    setEditing(false)
  }

  return (
    <li className={`todo-item ${todo.done ? 'done' : ''}`}>
      <input type="checkbox" checked={todo.done} onChange={toggle} aria-label={`Marquer ${todo.text}`} />

      {!editing ? (
        <span className="todo-text" onDoubleClick={() => setEditing(true)}>{todo.text}</span>
      ) : (
        <input
          className="todo-edit"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && save()}
        />
      )}

      <div className="todo-actions">
        {!editing ? (
          <button onClick={() => setEditing(true)} className="btn">✏️</button>
        ) : (
          <button onClick={save} className="btn btn-primary">Save</button>
        )}
        <button onClick={remove} className="btn btn-danger">❌</button>
      </div>
    </li>
  )
}

import React, { useState } from 'react'
import { useTodos } from '../context/useTodos'

export default function TodoForm() {
  const { dispatch } = useTodos()
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    const todo = {
      id: Date.now().toString(),
      text: trimmed,
      done: false,
      createdAt: Date.now(),
    }
    dispatch({ type: 'add', payload: todo })
    setText('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} aria-label="Ajouter tâche">
      <input
        className="todo-input"
        placeholder="Ajouter une nouvelle tâche..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="btn-primary">Ajouter</button>
    </form>
  )
}

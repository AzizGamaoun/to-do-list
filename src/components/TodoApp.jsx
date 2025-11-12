import React from 'react'
import { useTodos } from '../context/useTodos'
import TodoForm from './TodoForm'
import TodoList from './TodoList'
import Filter from './Filter'

export default function TodoApp() {
  const { state } = useTodos()

  return (
    <main className="todo-app">
      <header>
        <h1>Ma To‑Do List</h1>
        <p className="muted">Appris avec React — useReducer, useContext, useEffect, localStorage</p>
      </header>

      <section className="todo-panel">
        <TodoForm />
        <Filter />
        <TodoList todos={state.todos} filter={state.filter} />
      </section>

      <footer className="muted small">{state.todos.length} tâche(s)</footer>
    </main>
  )
}

import { useEffect, useReducer } from 'react'
import { STORAGE_KEY, initialState, init, todoReducer } from './todoState'
import { TodoContext } from './context'

export function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(todoReducer, initialState, init)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.todos))
    } catch (e) {
      console.error('Failed to save todos to localStorage', e)
    }
  }, [state.todos])

  const value = { state, dispatch }
  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>
}

// Note: the `useTodos` hook is exported from a separate file (`useTodos.js`) to
// keep this module focused on the provider component (helps with fast-refresh).

export const STORAGE_KEY = 'todos_v1'

export const initialState = {
  todos: [],
  filter: 'all', // all | done | todo
}

export function init() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialState
    return { todos: JSON.parse(raw), filter: 'all' }
  } catch (e) {
    console.error('Failed to read todos from localStorage', e)
    return initialState
  }
}

export function todoReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const todo = action.payload
      return { ...state, todos: [todo, ...state.todos] }
    }
    case 'update': {
      const { id, updates } = action.payload
      return {
        ...state,
        todos: state.todos.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      }
    }
    case 'delete': {
      const id = action.payload
      return { ...state, todos: state.todos.filter((t) => t.id !== id) }
    }
    case 'toggle': {
      const id = action.payload
      return {
        ...state,
        todos: state.todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
      }
    }
    case 'setFilter': {
      return { ...state, filter: action.payload }
    }
    case 'replaceAll': {
      return { ...state, todos: action.payload }
    }
    default:
      return state
  }
}

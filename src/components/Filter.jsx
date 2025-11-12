import React from 'react'
import { useTodos } from '../context/useTodos'

export default function Filter() {
  const { state, dispatch } = useTodos()
  const current = state.filter

  function setFilter(f) {
    dispatch({ type: 'setFilter', payload: f })
  }

  return (
    <div className="filter">
      <button className={current === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
      <button className={current === 'todo' ? 'active' : ''} onClick={() => setFilter('todo')}>Todo</button>
      <button className={current === 'done' ? 'active' : ''} onClick={() => setFilter('done')}>Done</button>
    </div>
  )
}

import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from '../features/tasks/tasksSlice'

const loadState = () => {
  try {
    const serialized = localStorage.getItem('tasksState')
    return serialized ? JSON.parse(serialized) : undefined
  } catch {
    return undefined
  }
}

const saveState = (state) => {
  try {
    const serialized = JSON.stringify(state)
    localStorage.setItem('tasksState', serialized)
  } catch {}
}

export const store = configureStore({
  reducer: { tasks: tasksReducer },
  preloadedState: loadState(),
})

store.subscribe(() => {
  saveState(store.getState())
})

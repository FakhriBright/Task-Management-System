import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  tasks: [],
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload)
    },
    editTask: (state, action) => {
      const { id, updates } = action.payload
      const task = state.tasks.find(t => t.id === id)
      if (task) Object.assign(task, updates)
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload)
    },
    setTasks: (state, action) => {
      state.tasks = action.payload
    }
  },
})

export const { addTask, editTask, deleteTask, setTasks } = tasksSlice.actions
export default tasksSlice.reducer

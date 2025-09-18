import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from '../features/tasks/tasksSlice'

function TaskForm() {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('Low')
  const [status, setStatus] = useState('To-Do')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    dispatch(addTask({
      id: Date.now(),
      title,
      status,
      priority,
    }))
    setTitle('')
    setPriority('Low')
    setStatus('To-Do')
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-gray-100 rounded-lg shadow space-y-3">
      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Task title"
        className="border p-2 rounded w-full"
        required
      />

      <div className="flex gap-4">
        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
          className="border p-2 rounded flex-1"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
          className="border p-2 rounded flex-1"
        >
          <option>To-Do</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>
      </div>

      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
        Add Task
      </button>
    </form>
  )
}

export default TaskForm

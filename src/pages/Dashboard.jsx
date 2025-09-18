import { useState } from 'react'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import { DragDropContext } from 'react-beautiful-dnd'
import { useDispatch, useSelector } from 'react-redux'
import { editTask } from '../features/tasks/tasksSlice'

function Dashboard() {
  const [taskToEdit, setTaskToEdit] = useState(null)
  const tasks = useSelector(state => state.tasks.tasks)
  const dispatch = useDispatch()

  const handleEdit = (task) => setTaskToEdit(task)
  const clearEdit = () => setTaskToEdit(null)

  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result
    if (!destination) return
    if (destination.droppableId === source.droppableId) return

    const task = tasks.find(t => t.id.toString() === draggableId)
    if (task) {
      dispatch(editTask({
        id: task.id,
        updates: { ...task, status: destination.droppableId }
      }))
    }
  }

  return (
  <div className="min-h-screen bg-gradient-to-br from-fakhri-primary via-purple-200 to-fakhri-accent py-10 px-4">
  <div className="max-w-7xl mx-auto space-y-8">
    {/* Header */}
    <div className="text-center">
      <h1 className="text-4xl font-extrabold text-black drop-shadow-lg">
        ⚡ Fakhri’s Task Board
      </h1>
      <p className="text-lg text-black/80 italic">
        Organize • Focus • Grow
      </p>
    </div>

    {/* Form */}
    <TaskForm taskToEdit={taskToEdit} clearEdit={clearEdit} />

    {/* Board */}
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <TaskList status="To-Do" onEdit={handleEdit} />
        <TaskList status="In Progress" onEdit={handleEdit} />
        <TaskList status="Done" onEdit={handleEdit} />
      </div>
    </DragDropContext>
  </div>
</div>

  )
}

export default Dashboard

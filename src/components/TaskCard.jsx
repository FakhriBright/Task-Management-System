import { useDispatch } from 'react-redux'
import { deleteTask, editTask } from '../features/tasks/tasksSlice'
import { Draggable } from 'react-beautiful-dnd'

// Warna berdasarkan priority
const priorityColor = {
  High: 'border-red-500 bg-red-50',
  Medium: 'border-yellow-500 bg-yellow-50',
  Low: 'border-green-500 bg-green-50',
}

function TaskCard({ task, index, onEdit }) {
  const dispatch = useDispatch()

  const moveStatus = (newStatus) => {
    dispatch(editTask({ id: task.id, updates: { ...task, status: newStatus } }))
  }

  return (
    <Draggable draggableId={task.id.toString()} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`p-4 rounded-lg shadow-md mb-3 border-l-4 ${priorityColor[task.priority]} transition hover:shadow-lg`}
        >
          <h3 className="font-semibold text-gray-800">{task.title}</h3>
          <p className="text-xs text-gray-600">Priority: {task.priority}</p>
          <p className="text-xs text-gray-400">Status: {task.status}</p>

          <div className="flex flex-wrap gap-2 mt-3">
            {/* Tombol pindah status */}
            {task.status !== 'To-Do' && (
              <button
                onClick={() => moveStatus('To-Do')}
                className="px-2 py-1 bg-gray-200 hover:bg-gray-300 text-xs rounded"
              >
                To-Do
              </button>
            )}
            {task.status !== 'In Progress' && (
              <button
                onClick={() => moveStatus('In Progress')}
                className="px-2 py-1 bg-yellow-200 hover:bg-yellow-300 text-xs rounded"
              >
                In Progress
              </button>
            )}
            {task.status !== 'Done' && (
              <button
                onClick={() => moveStatus('Done')}
                className="px-2 py-1 bg-green-200 hover:bg-green-300 text-xs rounded"
              >
                Done
              </button>
            )}

            {/* Edit & Delete */}
            <button
              onClick={() => onEdit(task)}
              className="px-2 py-1 bg-blue-200 hover:bg-blue-300 text-xs rounded"
            >
              Edit
            </button>
            <button
              onClick={() => dispatch(deleteTask(task.id))}
              className="px-2 py-1 bg-red-500 hover:bg-red-600 text-white text-xs rounded ml-auto"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </Draggable>
  )
}

export default TaskCard

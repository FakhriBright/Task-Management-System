import { useSelector } from 'react-redux'
import TaskCard from './TaskCard'
import { Droppable } from 'react-beautiful-dnd'

function TaskList({ status, onEdit }) {
  const tasks = useSelector(state => state.tasks.tasks.filter(t => t.status === status))

  return (
    <Droppable droppableId={status}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          className="p-4 bg-white/70 backdrop-blur rounded-lg shadow-lg min-h-[300px] flex flex-col"
        >
          <h2 className="text-lg font-bold mb-3 text-gray-700">{status}</h2>
          <div className="flex-1">
            {tasks.length ? (
              tasks.map((task, index) => (
                <TaskCard key={task.id} task={task} index={index} onEdit={onEdit} />
              ))
            ) : (
              <p className="text-sm text-gray-400 italic">No tasks</p>
            )}
            {provided.placeholder}
          </div>
        </div>
      )}
    </Droppable>
  )
}

export default TaskList

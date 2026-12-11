import TaskItems from './TaskItems'

const TaskList = ({tasks}) => {
  return (
    <ul>
        {
            tasks.map((task) => (
                <TaskItems key={task.id} task={task} />
            ))
        }
    </ul>
  )
}

export default TaskList
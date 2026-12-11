const TaskItems = ({task}) => {
  const dueDate = task.due ?? task.dueDate

  return (
    <li>
        <input type="checkbox" checked={task.completed} readOnly />
        <span>{task.title}</span>
        {dueDate && <span>{dueDate}</span>}
        <button>Delete</button>
    </li>
  )
}

export default TaskItems
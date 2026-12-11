import React from 'react'
import TaskList from '../components/TaskList'

const Dashboard = () => {

  const tasks = [
    {
      id:1,
      title:'Buy Groceries',
      due:'2026-12-10',
      completed:false
    },
    {
      id: 2,
      title: 'Finish project report',
      dueDate: '2026-12-12',
      completed: false,
    },
    {
      id: 3,
      title: 'Call the dentist',
      dueDate: null,
      completed: true,
    },
    {
      id: 4,
      title: 'Read a chapter of a book',
      dueDate: '2026-12-09',
      completed: true,
    },
  ];


  return (
    <div>Dashboard Page
      <TaskList tasks = {tasks}/>
    </div>
  )
}

export default Dashboard
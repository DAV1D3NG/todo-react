import { useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

const KEY = "key"

function loadState() {
  const text = localStorage.getItem(KEY)

  if (text === null) return []
  return JSON.parse(text)
}

function saveState(tasks) {localStorage.setItem(KEY, JSON.stringify(tasks))}

export default function App() {
  const [tasks, setTasks] = useState(loadState)

  function update(nuoviTasks) {
    setTasks(nuoviTasks)
    saveState(nuoviTasks)
  }

  function addTask(title) {update([...tasks, {id: Date.now(), title: title, completed: false}])}
  function toggleTask(id) {update(tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t))}
  function deleteTask(id) {update(tasks.filter(t => t.id !== id))}

  const completati = tasks.filter(t => t.completed).length

  return (
    <main>
      <h1>I miei task</h1>
      <TodoInput onAdd = {addTask}/>
      <TodoList tasks = {tasks} onToggle = {toggleTask} onDelete = {deleteTask}/>
      <p id="info">Totali: {tasks.length} · Completati: {completati}</p>
    </main>
  )
}

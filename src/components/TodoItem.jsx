export default function TodoItem({task, onToggle, onDelete}) {
    return (
        <li className = {task.completed ? "fatto" : ""}>
            <span className = "titolo" onClick = {() => onToggle(task.id)}>{task.title}</span>
            <button className = "elimina" onClick = {() => onDelete(task.id)}>X</button>
        </li>
    )
}

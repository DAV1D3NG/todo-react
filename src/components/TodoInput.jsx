import { useState } from 'react'

export default function TodoInput({onAdd}) {
    const [text, setText] = useState("")

    function handleSubmit(evento) {
    evento.preventDefault()

    if (text.trim() === "") return
    onAdd(text.trim())
    setText("")
    }

    return (
    <form onSubmit={handleSubmit}>
        <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Scrivi qui un task..."
        />
        <button type="submit">Aggiungi</button>
    </form>
    )
}

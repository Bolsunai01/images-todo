import { useState, useEffect } from 'react'

export default function TodoForm() {
  const [input, setInput] = useState('')
  const [todo, setTodo] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem('todos')
    if (saved) {
      setTodo(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todo))
  }, [todo])

  const onSubmit = (e) => {
    e.preventDefault()

    if (input.trim() === '') return

    setTodo((prev) => [
      ...prev,
      { id: Math.random().toString(), title: input, done: false },
    ])

    setInput('')
  }

  const deleteTodo = (id) => {
    setTodo((prev) => prev.filter((item) => item.id !== id))
  }

  const toggleDone = (id) => {
    setTodo((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    )
  }

  return (
    <>
      <form onSubmit={onSubmit}>
        <input
          value={input}
          type='text'
          onChange={(e) => setInput(e.target.value)}
          placeholder='Введите задачу'
        />
        <button type='submit'>Добавить</button>
      </form>

      <ul>
        {todo.map((item) => (
          <li key={item.id}>
            <input
              type='checkbox'
              checked={item.done}
              onChange={() => toggleDone(item.id)}
            />
            <span
              style={{ textDecoration: item.done ? 'line-through' : 'none' }}
            >
              {item.title}
            </span>
            <button onClick={() => deleteTodo(item.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </>
  )
}

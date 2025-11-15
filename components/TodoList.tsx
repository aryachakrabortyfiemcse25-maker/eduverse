'use client'

import { useState, useEffect, FormEvent } from 'react'
import styles from './TodoList.module.css'

interface Todo {
  text: string
  done: boolean
  createdAt: number
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')

  const TODOS_KEY = 'edu_todos_v1'

  useEffect(() => {
    loadTodos()
  }, [])

  const loadTodos = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(TODOS_KEY) || '[]')
      setTodos(stored)
    } catch (e) {
      setTodos([])
    }
  }

  const saveTodos = (newTodos: Todo[]) => {
    localStorage.setItem(TODOS_KEY, JSON.stringify(newTodos))
    setTodos(newTodos)
  }

  const handleAdd = (e: FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return

    const newTodos = [{ text, done: false, createdAt: Date.now() }, ...todos]
    saveTodos(newTodos)
    setInput('')
  }

  const handleToggle = (idx: number) => {
    const newTodos = [...todos]
    newTodos[idx].done = !newTodos[idx].done
    saveTodos(newTodos)
  }

  const handleDelete = (idx: number) => {
    const newTodos = [...todos]
    newTodos.splice(idx, 1)
    saveTodos(newTodos)
  }

  return (
    <div className={styles.card}>
      <h3>To‑Do List</h3>
      <form onSubmit={handleAdd} className={styles.addForm}>
        <input
          type="text"
          placeholder="New task"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.btn}>Add</button>
      </form>

      <div className={styles.todoList}>
        {todos.length === 0 ? (
          <div className={styles.muted}>No tasks yet. Add one!</div>
        ) : (
          todos.map((todo, idx) => (
            <div key={idx} className={`${styles.todoItem} ${todo.done ? styles.completed : ''}`}>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => handleToggle(idx)}
              />
              <div className={styles.todoText}>{todo.text}</div>
              <button className={styles.deleteBtn} onClick={() => handleDelete(idx)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

// src/components/BookForm.tsx

import { useState } from 'react'
import { NewBook, Book } from '../type'
import { addBook } from '../api'

interface BookFormProps {
  onAdd: (book: Book) => void
}

function BookForm({ onAdd }: BookFormProps) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [status, setStatus] = useState<'Lido' | 'Não lido'>('Não lido')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const newBook: NewBook = { title, author, status }
      const created = await addBook(newBook)
      onAdd(created)
      setTitle('')
      setAuthor('')
      setStatus('Não lido')
    } catch (error) {
      console.error('Erro ao adicionar livro:', error)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Autor"
        value={author}
        onChange={e => setAuthor(e.target.value)}
        required
      />
      <select value={status} onChange={e => setStatus(e.target.value as 'Lido' | 'Não lido')}>
        <option value="Não lido">Não lido</option>
        <option value="Lido">Lido</option>
      </select>
      <button type="submit">Adicionar</button>
    </form>
  )
}

export default BookForm
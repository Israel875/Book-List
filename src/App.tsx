
import './App.css'
import { useEffect, useState } from 'react'
import { Book } from './type'
import { getBooks, removeBook, updateBookStatus } from './api'
import BookForm from './components/BookForm'
import BookList from './components/BookList'

function App() {
  const [books, setBooks] = useState<Book[]>([])

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    try {
      const data = await getBooks()
      setBooks(data)
    } catch (error) {
      console.error('Erro ao buscar livros:', error)
    }
  }

  const handleAdd = (book: Book) => {
    setBooks(prev => [...prev, book])
  }

  const handleRemove = async (id: string) => {
    try {
      await removeBook(id)
      setBooks(prev => prev.filter(b => b._id !== id))
    } catch (error) {
      console.error('Erro ao remover livro:', error)
    }
  }

  const handleUpdateStatus = async (book: Book) => {
  const newStatus = book.status === 'Lido' ? 'Não lido' : 'Lido'
  try {
    const { _id, ...bookWithoutId } = book
    await updateBookStatus(_id, { ...bookWithoutId, status: newStatus })
    setBooks(prev =>
      prev.map(b => b._id === book._id ? { ...b, status: newStatus } : b)
    )
  } catch (error) {
    console.error('Erro ao atualizar status:', error)
  }

  }

  return (
    <div className='app'>
      <h1>📚 Minha Lista de Livros</h1>
      <BookForm onAdd={handleAdd} />
      <BookList books={books} onRemove={handleRemove} onUpdateStatus={handleUpdateStatus} />
    </div>
  )
}

export default App

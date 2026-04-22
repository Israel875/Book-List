

import { Book } from '../type'
import BookItem from './BookItem'

interface BookListProps {
  books: Book[]
  onRemove: (id: string) => void
  onUpdateStatus: (book: Book) => void
}

function BookList({ books, onRemove, onUpdateStatus }: BookListProps) {
  if (books.length === 0) {
    return <p>Nenhum livro cadastrado ainda.</p>
  }

  return (
    <ul>
      {books.map(book => (
        <BookItem
          key={book._id}
          book={book}
          onRemove={onRemove}
          onUpdateStatus={onUpdateStatus}
        />
      ))}
    </ul>
  )
}

export default BookList

import { Book } from '../type'

interface BookItemProps {
  book: Book
  onRemove: (id: string) => void
  onUpdateStatus: (book: Book) => void
}

function BookItem({ book, onRemove, onUpdateStatus }: BookItemProps) {
  return (
    <div>
      <strong>{book.title}</strong> - {book.author} | Status: {book.status}
      <button onClick={() => onUpdateStatus(book)}>
        {book.status === 'Lido' ? 'Marcar como Não lido' : 'Marcar como Lido'}
      </button>
      <button onClick={() => onRemove(book._id)}>Remover</button>
    </div>
  )
}

export default BookItem
import axios from 'axios'
import { Book, NewBook } from './type'

const API_URL = 'https://crudcrud.com/api/d845fe34fd304929861700494bd43c4a/livros'

export const getBooks = async (): Promise<Book[]> => {
    const response = await axios.get<Book[]>(API_URL)
    return response.data
}

export const addBook = async (book: NewBook): Promise<Book> => {
    const response = await axios.post<Book>(API_URL, book)
    return response.data
}

export const removeBook = async(id:string): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`)
}

export const updateBookStatus = async (id: string, book: NewBook): Promise<void> => {
  const { ...bookWithoutId } = book as any
  delete bookWithoutId._id
  await axios.put(`${API_URL}/${id}`, bookWithoutId)
}
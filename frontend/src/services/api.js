import axios from 'axios'

// Create axios instance with base URL
const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Adjust this to match your backend URL
})

// Book API endpoints

// Get all books with optional search and filters
export const getAllBooks = async (search = '', genre = '', author = '') => {
  try {
    let url = '/books'
    const params = new URLSearchParams()
    
    if (search) params.append('search', search)
    if (genre) params.append('genre', genre)
    if (author) params.append('author', author)
    
    if (params.toString()) {
      url += `?${params.toString()}`
    }
    
    const response = await API.get(url)
    return response.data
  } catch (error) {
    console.error('Error fetching books:', error)
    throw error
  }
}

// Get book statistics
export const getBookStats = async () => {
  try {
    const response = await API.get('/books/stats')
    return response.data
  } catch (error) {
    console.error('Error fetching statistics:', error)
    throw error
  }
}

// Get single book by ID
export const getBookById = async (id) => {
  try {
    const response = await API.get(`/books/${id}`)
    return response.data
  } catch (error) {
    console.error('Error fetching book:', error)
    throw error
  }
}

// Create new book
export const createBook = async (bookData) => {
  try {
    const response = await API.post('/books', bookData)
    return response.data
  } catch (error) {
    console.error('Error creating book:', error)
    throw error
  }
}

// Update book
export const updateBook = async (id, bookData) => {
  try {
    const response = await API.put(`/books/${id}`, bookData)
    return response.data
  } catch (error) {
    console.error('Error updating book:', error)
    throw error
  }
}

// Delete book
export const deleteBook = async (id) => {
  try {
    const response = await API.delete(`/books/${id}`)
    return response.data
  } catch (error) {
    console.error('Error deleting book:', error)
    throw error
  }
}

export default API

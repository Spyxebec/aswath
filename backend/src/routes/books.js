import express from 'express'
import {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  getBookStats
} from '../controllers/bookController.js'

const router = express.Router()

// @route   GET /api/books/stats
// @desc    Get book statistics (must be before /:id route)
router.get('/stats', getBookStats)

// @route   GET /api/books
// @desc    Get all books
router.get('/', getAllBooks)

// @route   GET /api/books/:id
// @desc    Get single book by ID
router.get('/:id', getBookById)

// @route   POST /api/books
// @desc    Create new book
router.post('/', createBook)

// @route   PUT /api/books/:id
// @desc    Update book
router.put('/:id', updateBook)

// @route   DELETE /api/books/:id
// @desc    Delete book
router.delete('/:id', deleteBook)

export default router

import Book from '../models/Book.js'

// @desc    Get all books
// @route   GET /api/books
// @access  Public
export const getAllBooks = async (req, res) => {
  try {
    const { search, genre, author } = req.query
    let query = {}

    // Build search query
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { isbn: { $regex: search, $options: 'i' } }
      ]
    }

    // Filter by genre
    if (genre) {
      query.genre = { $regex: genre, $options: 'i' }
    }

    // Filter by author
    if (author) {
      query.author = { $regex: author, $options: 'i' }
    }

    const books = await Book.find(query).sort({ createdAt: -1 })
    res.status(200).json(books)
  } catch (error) {
    res.status(500).json({ 
      message: 'Error fetching books', 
      error: error.message 
    })
  }
}

// @desc    Get single book by ID
// @route   GET /api/books/:id
// @access  Public
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
    
    if (!book) {
      return res.status(404).json({ message: 'Book not found' })
    }
    
    res.status(200).json(book)
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Book not found' })
    }
    res.status(500).json({ 
      message: 'Error fetching book', 
      error: error.message 
    })
  }
}

// @desc    Create new book
// @route   POST /api/books
// @access  Public
export const createBook = async (req, res) => {
  try {
    const { title, author, genre, isbn, publishedYear, quantity, price } = req.body

    // Check if book with same ISBN already exists
    const existingBook = await Book.findOne({ isbn })
    if (existingBook) {
      return res.status(400).json({ 
        message: 'A book with this ISBN already exists' 
      })
    }

    const book = await Book.create({
      title,
      author,
      genre,
      isbn,
      publishedYear,
      quantity,
      price
    })

    res.status(201).json(book)
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message)
      return res.status(400).json({ 
        message: 'Validation error', 
        errors: messages 
      })
    }
    res.status(500).json({ 
      message: 'Error creating book', 
      error: error.message 
    })
  }
}

// @desc    Update book
// @route   PUT /api/books/:id
// @access  Public
export const updateBook = async (req, res) => {
  try {
    const { title, author, genre, isbn, publishedYear, quantity, price } = req.body

    const book = await Book.findById(req.params.id)
    
    if (!book) {
      return res.status(404).json({ message: 'Book not found' })
    }

    // Check if updating ISBN to one that already exists
    if (isbn && isbn !== book.isbn) {
      const existingBook = await Book.findOne({ isbn })
      if (existingBook) {
        return res.status(400).json({ 
          message: 'A book with this ISBN already exists' 
        })
      }
    }

    // Update fields
    book.title = title || book.title
    book.author = author || book.author
    book.genre = genre || book.genre
    book.isbn = isbn || book.isbn
    book.publishedYear = publishedYear || book.publishedYear
    book.quantity = quantity !== undefined ? quantity : book.quantity
    book.price = price !== undefined ? price : book.price

    const updatedBook = await book.save()
    res.status(200).json(updatedBook)
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Book not found' })
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message)
      return res.status(400).json({ 
        message: 'Validation error', 
        errors: messages 
      })
    }
    res.status(500).json({ 
      message: 'Error updating book', 
      error: error.message 
    })
  }
}

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Public
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
    
    if (!book) {
      return res.status(404).json({ message: 'Book not found' })
    }

    await book.deleteOne()
    res.status(200).json({ 
      message: 'Book deleted successfully',
      id: req.params.id 
    })
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Book not found' })
    }
    res.status(500).json({ 
      message: 'Error deleting book', 
      error: error.message 
    })
  }
}

// @desc    Get book statistics
// @route   GET /api/books/stats
// @access  Public
export const getBookStats = async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments()
    const outOfStock = await Book.countDocuments({ quantity: 0 })
    const lowStock = await Book.countDocuments({ quantity: { $gt: 0, $lte: 5 } })
    const totalValue = await Book.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: { $multiply: ['$price', '$quantity'] } }
        }
      }
    ])

    res.status(200).json({
      totalBooks,
      outOfStock,
      lowStock,
      inStock: totalBooks - outOfStock,
      totalValue: totalValue.length > 0 ? totalValue[0].total.toFixed(2) : 0
    })
  } catch (error) {
    res.status(500).json({ 
      message: 'Error fetching statistics', 
      error: error.message 
    })
  }
}

import { useState, useEffect, useMemo } from 'react'
import { 
  Container, 
  Typography, 
  Box, 
  Alert, 
  Snackbar,
  IconButton,
  CssBaseline,
  ThemeProvider,
  createTheme
} from '@mui/material'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import AddBookForm from './components/AddBookForm'
import BookList from './components/BookList'
import EditBookModal from './components/EditBookModal'
import DeleteConfirmation from './components/DeleteConfirmation'
import SearchBar from './components/SearchBar'
import BookStats from './components/BookStats'
import { getAllBooks, deleteBook, getBookStats } from './services/api'
import './App.css'

function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [editBook, setEditBook] = useState(null)
  const [deleteBookId, setDeleteBookId] = useState(null)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })
  const [searchFilters, setSearchFilters] = useState({ search: '', genre: '', author: '' })
  const [stats, setStats] = useState(null)
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode')
    return savedMode ? JSON.parse(savedMode) : false
  })

  // Create theme based on dark mode
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
          primary: {
            main: darkMode ? '#90caf9' : '#1976d2',
          },
          secondary: {
            main: '#dc004e',
          },
          background: {
            default: darkMode ? '#0a1929' : '#f5f5f5',
            paper: darkMode ? '#1a2027' : '#ffffff',
          },
          text: {
            primary: darkMode ? '#ffffff' : 'rgba(0, 0, 0, 0.87)',
            secondary: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.6)',
          },
        },
        transitions: {
          duration: {
            shortest: 150,
            shorter: 200,
            short: 250,
            standard: 400,
            complex: 500,
            enteringScreen: 300,
            leavingScreen: 250,
          },
          easing: {
            easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
            easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
            easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
            sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
          },
        },
        components: {
          MuiCssBaseline: {
            styleOverrides: {
              body: {
                transition: 'background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), color 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                backgroundImage: 'none',
              },
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                backgroundImage: 'none',
              },
            },
          },
          MuiTableCell: {
            styleOverrides: {
              root: {
                transition: 'background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), color 0.5s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                borderColor: darkMode ? 'rgba(255, 255, 255, 0.12)' : 'rgba(224, 224, 224, 1)',
              },
              head: {
                backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)',
                fontWeight: 'bold',
              },
            },
          },
          MuiTableRow: {
            styleOverrides: {
              root: {
                transition: 'background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.08) !important' : 'rgba(0, 0, 0, 0.04) !important',
                },
              },
            },
          },
          MuiButton: {
            styleOverrides: {
              root: {
                transition: 'all 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-1px)',
                },
              },
            },
          },
          MuiIconButton: {
            styleOverrides: {
              root: {
                transition: 'all 0.2s ease',
                '&:hover': {
                  transform: 'scale(1.1)',
                },
              },
            },
          },
          MuiTextField: {
            styleOverrides: {
              root: {
                '& .MuiOutlinedInput-root': {
                  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  '& fieldset': {
                    borderColor: darkMode ? 'rgba(255, 255, 255, 0.23)' : 'rgba(0, 0, 0, 0.23)',
                    transition: 'border-color 0.3s ease',
                  },
                  '&:hover': {
                    backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)',
                  },
                  '&:hover fieldset': {
                    borderColor: darkMode ? 'rgba(255, 255, 255, 0.4) !important' : 'rgba(0, 0, 0, 0.4) !important',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: darkMode ? '#90caf9 !important' : '#1976d2 !important',
                  },
                },
              },
            },
          },
          MuiChip: {
            styleOverrides: {
              root: {
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              },
            },
          },
        },
      }),
    [darkMode]
  )

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const newMode = !prev
      localStorage.setItem('darkMode', JSON.stringify(newMode))
      return newMode
    })
  }

  // Fetch all books
  const fetchBooks = async (filters = searchFilters) => {
    try {
      setLoading(true)
      const data = await getAllBooks(filters.search, filters.genre, filters.author)
      setBooks(data)
    } catch (error) {
      showSnackbar('Failed to fetch books', 'error')
    } finally {
      setLoading(false)
    }
  }

  // Fetch statistics
  const fetchStats = async () => {
    try {
      const data = await getBookStats()
      setStats(data)
    } catch (error) {
      console.error('Failed to fetch statistics', error)
    }
  }

  useEffect(() => {
    fetchBooks()
    fetchStats()
  }, [])

  // Handle search
  const handleSearch = (filters) => {
    setSearchFilters(filters)
    fetchBooks(filters)
  }

  // Show snackbar notification
  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity })
  }

  // Handle book added
  const handleBookAdded = (newBook) => {
    setBooks([newBook, ...books])
    fetchStats()
    showSnackbar('Book added successfully!', 'success')
  }

  // Handle book updated
  const handleBookUpdated = (updatedBook) => {
    setBooks(books.map(book => book._id === updatedBook._id ? updatedBook : book))
    setEditBook(null)
    fetchStats()
    showSnackbar('Book updated successfully!', 'success')
  }

  // Handle delete book
  const handleDeleteBook = async () => {
    try {
      await deleteBook(deleteBookId)
      setBooks(books.filter(book => book._id !== deleteBookId))
      setDeleteBookId(null)
      fetchStats()
      showSnackbar('Book deleted successfully!', 'success')
    } catch (error) {
      showSnackbar('Failed to delete book', 'error')
    }
  }

  // Handle edit click
  const handleEditClick = (book) => {
    setEditBook(book)
  }

  // Handle delete click
  const handleDeleteClick = (bookId) => {
    setDeleteBookId(bookId)
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ 
        minHeight: '100vh', 
        background: darkMode 
          ? 'linear-gradient(135deg, #0a1929 0%, #1a2332 50%, #0a1929 100%)'
          : 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        py: 4,
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: darkMode 
            ? 'radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(120, 119, 198, 0.1) 0%, transparent 50%)'
            : 'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.3) 0%, transparent 50%)',
          pointerEvents: 'none',
        }
      }}>
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            mb: 4,
            backgroundColor: darkMode ? 'rgba(26, 32, 39, 0.8)' : 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            borderRadius: 3,
            p: 3,
            boxShadow: darkMode 
              ? '0 8px 32px rgba(0, 0, 0, 0.4)'
              : '0 8px 32px rgba(31, 38, 135, 0.37)',
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{
                width: 50,
                height: 50,
                borderRadius: 2,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
              }}>
                📚
              </Box>
              <Box>
                <Typography 
                  variant="h3" 
                  component="h1" 
                  sx={{ 
                    fontWeight: 'bold',
                    background: darkMode
                      ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                      : 'linear-gradient(135deg, #1976d2 0%, #667eea 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Book Inventory
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Manage your collection with ease
                </Typography>
              </Box>
            </Box>
            
            <IconButton 
              onClick={toggleDarkMode} 
              sx={{
                background: darkMode 
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                color: 'white',
                width: 50,
                height: 50,
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
                transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'rotate(180deg) scale(1.1)',
                  boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)',
                },
              }}
            >
              {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Box>

          {/* Statistics */}
          <BookStats stats={stats} />

          {/* Search Bar */}
          <SearchBar onSearch={handleSearch} />

          {/* Add Book Form */}
          <Box sx={{ mb: 4 }}>
            <AddBookForm onBookAdded={handleBookAdded} />
          </Box>

          {/* Book List */}
          <BookList 
            books={books} 
            loading={loading}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />

          {/* Edit Book Modal */}
          {editBook && (
            <EditBookModal
              open={!!editBook}
              book={editBook}
              onClose={() => setEditBook(null)}
              onBookUpdated={handleBookUpdated}
            />
          )}

          {/* Delete Confirmation */}
          {deleteBookId && (
            <DeleteConfirmation
              open={!!deleteBookId}
              onClose={() => setDeleteBookId(null)}
              onConfirm={handleDeleteBook}
            />
          )}

          {/* Snackbar for notifications */}
          <Snackbar
            open={snackbar.open}
            autoHideDuration={3000}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          >
            <Alert 
              onClose={() => setSnackbar({ ...snackbar, open: false })} 
              severity={snackbar.severity}
              sx={{ width: '100%' }}
              variant="filled"
            >
              {snackbar.message}
            </Alert>
          </Snackbar>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default App

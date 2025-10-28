import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  CircularProgress,
  Box,
  Chip,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'

const BookList = ({ books, loading, onEdit, onDelete }) => {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (books.length === 0) {
    return (
      <Card 
        elevation={0}
        sx={{
          borderRadius: 3,
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.02) 100%)',
          backdropFilter: 'blur(10px)',
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <CardContent>
          <Box sx={{ 
            textAlign: 'center', 
            py: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2
          }}>
            <Box sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '40px',
              boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)',
            }}>
              📚
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
              No books in inventory
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              Add your first book above to get started!
            </Typography>
          </Box>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card 
      elevation={0}
      sx={{
        borderRadius: 3,
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.02) 100%)',
        backdropFilter: 'blur(10px)',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
            }}>
              📚
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
              Book Inventory
            </Typography>
          </Box>
          <Chip 
            label={`${books.length} ${books.length === 1 ? 'Book' : 'Books'}`}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              fontWeight: 'bold',
              px: 1,
              boxShadow: '0 2px 8px rgba(102, 126, 234, 0.4)',
            }}
          />
        </Box>
        
        <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 2, overflow: 'hidden' }}>
          <Table sx={{ minWidth: 650 }} aria-label="book inventory table">
            <TableHead>
              <TableRow sx={{ 
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%)',
              }}>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.95rem' }}>Title</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.95rem' }}>Author</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.95rem' }}>Genre</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.95rem' }}>ISBN</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.95rem' }} align="center">Year</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.95rem' }} align="center">Quantity</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.95rem' }} align="right">Price</TableCell>
                <TableCell sx={{ fontWeight: 'bold', fontSize: '0.95rem' }} align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {books.map((book) => (
                <TableRow
                  key={book._id}
                  sx={{ 
                    '&:last-child td, &:last-child th': { border: 0 },
                    '&:hover': { 
                      backgroundColor: (theme) => 
                        theme.palette.mode === 'dark' 
                          ? 'rgba(255, 255, 255, 0.05)' 
                          : 'rgba(0, 0, 0, 0.04)',
                      transition: 'background-color 0.3s ease'
                    },
                    transition: 'background-color 0.3s ease'
                  }}
                >
                  <TableCell component="th" scope="row">
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {book.title}
                    </Typography>
                  </TableCell>
                  <TableCell>{book.author}</TableCell>
                  <TableCell>
                    <Chip 
                      label={book.genre}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                      {book.isbn}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">{book.publishedYear}</TableCell>
                  <TableCell align="center">
                    <Chip 
                      label={book.quantity}
                      color={book.quantity > 10 ? 'success' : book.quantity > 0 ? 'warning' : 'error'}
                      size="small"
                      sx={{ 
                        fontWeight: 'bold',
                        minWidth: 50,
                      }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Typography variant="body1" sx={{ fontWeight: 600, color: 'success.main' }}>
                      ${book.price.toFixed(2)}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                      <IconButton
                        onClick={() => onEdit(book)}
                        size="small"
                        sx={{
                          color: 'white',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          boxShadow: '0 2px 8px rgba(102, 126, 234, 0.4)',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                            transform: 'scale(1.1)',
                            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.6)',
                          },
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <EditIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                      <IconButton
                        onClick={() => onDelete(book._id)}
                        size="small"
                        sx={{
                          color: 'white',
                          background: 'linear-gradient(135deg, #ef476f 0%, #f78c6b 100%)',
                          boxShadow: '0 2px 8px rgba(239, 71, 111, 0.4)',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #f78c6b 0%, #ef476f 100%)',
                            transform: 'scale(1.1)',
                            boxShadow: '0 4px 12px rgba(239, 71, 111, 0.6)',
                          },
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <DeleteIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  )
}

export default BookList

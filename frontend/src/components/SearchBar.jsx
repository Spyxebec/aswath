import { useState } from 'react'
import {
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  MenuItem,
  Box,
  Typography
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import ClearIcon from '@mui/icons-material/Clear'

const genres = [
  'All Genres',
  'Fiction',
  'Non-Fiction',
  'Science Fiction',
  'Fantasy',
  'Mystery',
  'Thriller',
  'Romance',
  'Biography',
  'History',
  'Self-Help',
  'Business',
  'Technology',
  'Science',
  'Children',
  'Young Adult',
  'Poetry',
  'Drama',
  'Horror',
  'Other'
]

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [genre, setGenre] = useState('All Genres')
  const [author, setAuthor] = useState('')

  const handleSearch = () => {
    onSearch({
      search: searchTerm,
      genre: genre === 'All Genres' ? '' : genre,
      author: author
    })
  }

  const handleClear = () => {
    setSearchTerm('')
    setGenre('All Genres')
    setAuthor('')
    onSearch({ search: '', genre: '', author: '' })
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <Card 
      elevation={0}
      sx={{ 
        mb: 4,
        borderRadius: 3,
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%)',
        backdropFilter: 'blur(10px)',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <SearchIcon sx={{ fontSize: 28, color: 'primary.main' }} />
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            Search & Filter
          </Typography>
        </Box>
        
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Search by Title, Author, or ISBN"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter search term..."
              size="small"
            />
          </Grid>
          
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              select
              label="Genre"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              size="small"
            >
              {genres.map((g) => (
                <MenuItem key={g} value={g}>
                  {g}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              label="Filter by Author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Author name..."
              size="small"
            />
          </Grid>
          
          <Grid item xs={12} sm={2}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                fullWidth
                variant="contained"
                onClick={handleSearch}
                startIcon={<SearchIcon />}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                    boxShadow: '0 6px 20px rgba(102, 126, 234, 0.6)',
                  }
                }}
              >
                Search
              </Button>
              <Button
                variant="outlined"
                onClick={handleClear}
                sx={{ 
                  minWidth: 'auto', 
                  px: 1,
                  borderColor: 'primary.main',
                  '&:hover': {
                    borderColor: 'primary.dark',
                    backgroundColor: 'action.hover',
                  }
                }}
              >
                <ClearIcon />
              </Button>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default SearchBar

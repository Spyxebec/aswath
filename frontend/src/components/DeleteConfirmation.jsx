import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Button,
  Box,
  Typography,
} from '@mui/material'
import WarningIcon from '@mui/icons-material/Warning'
import DeleteIcon from '@mui/icons-material/Delete'

const DeleteConfirmation = ({ open, onClose, onConfirm }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          background: 'linear-gradient(135deg, rgba(239, 71, 111, 0.05) 0%, rgba(247, 140, 107, 0.02) 100%)',
          backdropFilter: 'blur(10px)',
        }
      }}
    >
      <DialogTitle 
        id="delete-dialog-title"
        sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 1,
          pb: 1
        }}
      >
        <Box sx={{
          width: 36,
          height: 36,
          borderRadius: 1.5,
          background: 'linear-gradient(135deg, #ef476f 0%, #f78c6b 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(239, 71, 111, 0.4)',
        }}>
          <WarningIcon sx={{ color: 'white', fontSize: 20 }} />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          Confirm Delete
        </Typography>
      </DialogTitle>
      
      <DialogContent>
        <DialogContentText id="delete-dialog-description" sx={{ fontSize: '1rem' }}>
          Are you sure you want to delete this book? This action cannot be undone.
        </DialogContentText>
      </DialogContent>
      
      <DialogActions sx={{ p: 2 }}>
        <Button 
          onClick={onClose} 
          color="inherit"
          sx={{
            '&:hover': {
              background: 'rgba(0, 0, 0, 0.05)',
            }
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          startIcon={<DeleteIcon />}
          autoFocus
          sx={{
            background: 'linear-gradient(135deg, #ef476f 0%, #f78c6b 100%)',
            boxShadow: '0 4px 15px rgba(239, 71, 111, 0.4)',
            '&:hover': {
              background: 'linear-gradient(135deg, #f78c6b 0%, #ef476f 100%)',
              boxShadow: '0 6px 20px rgba(239, 71, 111, 0.6)',
            }
          }}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default DeleteConfirmation

import { Card, CardContent, Grid, Typography, Box } from '@mui/material'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import WarningIcon from '@mui/icons-material/Warning'

const StatCard = ({ title, value, icon, color, gradient }) => (
  <Card 
    elevation={0}
    sx={{ 
      height: '100%',
      background: gradient,
      borderRadius: 3,
      position: 'relative',
      overflow: 'hidden',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      '&:hover': {
        transform: 'translateY(-8px)',
        boxShadow: `0 12px 24px ${color}40`,
      },
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        right: 0,
        width: '100px',
        height: '100px',
        background: `radial-gradient(circle, ${color}20 0%, transparent 70%)`,
        borderRadius: '50%',
        transform: 'translate(30%, -30%)',
      }
    }}
  >
    <CardContent sx={{ position: 'relative', zIndex: 1 }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <Box>
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'white',
              opacity: 0.9,
              fontWeight: 500,
              mb: 1 
            }}
          >
            {title}
          </Typography>
          <Typography 
            variant="h3" 
            sx={{ 
              fontWeight: 'bold', 
              color: 'white',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            {value}
          </Typography>
        </Box>
        <Box sx={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.2)', 
          backdropFilter: 'blur(10px)',
          borderRadius: '12px', 
          p: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        }}>
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
)

const BookStats = ({ stats }) => {
  if (!stats) return null

  return (
    <Box sx={{ mb: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Books"
            value={stats.totalBooks || 0}
            icon={<MenuBookIcon sx={{ fontSize: 32, color: 'white' }} />}
            color="#667eea"
            gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="In Stock"
            value={stats.inStock || 0}
            icon={<CheckCircleIcon sx={{ fontSize: 32, color: 'white' }} />}
            color="#06d6a0"
            gradient="linear-gradient(135deg, #06d6a0 0%, #1b9aaa 100%)"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Out of Stock"
            value={stats.outOfStock || 0}
            icon={<ErrorIcon sx={{ fontSize: 32, color: 'white' }} />}
            color="#ef476f"
            gradient="linear-gradient(135deg, #ef476f 0%, #f78c6b 100%)"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Low Stock"
            value={stats.lowStock || 0}
            icon={<WarningIcon sx={{ fontSize: 32, color: 'white' }} />}
            color="#ffd166"
            gradient="linear-gradient(135deg, #ffd166 0%, #ff9f1c 100%)"
          />
        </Grid>
      </Grid>
    </Box>
  )
}

export default BookStats

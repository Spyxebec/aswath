# 📚 Book Inventory Backend - Server Architecture

## 🚀 Server Connection & Setup

### 1. **Main Server File** (`src/server.js`)

```javascript
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'
import bookRoutes from './routes/books.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'

// Load environment variables from .env file
dotenv.config()

// Initialize Express application
const app = express()

// Connect to MongoDB Atlas
connectDB()

// ============================================
// MIDDLEWARE CONFIGURATION
// ============================================

// 1. CORS - Allow frontend to communicate with backend
app.use(cors({
  origin: [
    'http://localhost:3000',    // Frontend on port 3000
    'http://localhost:3001',    // Frontend on port 3001
    process.env.FRONTEND_URL    // Production frontend URL
  ].filter(Boolean),            // Remove undefined values
  credentials: true             // Allow cookies and auth headers
}))

// 2. JSON Parser - Parse incoming JSON requests
app.use(express.json())

// 3. URL Encoded Parser - Parse form data
app.use(express.urlencoded({ extended: true }))

// ============================================
// API ROUTES
// ============================================

// Root endpoint - API information
app.get('/', (req, res) => {
  res.json({ 
    message: '📚 Book Inventory API',
    version: '1.0.0',
    endpoints: {
      books: '/api/books',
      stats: '/api/books/stats'
    }
  })
})

// Book routes - All CRUD operations
app.use('/api/books', bookRoutes)

// ============================================
// ERROR HANDLING
// ============================================

// 404 Handler - Route not found
app.use(notFound)

// Global error handler
app.use(errorHandler)

// ============================================
// START SERVER
// ============================================

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`)
  console.log(`📡 API available at http://localhost:${PORT}`)
})
```

---

## 🔗 How Frontend Connects to Backend

### Frontend API Service (`frontend/src/services/api.js`)

```javascript
import axios from 'axios'

// Create axios instance with backend URL
const API = axios.create({
  baseURL: 'http://localhost:5000/api',  // Backend server address
})

// Example: Fetch all books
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
    
    const response = await API.get(url)  // HTTP GET to http://localhost:5000/api/books
    return response.data
  } catch (error) {
    console.error('Error fetching books:', error)
    throw error
  }
}
```

---

## 📡 API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/books` | Get all books (with optional filters) |
| GET | `/books/:id` | Get a single book by ID |
| GET | `/books/stats` | Get inventory statistics |
| POST | `/books` | Create a new book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

---

## 🔧 CORS Configuration Explained

```javascript
app.use(cors({
  origin: [
    'http://localhost:3000',    // Allows requests from frontend on port 3000
    'http://localhost:3001',    // Allows requests from frontend on port 3001
    process.env.FRONTEND_URL    // Allows custom URL from .env file
  ].filter(Boolean),
  credentials: true             // Allows cookies and authorization headers
}))
```

### Why CORS is Needed:
- **Frontend**: Running on `http://localhost:3001`
- **Backend**: Running on `http://localhost:5000`
- Different ports = different origins = CORS required
- Without CORS, browser blocks requests (security feature)

---

## 📂 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   └── bookController.js  # Business logic
│   ├── models/
│   │   └── Book.js            # Mongoose schema
│   ├── routes/
│   │   └── books.js           # API routes
│   ├── middleware/
│   │   └── errorHandler.js    # Error handling
│   └── server.js              # Main server file ⭐
├── .env                       # Environment variables
└── package.json               # Dependencies
```

---

## ⚙️ Environment Configuration (`.env`)

```env
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://aswath:aswath123@aswath.n73yrfp.mongodb.net/?appName=aswath

# Server Configuration
PORT=5000
NODE_ENV=development

# Optional: Frontend URL for production
FRONTEND_URL=http://localhost:3001
```

---

## 🔄 Request Flow

```
Frontend (React)
    ↓
    | HTTP Request (GET, POST, PUT, DELETE)
    |
    ↓
CORS Middleware (Checks origin)
    ↓
    | Request Allowed ✅
    |
    ↓
Express Server (server.js)
    ↓
    | Routes to appropriate endpoint
    |
    ↓
Controller (bookController.js)
    ↓
    | Processes request
    | Interacts with Database
    |
    ↓
Model (Book.js)
    ↓
    | MongoDB Query
    |
    ↓
Response sent back to Frontend
    ↓
Frontend displays data
```

---

## 🚀 Starting the Server

### Development Mode (with auto-restart):
```bash
cd backend
npm run dev
```

### Production Mode:
```bash
cd backend
npm start
```

### Expected Output:
```
🚀 Server running in development mode on port 5000
📡 API available at http://localhost:5000
✅ MongoDB Connected: ac-6hwnil2-shard-00-00.n73yrfp.mongodb.net
📚 Database: book_inventory
```

---

## 🧪 Testing the Connection

### 1. Test Root Endpoint:
```bash
curl http://localhost:5000/
```

**Response:**
```json
{
  "message": "📚 Book Inventory API",
  "version": "1.0.0",
  "endpoints": {
    "books": "/api/books"
  }
}
```

### 2. Test Books Endpoint:
```bash
curl http://localhost:5000/api/books
```

### 3. Test in Browser:
- Open: `http://localhost:5000/`
- Open: `http://localhost:5000/api/books`

---

## 🔐 Security Features

1. **CORS**: Restricts which domains can access the API
2. **Environment Variables**: Sensitive data in `.env` (not in git)
3. **Error Handling**: Custom error responses
4. **Input Validation**: Mongoose schema validation
5. **MongoDB Injection Protection**: Mongoose sanitizes queries

---

## 📊 Middleware Order (Important!)

```javascript
// 1. CORS - First, to allow requests
app.use(cors({ ... }))

// 2. JSON Parser - Parse request body
app.use(express.json())

// 3. Routes - Define endpoints
app.use('/api/books', bookRoutes)

// 4. Error Handlers - Last, to catch all errors
app.use(notFound)
app.use(errorHandler)
```

**Order matters!** Middleware executes in sequence.

---

## 🎯 Summary

Your backend server:
- ✅ Runs on `http://localhost:5000`
- ✅ Connects to MongoDB Atlas
- ✅ Allows CORS from frontend (ports 3000 & 3001)
- ✅ Provides REST API for book operations
- ✅ Handles errors gracefully
- ✅ Uses environment variables for configuration

The frontend connects via Axios to make HTTP requests to these endpoints, and CORS middleware allows the cross-origin communication! 🚀

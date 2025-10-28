# Book Inventory Management System - Backend

A RESTful API built with Node.js, Express, and MongoDB for managing a book inventory system.

## 📋 Features

- ✅ Complete CRUD operations for books
- ✅ MongoDB Atlas integration
- ✅ Input validation with Mongoose
- ✅ Error handling middleware
- ✅ CORS enabled for frontend integration
- ✅ RESTful API design
- ✅ Environment variable configuration

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas
- **ODM**: Mongoose
- **Environment Variables**: dotenv

## 📦 Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user with username and password
4. Get your connection string
5. Whitelist your IP address (or use 0.0.0.0/0 for all IPs during development)

### 3. Configure Environment Variables

Edit the `.env` file and replace the placeholders:

```env
MONGODB_URI=mongodb+srv://<USERNAME>:<PASSWORD>@cluster0.xxxxx.mongodb.net/book_inventory?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

Replace:
- `<USERNAME>` with your MongoDB Atlas username
- `<PASSWORD>` with your MongoDB Atlas password
- `cluster0.xxxxx.mongodb.net` with your actual cluster URL

**Example:**
```env
MONGODB_URI=mongodb+srv://john:myPassword123@cluster0.abc123.mongodb.net/book_inventory?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

## 🚀 Running the Application

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get a single book by ID |
| POST | `/api/books` | Create a new book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

### Book Schema

```javascript
{
  title: String (required),
  author: String (required),
  isbn: String (required, unique),
  publishedYear: Number (required),
  quantity: Number (required, default: 0),
  price: Number (required),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

### Example Requests

#### Create a Book (POST)
```json
POST /api/books
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "978-0-7432-7356-5",
  "publishedYear": 1925,
  "quantity": 10,
  "price": 15.99
}
```

#### Update a Book (PUT)
```json
PUT /api/books/65abc123def456789
{
  "quantity": 15,
  "price": 14.99
}
```

## 🗂️ Project Structure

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
│   └── server.js              # App entry point
├── .env                       # Environment variables (not in git)
├── .env.example               # Environment template
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies
└── README.md                  # Documentation
```

## 🔒 Security Notes

- ✅ `.env` file is in `.gitignore` - credentials won't be pushed to GitHub
- ✅ Use `.env.example` as a template for others
- ✅ Never commit real credentials to version control
- ✅ Use strong passwords for MongoDB Atlas

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify your MongoDB Atlas credentials
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure the connection string is correct

### Port Already in Use
```bash
# Windows - Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Module Not Found
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

## 📝 Testing with API Tools

Use tools like:
- **Postman**: [Download](https://www.postman.com/downloads/)
- **Thunder Client**: VS Code extension
- **cURL**: Command line
- **Your Frontend**: Connect your React app!

### Example cURL Request
```bash
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "1984",
    "author": "George Orwell",
    "isbn": "978-0-452-28423-4",
    "publishedYear": 1949,
    "quantity": 5,
    "price": 12.99
  }'
```

## 🤝 Integration with Frontend

Your React frontend (running on port 3000) is already configured to connect to this backend:

**Frontend API Service** (`frontend/src/services/api.js`):
```javascript
baseURL: 'http://localhost:5000/api'
```

Start both servers:
1. Backend: `npm run dev` (in backend folder)
2. Frontend: `npm run dev` (in frontend folder)

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)

## 🎉 You're All Set!

Your backend is ready to handle book inventory operations. Connect it with your React frontend and start managing your book collection!

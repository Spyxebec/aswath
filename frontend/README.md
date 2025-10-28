# Book Inventory Management - Frontend

A modern React + Vite application for managing book inventory with full CRUD operations.

## Features

- ✅ **Add Book Form** - Add new books to inventory
- ✅ **Book List** - Display all books in a beautiful table format
- ✅ **Edit Book Modal** - Edit existing book details
- ✅ **Delete Confirmation** - Confirm before deleting books
- ✅ **Real-time Updates** - UI updates dynamically without manual refresh
- ✅ **Material UI** - Clean and professional design
- ✅ **Axios Integration** - Seamless API communication

## Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Material UI** - Component library for beautiful UI
- **Axios** - HTTP client for API requests
- **ESLint** - Code quality and consistency

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:5000`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── AddBookForm.jsx      # Form to add new books
│   │   ├── BookList.jsx         # Display books in table
│   │   ├── EditBookModal.jsx    # Modal for editing books
│   │   └── DeleteConfirmation.jsx # Delete confirmation popup
│   ├── services/
│   │   └── api.js               # Axios API functions
│   ├── App.jsx                  # Main application component
│   ├── App.css                  # Application styles
│   ├── main.jsx                 # Application entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── vite.config.js              # Vite configuration
└── package.json                # Dependencies and scripts
```

## API Configuration

The application expects the backend API to be running at `http://localhost:5000/api`.

You can modify this in `src/services/api.js`:

```javascript
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
})
```

## Features Overview

### Add Book Form
- Form validation
- Input fields for title, author, ISBN, year, quantity, and price
- Real-time error feedback
- Success notifications

### Book List
- Table view with all books
- Color-coded quantity chips (green > 10, yellow > 0, red = 0)
- Edit and delete actions for each book
- Loading states
- Empty state message

### Edit Book Modal
- Pre-populated form with current book data
- Form validation
- Save changes with confirmation

### Delete Confirmation
- Warning dialog before deletion
- Prevents accidental deletions
- Clean UI with icons

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT

# Search App Client

A React-based frontend for a search application that allows users to search through a list of technologies.

## Features

- Real-time search with debouncing to handle rapid typing
- Displays search results
- Shows "Element not found" for no results
- Loading indicator during search
- Request cancellation to prevent race conditions
- Responsive UI with clean styling

## Tech Stack

- React 19
- Vite (for development and build)
- JavaScript (ES6+)
- CSS for styling

## Setup

1. Install dependencies:

   ```
   npm install
   ```

2. Start the development server:

   ```
   npm run dev
   ```

3. The app will be available at `http://localhost:5173` (or next available port).

## Usage

- Enter search terms in the input field (e.g., "react", "node").
- Results update as you type, with a 400ms debounce delay.
- Clear the input to reset the search.

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

## API Integration

The client communicates with a Node.js API running on `http://localhost:5000/api/search`. It sends GET requests with query parameter `q` and expects JSON response with `query` and `results`.

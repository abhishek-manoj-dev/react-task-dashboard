# React Task Dashboard

A small task dashboard built with React. It connects to a REST API (like my Django Task API project) and shows tasks with filtering and status updates.

## Features
- Task list with completed / pending filter
- Add a new task
- Mark tasks as completed
- Loading and error states
- Clean component structure: `App`, `TaskList`, `TaskItem`, `TaskForm`

## Tech used
- React (Vite)
- JavaScript (ES6+)
- Fetch API
- CSS

## Run locally
```bash
npm install
npm run dev
```

Set the API URL in `src/api.js` if your backend runs somewhere else.

## What I learned
- Managing state with `useState` and side effects with `useEffect`
- Splitting UI into small reusable components
- Handling loading, empty and error states properly
- Connecting a React frontend to a Django REST backend

## Author
Abhishek Manoj — Software Engineer, Kerala, India
LinkedIn: https://www.linkedin.com/in/abhishek-manoj-918495448/

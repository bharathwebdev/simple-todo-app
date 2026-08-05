# Simple Todo App

A minimal, responsive todo list built with React, Vite, and Tailwind CSS. Todos are saved to the browser's `localStorage`, so your list survives a page refresh.

## Features

- Add todos with a title and an optional description
- Mark todos as completed / uncompleted
- Delete todos
- Automatic persistence via `localStorage` (no backend required)
- Responsive layout for mobile and desktop

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ and npm

### Install & Run

```bash
npm install
npm run dev
```

Then open the printed local URL (typically http://localhost:5173) in your browser.

### Other Scripts

```bash
npm run build     # Production build, output to dist/
npm run preview   # Preview the production build locally
npm run lint      # Lint the source with oxlint
```

## Project Structure

```
src/
  App.jsx                    # Top-level state (todos) and layout
  components/
    TodoInput.jsx             # Form for adding a new todo
    TodoList.jsx               # Renders the list or an empty state
    TodoItem.jsx                # Single todo row (toggle/delete)
  hooks/
    useLocalStorage.js         # Syncs React state with localStorage
public/
  favicon.svg
```

## Usage

1. Type a title (required) and, optionally, a description, then click **Add**.
2. Click the checkbox next to a todo to mark it complete or incomplete.
3. Click the **✕** button to delete a todo.
4. Your list is saved automatically — refresh the page and it will still be there.

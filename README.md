# Task Manager App

A simple **Task Manager** built with **React + Vite + TypeScript**.  
This app demonstrates CRUD operations, state management with `useReducer`, and clean project structuring following a **feature-based folder structure**.

---

## 🚀 Tech Stack

- **React 18 + Vite** (Frontend framework & bundler)
- **TypeScript** (Static typing)
- **TailwindCSS** (Styling)
- **Axios** (HTTP client)
- **JSONPlaceholder API** (Mock API: https://jsonplaceholder.typicode.com/)

---

## ✨ Features

1. **List Tasks**

   - Fetch tasks from mock API (JSONPlaceholder).
   - Show task title, status (complete/incomplete), assignee(base on userId) and creation date.
   - Currently fetching only **10 tasks** for demo purpose.

2. **Add Task**

   - Open modal to the creation form
   - Input field to add a new task (`title` is required).
   - New tasks appear immediately in the list (even though JSONPlaceholder doesn’t persist them).

3. **Update Status**

   - Toggle each task’s status (`complete` / `incomplete`) via checkbox.

4. **Filters**

   - Buttons to filter tasks by: `All`, `Completed`, `Incomplete`.
   - Filtering is handled via **API params** (`completed=true/false`).

5. **Search**
   - Search bar to filter tasks by title (case-insensitive).
   - Searching is **frontend-only** for better responsiveness.

---

## 📂 Folder Structure

The project follows a feature-based folder structure with shared layers (api, components, utils, pages).
Each feature (e.g., tasks) encapsulates its own UI, reducer, and logic for better scalability.

## ⚠️ Limitations

- Only fetching the first 10 tasks from the API (?\_limit=10).
- No pagination implemented due to limited time for the assignment.
- JSONPlaceholder does not persist POST/PUT changes → new or updated tasks are reflected only on the frontend state.

## 🛠️ Getting Started

1. **Clone & Install**

```
git clone https://github.com/QuanHuynh690/immersive-test.git
cd immersive-test
npm install
```

2. **Run dev server**

```
npm run dev
```

2. **Run unit test**

```
npm test
```
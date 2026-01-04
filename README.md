# TaskFlow 🚀

A modern, full-stack task management web application designed to help users organize, track, and complete their daily tasks efficiently.

---

## 📌 Overview

**TaskFlow** is a productivity-focused task management application that allows users to securely create accounts, manage tasks, set priorities and due dates, and track progress in real time.

The project demonstrates real-world usage of:
- Authentication
- Database integration
- User-based data isolation
- Modern React application architecture

---

## ✨ Features

### 🔐 Authentication
- Secure user registration and login
- Supabase Authentication
- Session-based access control
- User-specific task visibility

### 📝 Task Management
- Create, update, delete tasks (CRUD)
- Task fields:
  - Title
  - Description (optional)
  - Priority (Low / Medium / High)
  - Due date
- Edit tasks via modal
- Mark tasks as completed / undo

### 📊 Dashboard
- Personalized welcome screen
- Task statistics:
  - Today
  - Overdue
  - Total tasks
- Visual priority indicators
- Real-time UI updates

### 🔍 Search & Filter
- Search tasks by title
- Filter by priority:
  - All
  - Low
  - Medium
  - High
- Quick add task input

### 🎨 UI / UX
- Dark-mode-first design
- Responsive layout
- Card-based task UI
- Clean and minimal interface

---

## 🛠 Tech Stack

### Frontend
- React
- Vite
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide Icons
- Framer Motion

### Backend / Services
- Supabase
  - Authentication
  - PostgreSQL
  - Row Level Security (RLS)

### Tooling
- Git & GitHub
- Replit (development & deployment)

---

## 🧱 Application Flow

1. User visits landing page
2. User signs up or logs in
3. Authenticated user accesses dashboard
4. Tasks are created, updated, completed
5. Data is synced in real time via Supabase

---

## 🖼 Screenshots

Screenshots included in the repository:
- Landing Page
- Sign Up / Sign In Modals
- Dashboard
- Create Task Modal
- Edit Task Modal
- Task Cards (Completed / Pending)
- Profile Page
- Dark Mode UI

---

## ⚙️ Installation & Setup

```bash
git clone https://github.com/your-username/task-flow.git
cd task-flow
npm install
npm run dev

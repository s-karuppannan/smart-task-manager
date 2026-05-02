# Requirements Document — Smart Task Manager

## Intent Analysis

- **User Request**: Build a complete production-ready full-stack web application called "Smart Task Manager"
- **Request Type**: New Project (Greenfield)
- **Scope Estimate**: System-wide — full-stack app with frontend, backend, database, auth, and deployment
- **Complexity Estimate**: Complex — multiple layers, JWT auth, MongoDB, productivity analytics, deployment pipeline

---

## Functional Requirements

### Authentication
- FR-01: Users can register with name, email, and password
- FR-02: Users can log in with email and password
- FR-03: Passwords are hashed with bcrypt before storage
- FR-04: JWT tokens are issued on login and used for protected routes
- FR-05: Protected routes reject requests without valid JWT

### Task Management
- FR-06: Authenticated users can create tasks with title, description, priority, and due date
- FR-07: Users can edit any field of their own tasks
- FR-08: Users can delete their own tasks
- FR-09: Users can mark tasks as completed or active
- FR-10: Tasks have priority levels: Low, Medium, High
- FR-11: Tasks have optional due dates
- FR-12: Overdue tasks (past due date, not completed) are visually highlighted

### Search, Filter & Sort
- FR-13: Users can search tasks by title/description keyword
- FR-14: Users can filter tasks by status (All / Active / Completed)
- FR-15: Users can filter tasks by priority (All / Low / Medium / High)
- FR-16: Users can sort tasks by due date, priority, or creation date

### Productivity Insights
- FR-17: A productivity score is calculated based on completed vs total tasks
- FR-18: A progress bar visualizes completion percentage
- FR-19: A daily summary shows tasks due today, completed today, and overdue count

### UI/UX
- FR-20: Modern SaaS UI with sidebar layout and card-based task display
- FR-21: Dark mode and light mode toggle
- FR-22: Fully responsive design (mobile + desktop)

---

## Non-Functional Requirements

- NFR-01: **Security** — JWT secret stored in environment variables; passwords never stored in plain text
- NFR-02: **Performance** — API responses under 500ms for typical task lists
- NFR-03: **Scalability** — MongoDB Atlas handles scaling; stateless backend supports horizontal scaling
- NFR-04: **Maintainability** — Modular folder structure (models, routes, controllers, middleware)
- NFR-05: **Deployability** — Backend deployable on Render; frontend deployable on Vercel
- NFR-06: **Accessibility** — Semantic HTML, sufficient color contrast, keyboard navigable
- NFR-07: **Reliability** — Environment variables for all secrets; no hardcoded credentials

---

## Tech Stack (Specified by User)

| Layer | Technology |
|---|---|
| Frontend | React (Vite), Tailwind CSS, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Auth | JWT, bcrypt |
| Frontend Deploy | Vercel |
| Backend Deploy | Render |

---

## API Contracts

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login, returns JWT |
| GET | /api/tasks | Get all tasks for authenticated user |
| POST | /api/tasks | Create new task |
| PUT | /api/tasks/:id | Update task by ID |
| DELETE | /api/tasks/:id | Delete task by ID |

---

## Project Structure

```
smart-task-manager/
├── frontend/          # React (Vite) app
├── backend/           # Node.js / Express API
└── .env files         # Per-directory environment config
```

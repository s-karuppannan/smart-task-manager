# Smart Task Manager

A production-ready full-stack task management app with productivity insights.

**Stack**: React + Vite + Tailwind CSS · Node.js + Express · MongoDB Atlas · JWT Auth  
**Deploy**: Frontend → Vercel · Backend → Render

---

## STEP 1: Project Structure

```
smart-task-manager/
├── frontend/                        # React (Vite) app
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   │   ├── DailySummary.jsx
│   │   │   │   └── StatsBar.jsx
│   │   │   ├── layout/
│   │   │   │   └── Sidebar.jsx
│   │   │   ├── tasks/
│   │   │   │   ├── TaskCard.jsx
│   │   │   │   ├── TaskFilters.jsx
│   │   │   │   └── TaskForm.jsx
│   │   │   └── ui/
│   │   │       ├── ConfirmDialog.jsx
│   │   │       ├── LoadingSpinner.jsx
│   │   │       └── Modal.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── pages/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── RegisterPage.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── taskService.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── vercel.json
│
├── backend/                         # Node.js / Express API
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Task.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── package.json
│   ├── server.js
│   └── .env.example
│
└── README.md
```

---

## STEP 2: Backend Code

All backend files are in `backend/`. Key files:

| File | Purpose |
|---|---|
| `server.js` | Express app entry point, MongoDB connection |
| `models/User.js` | User schema with bcrypt password hashing |
| `models/Task.js` | Task schema with priority, status, due date |
| `controllers/authController.js` | Register, login, get current user |
| `controllers/taskController.js` | CRUD + search/filter/sort + stats |
| `middleware/authMiddleware.js` | JWT verification middleware |
| `routes/authRoutes.js` | Auth routes with express-validator |
| `routes/taskRoutes.js` | Task routes (all protected) |

---

## STEP 3: Frontend Code

All frontend files are in `frontend/src/`. Key files:

| File | Purpose |
|---|---|
| `App.jsx` | Routes + auth guards |
| `context/AuthContext.jsx` | Auth state, login/register/logout |
| `context/ThemeContext.jsx` | Dark/light mode with localStorage |
| `services/api.js` | Axios instance with JWT interceptor |
| `services/taskService.js` | All task API calls |
| `pages/LoginPage.jsx` | Login form |
| `pages/RegisterPage.jsx` | Registration form |
| `pages/DashboardPage.jsx` | Main dashboard with all features |
| `components/layout/Sidebar.jsx` | Navigation sidebar |
| `components/tasks/TaskCard.jsx` | Individual task card with overdue highlight |
| `components/tasks/TaskForm.jsx` | Create/edit task form |
| `components/tasks/TaskFilters.jsx` | Search, filter, sort controls |
| `components/dashboard/StatsBar.jsx` | Productivity score + progress bar |
| `components/dashboard/DailySummary.jsx` | Daily summary panel |

---

## STEP 4: Environment Variables

### Backend — `backend/.env`

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/smart-task-manager?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
CLIENT_URL=http://localhost:5173
```

### Frontend — `frontend/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

---

## STEP 5: Local Setup Guide

### Prerequisites

- Node.js 18+ installed ([nodejs.org](https://nodejs.org))
- A MongoDB Atlas account (free tier works — see Step 6)
- Git installed

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/smart-task-manager.git
cd smart-task-manager
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create your `.env` file:

```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

Edit `backend/.env` and fill in your `MONGO_URI` and `JWT_SECRET`.

### 3. Set up the frontend

```bash
cd ../frontend
npm install
```

Create your `.env` file:

```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

The default `VITE_API_URL=http://localhost:5000/api` works for local development.

### 4. Run the backend

Open a terminal in the `backend/` folder:

```bash
npm run dev
```

You should see:
```
✅ Connected to MongoDB Atlas
🚀 Server running on port 5000
```

### 5. Run the frontend

Open a **second** terminal in the `frontend/` folder:

```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:5173/
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## STEP 6: MongoDB Atlas Setup

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a free account.

2. Click **"Build a Database"** → choose **Free (M0)** tier → select a cloud provider and region → click **Create**.

3. **Create a database user**:
   - Go to **Database Access** in the left sidebar
   - Click **"Add New Database User"**
   - Choose **Password** authentication
   - Set a username (e.g., `taskmanager`) and a strong password
   - Set role to **"Read and write to any database"**
   - Click **Add User**

4. **Allow network access**:
   - Go to **Network Access** in the left sidebar
   - Click **"Add IP Address"**
   - For development: click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - For production: add your Render server's IP or use 0.0.0.0/0 (Render uses dynamic IPs)
   - Click **Confirm**

5. **Get your connection string**:
   - Go to **Database** → click **Connect** on your cluster
   - Choose **"Connect your application"**
   - Copy the connection string — it looks like:
     ```
     mongodb+srv://taskmanager:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - Replace `<password>` with your actual password
   - Add the database name before `?`:
     ```
     mongodb+srv://taskmanager:yourpassword@cluster0.xxxxx.mongodb.net/smart-task-manager?retryWrites=true&w=majority
     ```
   - Paste this as your `MONGO_URI` in `backend/.env`

---

## STEP 7: Deployment

### Deploy Backend on Render

1. Go to [render.com](https://render.com) and sign up (free tier available).
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub account and select your repository.
4. Configure the service:
   - **Name**: `smart-task-manager-backend`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
5. Add environment variables (see Step 8 below).
6. Click **"Create Web Service"**.

Your backend URL will be: `https://smart-task-manager-backend.onrender.com`

> **Note**: Free Render instances spin down after 15 minutes of inactivity. The first request after sleep takes ~30 seconds.

### Deploy Frontend on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up (free).
2. Click **"Add New Project"** → import your GitHub repository.
3. Configure the project:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add environment variables (see Step 8 below).
5. Click **"Deploy"**.

Your frontend URL will be: `https://smart-task-manager.vercel.app`

---

## STEP 8: Deployment Commands & Steps

### Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Smart Task Manager"

# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/smart-task-manager.git
git branch -M main
git push -u origin main
```

### Connect GitHub to Vercel

1. On [vercel.com/new](https://vercel.com/new), click **"Import Git Repository"**
2. Authorize Vercel to access your GitHub
3. Select `smart-task-manager` repository
4. Set **Root Directory** to `frontend`
5. Add environment variable:
   - `VITE_API_URL` = `https://your-backend-name.onrender.com/api`
6. Click **Deploy**

### Connect GitHub to Render

1. On [render.com/dashboard](https://render.com/dashboard), click **"New Web Service"**
2. Click **"Connect a repository"** → authorize GitHub → select your repo
3. Set **Root Directory** to `backend`
4. Add environment variables (see below)
5. Click **"Create Web Service"**

### Add Environment Variables in Hosting

**Render (Backend)** — go to your service → **Environment** tab:

| Key | Value |
|---|---|
| `MONGO_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | A long random string (e.g., 64 random characters) |
| `PORT` | `5000` |
| `CLIENT_URL` | Your Vercel frontend URL (e.g., `https://smart-task-manager.vercel.app`) |

**Vercel (Frontend)** — go to your project → **Settings** → **Environment Variables**:

| Key | Value |
|---|---|
| `VITE_API_URL` | Your Render backend URL + `/api` (e.g., `https://smart-task-manager-backend.onrender.com/api`) |

> After adding env vars on Vercel, redeploy: go to **Deployments** → click the three dots on the latest → **Redeploy**.

### Update CORS after deployment

Once you have your Vercel URL, update `CLIENT_URL` in Render's environment variables to match your Vercel URL exactly (no trailing slash).

---

## STEP 9: Final Testing Instructions

### Local Testing Checklist

**Authentication:**
- [ ] Open `http://localhost:5173/register`
- [ ] Create an account with name, email, password
- [ ] You should be redirected to the dashboard automatically
- [ ] Click the logout button (bottom of sidebar)
- [ ] Log back in at `/login` with the same credentials
- [ ] Try logging in with wrong password — should show error toast

**Task Management:**
- [ ] Click **"Add Task"** — fill in title, description, priority, due date
- [ ] Task should appear in the list
- [ ] Click the circle checkbox to mark as completed — task should show strikethrough
- [ ] Click the pencil icon to edit the task
- [ ] Click the trash icon to delete — confirm dialog should appear
- [ ] Set a due date in the past — task should show red "Overdue" badge

**Search, Filter, Sort:**
- [ ] Type in the search box — tasks should filter in real time
- [ ] Change priority filter to "High" — only high priority tasks shown
- [ ] Change sort to "Due Date" — tasks reorder
- [ ] Toggle sort order button — order reverses

**Productivity Insights:**
- [ ] Stats bar shows total, active, overdue counts
- [ ] Productivity score updates as you complete tasks
- [ ] Progress bar fills as score increases
- [ ] Daily summary shows today's due/completed/overdue counts

**Dark Mode:**
- [ ] Click the moon/sun icon in the sidebar — theme toggles
- [ ] Refresh the page — theme preference is remembered

### API Testing with curl

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login (save the token from the response)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Create a task (replace TOKEN with your JWT)
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"title":"My first task","priority":"high","dueDate":"2026-05-10"}'

# Get all tasks
curl http://localhost:5000/api/tasks \
  -H "Authorization: Bearer TOKEN"

# Get stats
curl http://localhost:5000/api/tasks/stats \
  -H "Authorization: Bearer TOKEN"
```

### Production Testing Checklist

After deployment:
- [ ] Visit your Vercel URL — login page loads
- [ ] Register a new account
- [ ] Create, edit, delete tasks
- [ ] Check browser DevTools Network tab — API calls go to your Render URL
- [ ] Check Render logs for any errors: Render Dashboard → your service → **Logs**
- [ ] Verify MongoDB Atlas shows data: Atlas Dashboard → **Browse Collections**

---

## API Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/me` | Yes | Get current user |
| GET | `/api/tasks` | Yes | Get tasks (supports `?search=&status=&priority=&sortBy=&order=`) |
| GET | `/api/tasks/stats` | Yes | Get productivity stats |
| POST | `/api/tasks` | Yes | Create task |
| PUT | `/api/tasks/:id` | Yes | Update task |
| DELETE | `/api/tasks/:id` | Yes | Delete task |

---

## Troubleshooting

**"Cannot connect to MongoDB"**
- Check your `MONGO_URI` is correct and the password has no special characters that need URL encoding
- Ensure your IP is whitelisted in MongoDB Atlas Network Access

**"CORS error" in browser**
- Make sure `CLIENT_URL` in your backend `.env` matches your frontend URL exactly (no trailing slash)
- After updating env vars on Render, the service restarts automatically

**"Blank page on Vercel"**
- Check that `vercel.json` is present in the `frontend/` folder (handles React Router)
- Check Vercel build logs for errors

**"Tasks not loading after login"**
- Verify `VITE_API_URL` points to your Render backend URL
- Check that the Render service is running (free tier sleeps — first request may take 30s)

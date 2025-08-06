# 🗳️ Pole System

A simple full-stack **voting system** where users can register, login, vote once among 3 options, and view the final results. Built using **React** (frontend), **Node.js/Express** (backend), and **MongoDB** (database).

---

## 🚀 Features

- 🔐 User Signup & Login with JWT authentication
- 🗳️ Vote page with 3 radio options
- ✅ One vote allowed per user
- 📊 Real-time result display with total votes
- 🧠 Protected routes using React Router
- 💾 MongoDB stores users and vote data

---

## 🛠️ Tech Stack

| Frontend | Backend | Auth | Database |
|----------|---------|------|----------|
| React    | Node.js | JWT  | MongoDB  |
| Axios    | Express | bcrypt | Mongoose |

---

## 📁 Folder Structure

pole-system/
├── backend/ # Express + MongoDB
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ └── server.js
├── frontend/ # React frontend
│ ├── src/
│ │ ├── pages/
│ │ ├── components/
│ │ └── App.js

---

## 🔧 Backend Setup

```bash
cd backend
npm install

## Create .env file:

MONGO_URI=mongodb://localhost:27017/pole_system
JWT_SECRET=your_secret_key

## Start backend server:

# Dev mode
npm install --save-dev nodemon
npm run dev
--- Server runs on: http://localhost:5000

## 💻 Frontend Setup
cd frontend
npm install
npm start
App runs on: http://localhost:3000

📦 API Endpoints
🔐 Auth Routes
Method	Route	Description
POST	/api/auth/signup	Register new user
POST	/api/auth/login	Login and get token

🗳️ Voting Routes (Require JWT)
Method	Route	Description
POST	/api/vote	Submit a vote
GET	/api/vote/results	Get vote counts
GET	/api/vote/status	Check if user has already voted

🔐 JWT Authentication
JWT token is stored in localStorage after login.

Used in protected routes and sent via Authorization header.

🧪 Test Flow
Register a user

Login to get access token

Vote from 3 radio buttons

Redirect to results page

Attempting to vote again is blocked

🙌 Author
Rumesha Ansari
B.Tech CSE | Full Stack Enthusiast

📜 License
This project is open source and available under the MIT License.

---

Let me know if you want to:
- Add **screenshots** to the README
- Include a **GitHub link** or **live demo**
- Add **license**, **contribution guidelines**, etc.

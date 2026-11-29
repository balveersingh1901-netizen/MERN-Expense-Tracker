# 💰 MERN Expense Tracker

A full-stack personal finance management application built using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)**.

The application helps users manage their income, expenses, transactions and monthly budgets through a simple and interactive dashboard.

## 🚀 Features

- **User Authentication:** Secure Signup and Login using JWT authentication.
- **Dashboard:** View financial summaries, monthly income, expenses, savings and balance.
- **Income Management:** Add and manage income records.
- **Expense Management:** Add and manage daily expenses.
- **Transaction History:** View and manage income and expense transactions.
- **Monthly Budget:** Set category-wise budgets and monitor spending.
- **Data Persistence:** Store user financial records in MongoDB.
- **Protected Routes:** Restrict dashboard access to authenticated users.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## 📁 Project Structure

```text
MERN-Expense-Tracker/
│
├── backend/
│   ├── src/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── .gitignore
├── README.md
└── SETUP_GUIDE.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/balveersingh1901-netizen/MERN-Expense-Tracker.git
cd MERN-Expense-Tracker
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

http://localhost:5173

## 🔐 Environment Variables

Keep your actual `.env` files private. Never upload database credentials or secret keys to GitHub.

## 👨‍💻 Developer

**Balveer Singh**

GitHub: [balveersingh1901-netizen](https://github.com/balveersingh1901-netizen)

## 📌 Future Improvements

- Interactive financial charts and analytics.
- Downloadable monthly financial reports.
- Improved mobile responsiveness.
- Additional financial insights and spending trends.

---

⭐ If you find this project useful, consider giving the repository a star!
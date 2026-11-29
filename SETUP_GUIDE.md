# Expense Tracker – Full-Stack Setup (Stage 1)

This version keeps the existing React/Vite frontend and adds a Node.js + Express + MongoDB API.

## Requirements
- Node.js 20.19+ (Node 22 is suitable)
- MongoDB Community Server running locally, OR a MongoDB Atlas connection string

## 1. Configure MongoDB and backend
1. Open the `backend` folder in VS Code terminal.
2. Run `npm install`.
3. Copy `.env.example` to a new file named `.env`.
4. In `.env`, set `MONGODB_URI` to your local MongoDB URL or Atlas connection string.
5. Replace `JWT_SECRET` with a long random secret. Do not share or upload `.env`.
6. Run `npm run dev`.

The backend should report `MongoDB connected` and `API server listening on port 5000`.

Default local MongoDB setting:
`MONGODB_URI=mongodb://127.0.0.1:27017/expense_tracker`

## 2. Start the frontend
1. Open a second VS Code terminal.
2. Go to the `frontend` folder.
3. Run `npm install` if dependencies are not installed.
4. Optional: copy `.env.example` to `.env` (the default API URL is already set).
5. Run `npm run dev`.
6. Open the Vite URL, normally `http://localhost:5173`.

## 3. Test the application
1. Open Sign Up and create a new account. Passwords must be at least 8 characters.
2. You should be taken to Dashboard.
3. Add an income entry and an expense entry.
4. Refresh the browser. Entries should still appear because they are stored in MongoDB.
5. Set a monthly budget and refresh to confirm it persists.
6. Click Logout. Protected pages should redirect to Login.
7. Log in again with the registered email and password. Your records should still be present.
8. Try opening `/dashboard` in a private/incognito window. It should redirect to Login.

## Important notes
- Passwords are hashed with bcrypt before storage. The API issues a JWT that expires after 7 days.
- This starter stores the JWT in browser localStorage. For a production deployment, consider moving to secure, HttpOnly cookies and adding rate limiting, email verification, password reset, HTTPS, and stricter deployment configuration.
- Google sign-in and Forgot Password are visual placeholders and are not connected.
- Existing records that were saved in the old browser localStorage are not automatically migrated to MongoDB. Keep your old browser data until you have confirmed the new account works.
- Never commit `backend/.env` or share your MongoDB password/JWT secret.

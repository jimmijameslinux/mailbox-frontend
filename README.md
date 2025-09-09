# 📘 Project Documentation

## 📌 Project Title
MERN User Registration & Mailbox Application

---

## 📝 Description
This project is a **MERN stack application** built as part of an assignment.  
It contains two main modules:  

1. **User Registration & Management** – Handles signup, login, and authentication using JWT.  
2. **Mailbox Application** – Allows users to send and receive messages (Gmail-like features).  

---

## 🛠️ Tech Stack
- **Frontend**: React (Vite), React Router DOM, TailwindCSS  
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, dotenv, cors  

---
## 🌍 Live Demo

The project is deployed on **Vercel**.  
👉 [Click here to view the live app](https://mailbox-frontend-one.vercel.app/)

---

## ✨ Features Implemented
- User Registration with validation  
- User Login with JWT authentication  
- Protected routes using middleware  
- Compose and send messages  
- Inbox view for received messages  
- TailwindCSS for UI design  

---

## ⚙️ Setup Instructions
### Backend
1. Go to the `backend` folder  
2. Run `npm install`  
3. Create a `.env` file with:  

    ```
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    ```
4. Run `npm start`

### Frontend
1. Go to the `frontend` folder  
2. Run `npm install`  
3. Run `npm run dev`

---

## 🚀 How It Works
1. Register a new user  
2. Login to receive a JWT token  
3. Use the token to access protected routes  
4. Compose a message and send to another registered user  
5. View received messages in your inbox  

---

## ✅ Work Completed
- Backend setup with Express, MongoDB, and JWT  
- User registration & login APIs  
- Message sending & receiving APIs  
- Authentication middleware  
- Frontend setup with React + Tailwind  
- UI pages for Register, Login, Inbox, and Compose 

## 🖼️ UI Screenshots

Below are some screenshots of the application:

### 📝 Register Page
![Register Page](./screenshots/register.png)

### 🔑 Login Page
![Login Page](./screenshots/login.png)

### 📬 Inbox Page
![Inbox Page](./screenshots/inbox.png)

### ✉️ Compose Message Page
![Compose Page](./screenshots/compose.png)


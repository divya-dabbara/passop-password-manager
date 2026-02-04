# 🔐 PassOP – AI-Enhanced Password Manager

PassOP is a full-stack MERN password manager application that allows users to add, edit, and delete credentials with persistent cloud storage.  
The project demonstrates real-world **frontend–backend integration**, **REST API development**, **AI/LLM integration**, and **cloud deployment**.

⚠️ **Demo project only — do not store real passwords.**

---

## 🌐 Live Application

- **Frontend:** https://passop-password-manager-5uu0q545h-divyadabbara76-1271s-projects.vercel.app
- **Backend:** https://passop-ai.onrender.com

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- JavaScript
- Tailwind CSS
- React Toastify

### Backend
- Node.js
- Express.js
- REST APIs
- MongoDB Native Driver
- CORS

### AI / LLM
- LLM API integration for password strength analysis
- Prompt engineering and structured JSON responses
- Graceful fallback handling for reliability

### Database
- MongoDB Atlas (Cloud)

### Deployment
- Frontend: Vercel  
- Backend: Render

---

## ✨ Features

- Add, edit, and delete passwords
- Persistent cloud-based storage
- AI-powered password strength & security advisor
- Structured AI feedback (strength, issues, suggestions)
- Environment-variable-based configuration
- Fully deployed frontend and backend

---


## 📁 Project Structure

```
passop-password-manager/
├── backend/
│ ├── server.js
│ ├── routes/
│ │ └── aiRoutes.js
│ ├── package.json
│ └── .env.example
├── frontend/
│ ├── src/
│ ├── package.json
│ ├── vite.config.js
│ └── .env.example
├── .gitignore
└── README.md

```

## ⚙️ Environment Variables

### Backend (`backend/.env`)
```env
MONGO_URI=your_mongodb_atlas_connection_string
OPENAI_API_KEY=your_llm_api_key   # optional (used for AI feature)
PORT=3000
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=https://your-backend-url.onrender.com
```

> `.env` files are excluded from version control for security reasons.

---

## 🚀 Local Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/divya-dabbara/passop-password-manager.git
cd passop-password-manager
```

### 2️⃣ Backend setup
```bash
cd backend
npm install
npm run dev
```

### 3️⃣ Frontend setup
```bash
cd frontend
npm install
npm run dev
```

Visit the app at:
```
http://localhost:5173
```

---

## 🧪 Testing Checklist

- Add a password
- Edit a password
- Analyze password strength using AI advisor
- Refresh the page and verify persistence
- Delete a password
- Refresh the page and verify persistence
- Confirm data appears in MongoDB Atlas

---

## 📚 What I Learned

- Full-stack MERN application architecture
- Designing and consuming RESTful APIs
- Integrating LLM-based AI features into backend services
- Prompt engineering and structured AI responses
- Secure handling of environment variables
- Debugging real production issues
- Deploying frontend and backend separately on cloud platforms

---

## 🔮 Future Improvements

- Encrypt stored passwords
- Add user authentication (login/signup)
- Improve UI/UX
- Add search and filtering functionality

---

## 👩‍💻 Author

**Divya Dabbara**  
Aspiring Full Stack Developer

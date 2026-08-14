# 🤖 CodePrism

**CodePrism** is a full-stack MERN-based developer learning toolkit that combines interactive Data Structure & Algorithm visualizers with AI-powered code review.

It helps developers **visualize, understand, practice, and improve their code** through a custom React frontend, Express/Node.js backend, MongoDB persistence, authentication, learning history, and Groq-powered AI reviews.

---

## ✨ Features

- 🌳 Interactive DSA visualizers — Arrays, Linked Lists, Stacks, Queues, Trees, Graphs
- 🤖 AI Code Reviewer powered by Groq
- 🔐 User authentication and protected routes
- 👤 User profile management
- 📚 Code-review and learning history
- 🎯 Dashboard, streak and badge tracking
- 🍃 MongoDB persistence with Mongoose
- 🎨 Custom frontend without external UI component libraries
- 📱 Responsive UI and custom visual assets

---

## 🏗️ Project Structure

```text
CodePrism/
│
├── backend/
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js
│   │
│   └── src/
│       ├── app.js
│       │
│       ├── config/
│       │   └── db.js
│       │
│       ├── controller/
│       │   ├── ai.controller.js
│       │   ├── auth.controller.js
│       │   ├── profile.controller.js
│       │   └── visualize.controller.js
│       │
│       ├── middleware/
│       │   ├── Auth.middleware.js
│       │   └── OptionalAuth.middleware.js
│       │
│       ├── models/
│       │   ├── codeReview.model.js
│       │   ├── history.model.js
│       │   └── user.model.js
│       │
│       ├── routes/
│       │   ├── ai.routes.js
│       │   ├── auth.routes.js
│       │   ├── history.routes.js
│       │   ├── profile.routes.js
│       │   └── visualize.routes.js
│       │
│       └── service/
│           └── ai.service.js
│
├── frontend/
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   ├── vite.config.js
│   │
│   ├── public/
│   │   └── android-chrome-512x512.png
│   │
│   └── src/
│       ├── App.css
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       │
│       └── assets/
│           ├── apple-touch-icon.png
│           ├── hero-dev.png
│           ├── hero.png
│           ├── logo2.png
│           ├── react.svg
│           └── vite.svg
│
└── README.md
```

---

## 🔄 Application Flow

```text
                    ┌─────────────────────┐
                    │      CodePrism      │
                    │     React UI        │
                    └──────────┬──────────┘
                               │
                         REST API Requests
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Express Backend   │
                    │      Node.js        │
                    └──────────┬──────────┘
                               │
          ┌────────────────────┼────────────────────┐
          │                    │                    │
          ▼                    ▼                    ▼
   Authentication       Visualizations          AI Review
          │                    │                    │
          │                    │                    ▼
          │                    │              ┌───────────┐
          │                    │              │  Groq API │
          │                    │              └─────┬─────┘
          └────────────────────┼────────────────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │       MongoDB       │
                    │      Mongoose       │
                    └─────────────────────┘
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Backend | Node.js |
| API Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| AI | Groq API |
| Styling | Custom CSS |
| Development | Nodemon |
| Version Control | Git / GitHub |

---

# 🤖 AI Code Reviewer

The AI Code Reviewer accepts code or a review prompt, sends it through the Express backend to Groq, saves the review in MongoDB, and supports reviewed output files.

```text
User
 │
 │ Code / Prompt
 ▼
Frontend
 │
 ▼
ai.routes.js
 │
 ▼
ai.controller.js
 │
 ▼
ai.service.js
 │
 ▼
Groq API
 │
 │ AI Review
 ▼
ai.controller.js
 │
 ├──────────────► MongoDB
 │
 └──────────────► Output File
```

### Backend AI files

- `ai.routes.js` — AI API routes
- `ai.controller.js` — request handling and persistence
- `ai.service.js` — Groq integration
- `codeReview.model.js` — review database model

---

# 🗄️ Database Models

CodePrism currently contains three Mongoose models:

| Model | Purpose |
|---|---|
| `user.model.js` | User/account information |
| `codeReview.model.js` | Submitted code and AI review results |
| `history.model.js` | User activity and review history |

The code-review data includes fields such as submitted code, generated review, language, status, and timestamps according to the current model implementation.

---

# 🔐 Authentication

Authentication is handled by the backend middleware and authentication routes.

```text
Frontend
   ↓
auth.routes.js
   ↓
auth.controller.js
   ↓
Auth.middleware.js
   ↓
Protected API
```

`OptionalAuth.middleware.js` is available for routes where authentication may be present but is not mandatory.

---

# 🌳 DSA Visualizers

CodePrism provides visual learning for:

- Arrays
- Linked Lists
- Stacks
- Queues
- Trees
- Graphs

The purpose is to turn abstract DSA concepts into visual, interactive learning experiences.

---

# 🎯 Learning Flow

```text
Choose Data Structure
        ↓
Visualize Operations
        ↓
Understand the Concept
        ↓
Practice
        ↓
Solve Problems
        ↓
Review Code with AI
        ↓
Track Progress
```

---

# 🚀 Getting Started

## 1. Clone the repository

```bash
git clone <your-codeprism-repository-url>
cd CodePrism
```

## 2. Install backend dependencies

```bash
cd backend
npm install
```

## 3. Configure environment variables

Create:

```text
backend/.env
```

Example:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=3000
MONGO_DB_URL=mongodb+srv://<username>:<password>@cluster0.xxxxxx.mongodb.net/AI-codereviewer?retryWrites=true&w=majority
```

> ⚠️ Never commit `.env` or expose API keys publicly.

If your MongoDB password contains special characters, URL-encode them:

```text
@  → %40
#  → %23
$  → %24
```

## 4. Start the backend

From `backend/`:

```bash
npx nodemon
```

Example output:

```text
MongoDB Connected Successfully
Server is running on port 3000
```

## 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

## 6. Start the frontend

```bash
npm run dev
```

Vite will display the local development URL in the terminal.

---

# 📡 API Modules

The backend is organized into:

```text
auth
ai
history
profile
visualize
```

The corresponding route files are located in:

```text
backend/src/routes/
```

---

# 🛠️ Common Issues

| Error | Cause | Fix |
|---|---|---|
| `querySrv ENOTFOUND` | Wrong MongoDB URL | Check `MONGO_DB_URL` |
| `Invalid scheme` | Incorrect MongoDB environment value | Remove duplicated `MONGO_DB_URL=` from the value |
| `Authentication failed` | Incorrect MongoDB credentials | Verify Atlas credentials |
| Groq authentication error | Missing/invalid API key | Check `GROQ_API_KEY` |
| CORS error | Frontend/backend origin mismatch | Check Express CORS configuration |
| API request failed | Backend not running or incorrect API URL | Start backend and verify frontend configuration |
| Port already in use | Another process owns the port | Change `PORT` or stop the existing process |

---

# 📁 Frontend Assets

The current frontend assets include:

```text
frontend/src/assets/
├── apple-touch-icon.png
├── hero-dev.png
├── hero.png
├── logo2.png
├── react.svg
└── vite.svg
```

These assets are used by the React/Vite frontend for branding and visual content.

---

# 🛣️ Future Improvements

- More advanced DSA animations
- Step-by-step algorithm visualization
- Personalized learning paths
- Daily coding challenges
- Expanded badge and achievement system
- Problem-solving analytics
- Improved AI review explanations
- More programming-language support
- Competitive/multiplayer learning features

---

# 👨‍💻 Author

**Vinit Rokade**

Computer Engineering Student  
Savitribai Phule Pune University

---

# 📄 License

MIT License — free to use and modify.

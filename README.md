# 🤖 AI Code Reviewer

An intelligent backend service that reviews code using AI (Groq), saves the results to MongoDB, and exports reviewed output as files — built with Node.js, Express, and Mongoose.

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   └── ai.controller.js       # Request handler + DB save logic
│   ├── models/
│   │   └── codeReview.model.js    # Mongoose schema
│   ├── routes/
│   │   └── ai.routes.js           # API routes
│   ├── service/
│   │   └── ai.service.js          # Groq AI integration
│   └── app.js                     # Express app setup
├── outputs/                        # Auto-generated reviewed files
├── .env                            # Environment variables
├── server.js                       # Entry point
└── package.json
```

---

## ⚙️ Tech Stack

| Layer       | Technology          |
|-------------|---------------------|
| Runtime     | Node.js v24+        |
| Framework   | Express.js          |
| AI Provider | Groq API            |
| Database    | MongoDB + Mongoose  |
| Dev Tool    | Nodemon             |

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/code-reviewer.git](https://github.com/vinitrokade-dev/AI-powered-code-reviewer.git
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the `backend/` root:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=3000
MONGO_DB_URL=mongodb+srv://<username>:<password>@cluster0.xxxxxx.mongodb.net/AI-codereviewer?retryWrites=true&w=majority
```

> ⚠️ If your MongoDB password contains special characters like `@`, encode them:
> `@` → `%40` &nbsp;|&nbsp; `#` → `%23` &nbsp;|&nbsp; `$` → `%24`

### 4. Run the Server

```bash
npx nodemon
```

You should see:
```
MongoDB Connected Successfully cluster0.xxxxxx.mongodb.net
Server is running on port 3000
```

---

## 📡 API Reference

### `GET /ai`

Sends a prompt to the AI and returns a code review.

**Query Parameters:**

| Parameter | Type   | Required | Description                    |
|-----------|--------|----------|--------------------------------|
| `prompt`  | string | ✅ Yes   | The code or question to review |

**Example Request:**
```
GET http://localhost:3000/ai?prompt=review this javascript code
```

**Example Response:**
```json
{
  "message": "File saved as output_1.js",
  "filePath": "/home/user/outputs/output_1.js",
  "extension": "js",
  "response": "Here is the AI review of your code...",
  "savedId": "664f1a2b3c4d5e6f7a8b9c0d"
}
```

---

## 🗄️ Database Schema

Collection: `codereviews`

| Field       | Type     | Description                          |
|-------------|----------|--------------------------------------|
| `code`      | String   | The submitted code/prompt            |
| `review`    | String   | AI-generated review response         |
| `language`  | String   | Detected language (js, py, etc.)     |
| `status`    | String   | `"pending"` or `"reviewed"`          |
| `createdAt` | Date     | Auto-generated timestamp             |
| `updatedAt` | Date     | Auto-generated timestamp             |

---

## 🔍 Supported Languages

The service auto-detects the language from your prompt and saves the output file with the correct extension:

`js` · `ts` · `py` · `java` · `html` · `css` · `sql` · `json` · `xml` · `md` · `sh` · `cpp` · `cs` · `php` · `rb` · `rs` · `go` · `txt`

---

## 🛠️ Common Issues

| Error | Cause | Fix |
|-------|-------|-----|
| `querySrv ENOTFOUND` | Wrong MongoDB URL | Check `MONGO_DB_URL` in `.env` |
| `Invalid scheme` | Key name repeated in value | Remove duplicate `MONGO_DB_URL=` prefix |
| `not a valid enum value` | Wrong status value in schema | Update enum to include `"reviewed"` |
| `Authentication failed` | Wrong password | Re-check Atlas credentials |

---

## 📦 Dependencies

```json
{
  "express": "^4.x",
  "mongoose": "^8.x",
  "dotenv": "^16.x",
  "cors": "^2.x",
  "groq-sdk": "latest"
}
```

---

## 👨‍💻 Author

**Vinit Rokade**  
Computer Engineering Student · Savitribai Phule Pune University

---

## 📄 License

MIT License — free to use and modify.

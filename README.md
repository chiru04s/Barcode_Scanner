# 🔬 PureView — MERN Stack Ingredient Safety Checker

A production-ready full-stack MERN application that allows users to scan product barcodes and analyze ingredients across food, supplements, cosmetics, and company labels — powered by AI.

---

## ✨ Features

- 🔐 **JWT Authentication** — Register, login, protected routes
- 📷 **Barcode Scanning** — Live camera scanner via html5-qrcode
- 🥗 **Food Checker** — Scan food barcodes via OpenFoodFacts API
- 🧴 **Ingredient Checker** — Cosmetic ingredient analysis
- 💊 **Supplement Checker** — Supplement safety detection
- 🏷️ **Company Checker** — AI-powered brand verification
- 🤖 **AI Chat** — Ask questions powered by OpenRouter (Mixtral-8x7B)
- 📜 **Scan History** — Paginated history with delete & filter
- 📊 **Dashboard Stats** — Scan counts by category
- 📨 **Contact Form** — Stored in MongoDB
- 🛡️ **Production Security** — Helmet, rate limiting, CORS, input sanitization, Joi validation

---

## 🗂️ Project Structure

```
pureview-mern/
├── backend/                  # Node.js + Express API
│   ├── config/               # MongoDB connection
│   ├── controllers/          # Route handlers
│   ├── middleware/           # Auth, validation, error handling
│   ├── models/               # Mongoose schemas
│   ├── routes/               # Express routers
│   ├── utils/                # Logger, AppError, asyncHandler
│   ├── .env.example          # Environment variables template
│   ├── package.json
│   └── server.js             # Express app entry point
│
└── frontend/                 # React + Vite + Tailwind CSS
    ├── public/               # Static assets (logo)
    ├── src/
    │   ├── components/       # Navbar, BarcodeScanner, AIChat, etc.
    │   ├── context/          # AuthContext (global auth state)
    │   ├── pages/            # All pages (Dashboard, Food, History, etc.)
    │   ├── utils/            # API client, ingredient analysis
    │   ├── App.jsx           # Router & route guards
    │   ├── main.jsx          # Entry point
    │   └── index.css         # Tailwind + global styles
    ├── .env.example
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** v18+ ([download](https://nodejs.org))
- **MongoDB** — Local or [MongoDB Atlas](https://www.mongodb.com/atlas) (free tier)
- **OpenRouter API Key** — Free at [openrouter.ai](https://openrouter.ai)

---

### 1️⃣ Clone / Extract the project

```bash
# Extract the zip, then enter the folder
cd pureview-mern
```

---

### 2️⃣ Set up the Backend

```bash
cd backend

# Install dependencies
npm install

# Create your environment file
cp .env.example .env
```

**Edit `backend/.env`** and fill in your values:

```env
NODE_ENV=development
PORT=5000

# MongoDB — choose one:
MONGO_URI=mongodb://localhost:27017/pureview      # Local MongoDB
# MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/pureview  # Atlas

# JWT Secret (any random long string)
JWT_SECRET=your_very_long_random_secret_here_at_least_32chars
JWT_EXPIRES_IN=7d

# OpenRouter API Key (get free key at https://openrouter.ai)
OPENROUTER_API_KEY=sk-or-v1-xxxxx

# Frontend URL
CLIENT_URL=http://localhost:5173
```

**Start the backend:**

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

Backend runs at: **http://localhost:5000**

---

### 3️⃣ Set up the Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Create your environment file
cp .env.example .env
```

**Edit `frontend/.env`:**

```env
VITE_API_URL=http://localhost:5000/api
```

**Start the frontend:**

```bash
# Development
npm run dev

# Production build
npm run build
npm run preview
```

Frontend runs at: **http://localhost:5173**

---

### 4️⃣ Open the app

1. Go to **http://localhost:5173**
2. Click **Register** to create an account
3. Log in and start scanning products!

---

## 🌐 API Endpoints

### Auth
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login user |
| GET | `/api/auth/me` | Private | Get current user |

### Scans
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | `/api/scans` | Private | Get scan history (paginated) |
| POST | `/api/scans` | Private | Save a scan |
| DELETE | `/api/scans/:id` | Private | Delete a scan |
| GET | `/api/scans/stats` | Private | Get scan statistics |

### AI
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/ai/ask` | Private | Ask AI a question |
| POST | `/api/ai/analyze-ingredients` | Private | AI ingredient analysis |

### Contact
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/contact` | Public | Submit contact form |

---

## 🛡️ Production Security Features

- **Helmet** — HTTP security headers
- **CORS** — Configured for specific frontend origin
- **Rate Limiting** — 200 req/15min globally, 20 req/15min for auth
- **Joi Validation** — All request bodies validated
- **mongo-sanitize** — NoSQL injection prevention
- **JWT Expiry** — Tokens expire after 7 days
- **bcrypt** — Passwords hashed with cost factor 12
- **Error Sanitization** — Stack traces hidden in production
- **Request Size Limit** — 10KB max request body

---

## 🚢 Deployment

### Backend (Railway / Render / Heroku)
1. Set all environment variables in your platform dashboard
2. Set `NODE_ENV=production`
3. Deploy with `npm start`

### Frontend (Vercel / Netlify)
1. Set `VITE_API_URL=https://your-backend-url.com/api`
2. Build with `npm run build`
3. Deploy the `dist/` folder

---

## 🧑‍💻 Built By

**Team InoVision** — PureView © 2025

# 🚀 Subrat Senapati — Personal Portfolio

A full-stack personal portfolio website featuring a modern animated React frontend and a secure Node.js/Express backend for the contact form.

---

## 📁 Project Structure

```
Portfolio/
├── client/          # React (Vite) frontend — UI, animations, sections
└── server/          # Node.js + Express backend — contact form email API
```

---

## ✨ Features

### Frontend (`client/`)
- ⚡ Built with **React 19** + **Vite** for blazing-fast HMR
- 🎨 Glassmorphism & gradient design with **Framer Motion** animations
- 🌗 Dark / Light theme toggle (persisted in `localStorage`)
- 🖊️ Hero section with **typewriter animation**
- 📊 Skills with animated progress bars
- 🗂️ Projects with hover animations & **live demo modal previews**
- 🏆 Experience, Education & Achievements timeline
- 📬 Contact form wired to the backend API
- 📄 Resume download (PDF or auto-generated `.txt` fallback)

### Backend (`server/`)
- 🔒 Secure `POST /send-email` endpoint
- ✅ Input validation (name, email, message)
- 🛡️ Rate limiting (anti-spam)
- 📧 **Nodemailer** + Gmail SMTP
- 🔑 Environment-based credential management

---

## 🛠️ Tech Stack

| Layer     | Technology                                          |
|-----------|-----------------------------------------------------|
| Frontend  | React 19, Vite, Framer Motion, react-icons, react-scroll |
| Backend   | Node.js, Express 5, Nodemailer, express-rate-limit  |
| Styling   | Vanilla CSS (glassmorphism, gradients, animations)  |
| Dev Tools | ESLint, Vite HMR, Node `--watch`                   |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ and **npm** v9+

### 1. Clone the repository
```bash
git clone https://github.com/your-username/portfolio.git
cd portfolio
```

### 2. Start the Backend
```bash
cd server
npm install
cp .env.example .env      # Fill in your Gmail credentials
npm run dev               # Starts on http://localhost:5000
```

### 3. Start the Frontend
```bash
cd client
npm install
cp .env.example .env      # Set VITE_API_BASE_URL if needed
npm run dev               # Starts on http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## ⚙️ Environment Variables

### `client/.env`
| Variable            | Default                  | Description                   |
|---------------------|--------------------------|-------------------------------|
| `VITE_API_BASE_URL` | `http://localhost:5000`  | Backend API base URL          |

### `server/.env`
| Variable        | Required | Description                                 |
|-----------------|----------|---------------------------------------------|
| `PORT`          | No       | Port the server listens on (default: 5000)  |
| `CLIENT_ORIGIN` | Yes      | Allowed CORS origin (your frontend URL)     |
| `EMAIL_USER`    | Yes      | Gmail address used to send emails           |
| `EMAIL_PASS`    | Yes      | Gmail **App Password** (not your password)  |
| `TO_EMAIL`      | No       | Recipient address (defaults to EMAIL_USER)  |

> **Gmail App Password:** Go to Google Account → Security → 2-Step Verification → App Passwords → generate a 16-character password.

---

## 📜 Available Scripts

### Frontend (`client/`)
| Command           | Description                  |
|-------------------|------------------------------|
| `npm run dev`     | Start Vite dev server        |
| `npm run build`   | Build for production         |
| `npm run preview` | Preview production build     |
| `npm run lint`    | Run ESLint                   |

### Backend (`server/`)
| Command         | Description                         |
|-----------------|-------------------------------------|
| `npm run dev`   | Start with `node --watch` (hot reload) |
| `npm start`     | Start in production mode            |

---

## 📬 Contact API Reference

`POST http://localhost:5000/send-email`

```json
{
  "name": "Subrat",
  "email": "sender@example.com",
  "message": "Hello, I'd love to connect!"
}
```

**Success:** `{ "success": true, "message": "Email sent successfully." }`  
**Error:** `{ "success": false, "error": "Please provide a valid email address." }`

---

## 🤝 Contributing

Pull requests are welcome! Please open an issue first to discuss any major changes.

---

## 📄 License

This project is licensed under the **MIT License**.

---

<p align="center">Made with ❤️ by <strong>Subrat Senapati</strong></p>

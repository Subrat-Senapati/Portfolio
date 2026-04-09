# 🎨 Portfolio Frontend — React + Vite

Modern, animated personal portfolio built with **React 19**, **Vite**, and **Framer Motion** — featuring glassmorphism aesthetics, dark/light theming, and smooth scroll-triggered animations.

---

## 📁 Project Structure

```
client/
├── public/
│   └── resume.pdf             # (optional) Resume for download
├── src/
│   ├── components/
│   │   ├── Navbar/            # Sticky navbar with active-section highlight
│   │   ├── Hero/              # Typewriter animation + CTA
│   │   ├── About/             # Skills with animated progress bars
│   │   ├── Projects/          # Cards with hover effects + live demo modals
│   │   ├── Experience/        # Timeline (work + education)
│   │   ├── Achievements/      # Highlights & awards
│   │   ├── Contact/           # Form wired to backend API
│   │   └── common/            # Shared/reusable components
│   ├── hooks/
│   │   └── useTypewriter.js   # Custom typewriter animation hook
│   ├── App.jsx                # Root component + section layout
│   ├── App.css                # Component-level styles
│   ├── index.css              # Global design system (tokens, utilities)
│   └── main.jsx               # React entry point
├── .env.example               # Environment variable template
├── vite.config.js             # Vite configuration
├── eslint.config.js           # ESLint configuration
└── package.json
```

---

## ✨ Features

| Feature | Details |
|---|---|
| 🎨 **Design** | Glassmorphism + gradient design system |
| 🌗 **Theme Toggle** | Dark / Light mode, persisted in `localStorage` |
| ✍️ **Typewriter** | Custom hook animates role titles in Hero section |
| 📊 **Skills** | Animated progress bars, scroll-triggered via Intersection Observer |
| 🗂️ **Projects** | Hover animations + in-page modal "Live Demo" previews |
| 🕐 **Timeline** | Work experience & education in a vertical timeline |
| 🏆 **Achievements** | Highlights section with icon cards |
| 📬 **Contact Form** | Sends data to backend `/send-email`; graceful error handling |
| 📄 **Resume** | Downloads `public/resume.pdf`; falls back to auto-generated `.txt` |
| 🔼 **Scroll to Top** | Floating button appears after scrolling down |
| ⏳ **Loader** | Animated intro loader on first page visit |

---

## 🛠️ Tech Stack

| Package | Version | Purpose |
|---|---|---|
| `react` | ^19.2.4 | UI library |
| `vite` | ^8.0.1 | Build tool & dev server |
| `framer-motion` | ^12.38.0 | Animations & transitions |
| `react-icons` | ^5.6.0 | Icon library |
| `react-scroll` | ^1.9.3 | Smooth scroll to sections |
| `react-intersection-observer` | ^10.0.3 | Scroll-triggered animations |

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
```

Edit `.env`:
```env
VITE_API_BASE_URL=http://localhost:5000
```

### 3. Start the dev server
```bash
npm run dev
```
Opens at **[http://localhost:5173](http://localhost:5173)**

---

## 📜 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server (HMR enabled) |
| `npm run build` | Build optimised production bundle to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint across all source files |

---

## ⚙️ Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:5000` | Base URL of the backend contact API |

> ⚠️ All Vite env variables must be prefixed with `VITE_` to be exposed to the browser.

---

## 📄 Resume Download

Place your PDF at `public/resume.pdf`.  
If the file is absent, the app automatically generates and downloads a `Subrat_Senapati_Resume.txt` fallback file.

---

## 🏗️ Production Build

```bash
npm run build     # Output goes to dist/
npm run preview   # Preview locally before deploying
```

The `dist/` folder is ready to deploy to **Vercel**, **Netlify**, or any static host.

---

> 🔗 See the [root README](../README.md) for full project setup including the backend.

# 🎨 Portfolio Frontend — React + Vite

Modern, animated personal portfolio built with **React 19**, **Vite**, and **Framer Motion** — featuring glassmorphism aesthetics, dark/light theming, and an **EmailJS**-powered contact form.

---

## 📁 Project Structure

```
client/
├── public/
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Projects/
│   │   ├── Experience/
│   │   ├── Achievements/
│   │   ├── Contact/           # EmailJS contact form
│   │   └── common/
│   ├── data/
│   │   └── portfolioData.js   # Resume-driven content
│   ├── hooks/
│   │   ├── useTypewriter.js
│   │   └── useContactForm.js  # Form validation & submit logic
│   ├── services/
│   │   └── emailService.js    # EmailJS utility
│   ├── utils/
│   │   └── validateContactForm.js
│   ├── types/
│   │   └── contact.js         # JSDoc type definitions
│   ├── App.jsx
│   └── main.jsx
├── .env.example
└── package.json
```

---

## ✨ Features

| Feature | Details |
|---------|---------|
| 🎨 **Design** | Glassmorphism + gradient design system |
| 🌗 **Theme Toggle** | Dark / Light mode, persisted in `localStorage` |
| ✍️ **Typewriter** | Animated role titles in Hero section |
| 📊 **Skills** | Categorized skill tags |
| 🗂️ **Projects** | Cards with tech stack and GitHub / Live Demo links |
| 🕐 **Experience** | Internships & education in structured cards |
| 📬 **Contact Form** | EmailJS with inline validation, honeypot, rate limiting |
| 📄 **Resume** | Direct download from `/resume.pdf` |

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure EmailJS
```bash
cp .env.example .env
```

Edit `.env`:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_CONTACT_MIN_SUBMIT_INTERVAL=30
```

See the [EmailJS setup guide](../README.md#-emailjs-contact-form-setup) in the root README for full dashboard instructions.

### 3. Start the dev server
```bash
npm run dev
```

Opens at **[http://localhost:5173](http://localhost:5173)**

---

## 📬 EmailJS Setup (Quick Reference)

### Dashboard checklist
1. **Email Services** → create service → copy **Service ID**
2. **Email Templates** → create template with variables:
   - `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`, `{{sent_at}}`
3. **Account → General** → copy **Public Key**
4. Paste all three into `client/.env`
5. Restart `npm run dev` and test the Contact form

### Template configuration

**Subject:**
```
New Portfolio Contact: {{subject}}
```

**Body:**
```
Hello Subrat,

You have received a new message from your portfolio website.

━━━━━━━━━━━━━━━━━━━━━━

Name: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

━━━━━━━━━━━━━━━━━━━━━━

Sent At: {{sent_at}}

Reply directly to this email to contact the sender.

Best Regards,
Portfolio Contact Form
```

**Params sent by the app:**
```javascript
{
  from_name: name,
  from_email: email,
  subject: subject,
  message: message,
  sent_at: new Date().toLocaleString(),
}
```

### Testing
| Step | Expected result |
|------|-----------------|
| Submit empty form | Inline errors on all fields |
| Invalid email | Email format error |
| Valid submission | Spinner → success message → form clears |
| Email inbox | Message received with all template variables |
| Resubmit within 30s | Rate-limit error message |

---

## ⚙️ Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_EMAILJS_SERVICE_ID` | Yes | EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | Yes | EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | Yes | EmailJS public key |
| `VITE_CONTACT_MIN_SUBMIT_INTERVAL` | No | Min seconds between sends (default: 30) |

> All Vite env variables must use the `VITE_` prefix to be exposed to the browser.

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🏗️ Production Build

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to **Vercel**, **Netlify**, or any static host.  
Add `VITE_EMAILJS_*` environment variables in your hosting dashboard before deploying.


# 🚀 Subrat Senapati — Personal Portfolio

A modern personal portfolio website built with **React + Vite**. The contact form sends email directly via **[EmailJS](https://www.emailjs.com/)** — no backend required.

---

## 📁 Project Structure

```
Portfolio/
└── client/          # React (Vite) frontend — UI, animations, EmailJS contact form
```

---

## ✨ Features

- ⚡ **React 19** + **Vite** with Framer Motion animations
- 🎨 Glassmorphism & gradient design, dark / light theme toggle
- 🖊️ Hero section with typewriter animation
- 📊 Categorized skills, project cards, experience & education sections
- 🏆 Achievements section
- 📬 **EmailJS contact form** — validation, honeypot, rate limiting
- 📄 Resume download from `/resume.pdf`

---

## 🛠️ Tech Stack

| Layer    | Technology                                         |
|----------|----------------------------------------------------|
| Frontend | React 19, Vite, Framer Motion, EmailJS, react-icons |
| Styling  | Vanilla CSS (glassmorphism, gradients, animations) |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ and **npm** v9+

### 1. Clone the repository
```bash
git clone https://github.com/your-username/portfolio.git
cd portfolio/client
```

### 2. Install & configure
```bash
npm install
cp .env.example .env      # Add EmailJS credentials (see below)
npm run dev               # http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📬 EmailJS Contact Form Setup

The contact form sends mail client-side via EmailJS.

### Step 1 — Create an EmailJS account
1. Sign up at [https://www.emailjs.com](https://www.emailjs.com)
2. Verify your email address

### Step 2 — Add an email service
1. Go to **Email Services** → **Add New Service**
2. Connect Gmail, Outlook, or another provider
3. Copy the **Service ID** (e.g. `service_abc123`)

### Step 3 — Create an email template
1. Go to **Email Templates** → **Create New Template**
2. Set the **Subject** field to:
   ```
   New Portfolio Contact: {{subject}}
   ```
3. Set the **Content** body to:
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
4. Use these template variables (names must match exactly):

| Variable | Description |
|----------|-------------|
| `{{from_name}}` | Sender's name |
| `{{from_email}}` | Sender's email |
| `{{subject}}` | Message subject |
| `{{message}}` | Message body |
| `{{sent_at}}` | Timestamp when the form was submitted |

The app sends these params from `emailService.js`:

```javascript
{
  from_name: name,
  from_email: email,
  subject: subject,
  message: message,
  sent_at: new Date().toLocaleString(),
}
```

5. Copy the **Template ID** (e.g. `template_xyz789`)

> **Tip:** In the template settings, set **Reply To** to `{{from_email}}` so you can reply directly to the sender.

### Step 4 — Get your Public Key
1. Go to **Account** → **General**
2. Copy the **Public Key**

### Step 5 — Configure environment variables
Create `client/.env` from the example:

```bash
cp .env.example .env
```

Add your credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_CONTACT_MIN_SUBMIT_INTERVAL=30
```

> **Note:** Vite requires the `VITE_` prefix for any variable exposed to the browser.

Restart the dev server after editing `.env`:

```bash
npm run dev
```

### Step 6 — Test the form
1. Open the Contact section on your portfolio
2. Submit with empty fields → inline validation errors appear
3. Enter an invalid email → email format error shows
4. Fill all fields and submit → success message + form reset
5. Check your inbox for the email

### Implementation files

| File | Purpose |
|------|---------|
| `client/src/services/emailService.js` | EmailJS send utility |
| `client/src/hooks/useContactForm.js` | Form state, validation, spam protection |
| `client/src/utils/validateContactForm.js` | Field validation rules |
| `client/src/components/Contact/Contact.jsx` | Contact UI |

### Security notes
- Never commit `client/.env` — it is listed in `.gitignore`
- Only the **Public Key** belongs in frontend env vars (safe for client-side use)
- Honeypot field and minimum submit interval help reduce spam

### Production deployment
Add the same `VITE_EMAILJS_*` variables in your hosting dashboard:

- **Vercel:** Project → Settings → Environment Variables
- **Netlify:** Site → Site configuration → Environment variables

Redeploy after adding them.

---

## ⚙️ Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_EMAILJS_SERVICE_ID` | Yes | EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | Yes | EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | Yes | EmailJS public key |
| `VITE_CONTACT_MIN_SUBMIT_INTERVAL` | No | Seconds between submissions (default: 30) |

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🤝 Contributing

Pull requests are welcome! Please open an issue first to discuss any major changes.

---

## 📄 License

This project is licensed under the **MIT License**.

---

<p align="center">Made with ❤️ by <strong>Subrat Senapati</strong></p>

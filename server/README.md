# ⚙️ Portfolio Backend — Node.js + Express

Secure and lightweight backend for the React portfolio contact form, handling email delivery via Gmail SMTP and Nodemailer.

---

## 📁 Project Structure

```txt
server/
├── server.js                  # Entry point
├── .env.example               # Environment variable template
└── src/
    ├── app.js                 # Express app configuration
    ├── config/
    │   └── mailer.js          # Nodemailer setup
    ├── routes/
    │   └── emailRoutes.js     # API route definitions
    ├── middleware/
    │   └── validateEmailRequest.js # Input validation
    └── controllers/
        └── emailController.js # Email sending logic
```

---

## ✨ Features

- 🔒 **Secure Endpoint:** `POST /send-email` API route
- ✅ **Input Validation:** Verifies `name`, `email`, and `message` payloads
- 🛡️ **Rate Limiting:** Protects against spam and abuse
- 🌐 **CORS Support:** Properly configured for the frontend client
- 📧 **Nodemailer:** Reliable email sending using Gmail SMTP
- 🔑 **Environment Config:** Uses `.env` for secure credential management

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
Copy the template and create a `.env` file in the `server/` directory:

```bash
cp .env.example .env
```

Edit the `.env` file:
```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
TO_EMAIL=your_email@gmail.com
```

> **Note:** `TO_EMAIL` is optional. If omitted, emails will be sent to the `EMAIL_USER` address.

### 3. Run the Server

**Development Mode (Hot Reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

The server will start at: **[http://localhost:5000](http://localhost:5000)**

---

## 🔐 Gmail App Password (Important)

If using Gmail, you must use an **App Password** (not your normal Gmail password):

1. Open your Google Account: [myaccount.google.com](https://myaccount.google.com/)
2. Navigate to **Security**
3. Enable **2-Step Verification**
4. Under Security, search for and open **App passwords**
5. Choose app: "Mail" and device: "Other" (or name it "Portfolio")
6. Generate the password and copy the 16-character string
7. Paste it into your `.env` file as `EMAIL_PASS` (without spaces)

---

## 📬 API Usage

### Endpoint
`POST /send-email`

### JSON Body
```json
{
  "name": "Subrat",
  "email": "sender@example.com",
  "message": "Hello, I want to connect."
}
```

### Success Response
```json
{
  "success": true,
  "message": "Email sent successfully."
}
```

### Error Response (Example)
```json
{
  "success": false,
  "error": "Please provide a valid email address."
}
```

---

## 🧪 Testing with Postman

1. **Method:** `POST`
2. **URL:** `http://localhost:5000/send-email`
3. **Headers:** `Content-Type: application/json`
4. **Body** (Raw JSON):
   ```json
   {
     "name": "Test User",
     "email": "test@example.com",
     "message": "Hello from Postman!"
   }
   ```
5. Click **Send**.
6. If successful, you will receive the test email in your inbox.

---

> 🔗 See the [root README](../README.md) for full project setup including the frontend.

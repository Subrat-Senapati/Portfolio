const { createTransporter } = require("../config/mailer");

async function sendEmail(req, res) {
  try {
    const { name, email, message } = req.body;
    const { EMAIL_USER, TO_EMAIL } = process.env;

    const recipient = TO_EMAIL || EMAIL_USER;
    if (!recipient) {
      return res.status(500).json({
        success: false,
        error: "Server email recipient is not configured.",
      });
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: `"Portfolio Contact Form" <${EMAIL_USER}>`,
      to: recipient,
      replyTo: email,
      subject: `📩 New Message from ${name} (Portfolio)`,
      text: [
        "You received a new message from your portfolio contact form.",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <h2>New Portfolio Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br/>")}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: "Email sent successfully.",
    });
  } catch (error) {
    console.error("Email send error:", error.message);
    return res.status(500).json({
      success: false,
      error: "Failed to send email. Please try again later.",
    });
  }
}

module.exports = { sendEmail };


const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmailRequest(req, res, next) {
  const { name, email, message } = req.body || {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string"
  ) {
    return res.status(400).json({
      success: false,
      error: "name, email, and message must be strings.",
    });
  }

  const safeName = name.trim();
  const safeEmail = email.trim().toLowerCase();
  const safeMessage = message.trim();

  if (!safeName || !safeEmail || !safeMessage) {
    return res.status(400).json({
      success: false,
      error: "All fields are required.",
    });
  }

  if (!EMAIL_REGEX.test(safeEmail)) {
    return res.status(400).json({
      success: false,
      error: "Please provide a valid email address.",
    });
  }

  if (safeName.length > 100 || safeMessage.length > 2000) {
    return res.status(400).json({
      success: false,
      error: "Input is too long.",
    });
  }

  req.body = {
    name: safeName,
    email: safeEmail,
    message: safeMessage,
  };

  return next();
}

module.exports = validateEmailRequest;


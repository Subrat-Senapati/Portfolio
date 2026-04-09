const express = require("express");
const validateEmailRequest = require("../middleware/validateEmailRequest");
const { sendEmail } = require("../controllers/emailController");

const router = express.Router();

router.post("/", validateEmailRequest, sendEmail);

module.exports = router;


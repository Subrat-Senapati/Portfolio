import emailjs from '@emailjs/browser';

/** @typedef {import('../types/contact.js').EmailTemplateParams} EmailTemplateParams */

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/**
 * @returns {boolean}
 */
export function isEmailServiceConfigured() {
  return Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);
}

/**
 * Sends a contact form email via EmailJS.
 *
 * Template variables (must match EmailJS dashboard):
 *   from_name, from_email, subject, message, sent_at
 *
 * @param {{ from_name: string, from_email: string, subject: string, message: string }} payload
 * @returns {Promise<import('@emailjs/browser').EmailJSResponseStatus>}
 */
export async function sendContactEmail(payload) {
  if (!isEmailServiceConfigured()) {
    throw new Error(
      'Email service is not configured. Add VITE_EMAILJS_* variables to your .env file.'
    );
  }

  /** @type {EmailTemplateParams} */
  const templateParams = {
    from_name: payload.from_name.trim(),
    from_email: payload.from_email.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
    sent_at: new Date().toLocaleString(),
  };

  return emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
    publicKey: PUBLIC_KEY,
  });
}

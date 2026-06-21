/** @typedef {import('../types/contact.js').ContactFormData} ContactFormData */
/** @typedef {import('../types/contact.js').ContactFormErrors} ContactFormErrors */
/** @typedef {import('../types/contact.js').ContactField} ContactField */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELD_RULES = {
  name: {
    required: 'Name is required.',
    minLength: { value: 2, message: 'Name must be at least 2 characters.' },
  },
  email: {
    required: 'Email is required.',
    pattern: { value: EMAIL_REGEX, message: 'Enter a valid email address.' },
  },
  subject: {
    required: 'Subject is required.',
    minLength: { value: 3, message: 'Subject must be at least 3 characters.' },
  },
  message: {
    required: 'Message is required.',
    minLength: { value: 10, message: 'Message must be at least 10 characters.' },
  },
};

/**
 * @param {ContactField} field
 * @param {string} value
 * @returns {string | undefined}
 */
export function validateContactField(field, value) {
  const trimmed = value.trim();
  const rules = FIELD_RULES[field];

  if (!trimmed) {
    return rules.required;
  }

  if (rules.minLength && trimmed.length < rules.minLength.value) {
    return rules.minLength.message;
  }

  if (rules.pattern && !rules.pattern.value.test(trimmed)) {
    return rules.pattern.message;
  }

  return undefined;
}

/**
 * @param {ContactFormData} data
 * @returns {ContactFormErrors}
 */
export function validateContactForm(data) {
  /** @type {ContactFormErrors} */
  const errors = {};

  /** @type {ContactField[]} */
  const fields = ['name', 'email', 'subject', 'message'];

  for (const field of fields) {
    const error = validateContactField(field, data[field]);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}

/**
 * @param {ContactFormErrors} errors
 * @returns {boolean}
 */
export function hasValidationErrors(errors) {
  return Object.keys(errors).length > 0;
}

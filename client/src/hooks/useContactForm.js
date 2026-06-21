import { useCallback, useRef, useState } from 'react';
import { sendContactEmail } from '../services/emailService';
import {
  hasValidationErrors,
  validateContactField,
  validateContactForm,
} from '../utils/validateContactForm';

/** @typedef {import('../types/contact.js').ContactFormData} ContactFormData */
/** @typedef {import('../types/contact.js').ContactFormErrors} ContactFormErrors */
/** @typedef {import('../types/contact.js').ContactField} ContactField */

const INITIAL_FORM = /** @type {ContactFormData} */ ({
  name: '',
  email: '',
  subject: '',
  message: '',
});

const MIN_SUBMIT_INTERVAL_MS =
  Number(import.meta.env.VITE_CONTACT_MIN_SUBMIT_INTERVAL || 30) * 1000;

/**
 * @typedef {'idle' | 'success' | 'error'} SubmitStatus
 */

export function useContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(/** @type {ContactFormErrors} */ ({}));
  const [touched, setTouched] = useState(/** @type {Partial<Record<ContactField, boolean>>} */ ({}));
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(/** @type {SubmitStatus} */ ('idle'));
  const [submitMessage, setSubmitMessage] = useState('');

  const lastSubmitAt = useRef(0);

  const clearStatus = useCallback(() => {
    setSubmitStatus('idle');
    setSubmitMessage('');
  }, []);

  /**
   * @param {ContactField} field
   * @param {string} value
   */
  const validateSingleField = useCallback((field, value) => {
    const error = validateContactField(field, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (error) {
        next[field] = error;
      } else {
        delete next[field];
      }
      return next;
    });
    return error;
  }, []);

  /**
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} e
   */
  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;

      if (name === 'website') {
        setHoneypot(value);
        return;
      }

      /** @type {ContactField} */
      const field = name;
      setFormData((prev) => ({ ...prev, [field]: value }));

      if (touched[field]) {
        validateSingleField(field, value);
      }

      if (submitStatus !== 'idle') {
        clearStatus();
      }
    },
    [touched, validateSingleField, submitStatus, clearStatus]
  );

  /**
   * @param {React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>} e
   */
  const handleBlur = useCallback(
    (e) => {
      const { name, value } = e.target;
      if (name === 'website') return;

      /** @type {ContactField} */
      const field = name;
      setTouched((prev) => ({ ...prev, [field]: true }));
      validateSingleField(field, value);
    },
    [validateSingleField]
  );

  /**
   * @param {React.FormEvent<HTMLFormElement>} e
   */
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      clearStatus();

      // Honeypot — silently reject bots
      if (honeypot.trim()) {
        setSubmitStatus('success');
        setSubmitMessage('Message sent successfully! I will get back to you soon.');
        setFormData(INITIAL_FORM);
        setTouched({});
        setErrors({});
        return;
      }

      const now = Date.now();
      if (lastSubmitAt.current && now - lastSubmitAt.current < MIN_SUBMIT_INTERVAL_MS) {
        setSubmitStatus('error');
        setSubmitMessage('Please wait a moment before sending another message.');
        return;
      }

      const validationErrors = validateContactForm(formData);
      setErrors(validationErrors);
      setTouched({ name: true, email: true, subject: true, message: true });

      if (hasValidationErrors(validationErrors)) {
        setSubmitStatus('error');
        setSubmitMessage('Please fix the highlighted fields before submitting.');
        return;
      }

      setIsSubmitting(true);

      try {
        await sendContactEmail({
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        });

        lastSubmitAt.current = Date.now();
        setSubmitStatus('success');
        setSubmitMessage('Message sent successfully! I will get back to you soon.');
        setFormData(INITIAL_FORM);
        setTouched({});
        setErrors({});
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Unable to send message right now.';
        setSubmitStatus('error');
        setSubmitMessage(message);
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, honeypot, clearStatus]
  );

  /**
   * @param {ContactField} field
   * @returns {string | undefined}
   */
  const getFieldError = useCallback(
    (field) => (touched[field] ? errors[field] : undefined),
    [touched, errors]
  );

  return {
    formData,
    errors,
    isSubmitting,
    submitStatus,
    submitMessage,
    handleChange,
    handleBlur,
    handleSubmit,
    getFieldError,
  };
}

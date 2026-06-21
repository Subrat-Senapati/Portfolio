import { AnimatePresence, motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAlertCircle, FiCheckCircle, FiLoader, FiMail, FiMapPin, FiPhone, FiSend, FiGithub, FiLinkedin } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';
import { useContactForm } from '../../hooks/useContactForm';
import './Contact.css';

void motion;

/** @typedef {import('../../types/contact.js').ContactField} ContactField */

const FORM_FIELDS = /** @type {{ id: ContactField, label: string, type: string, autoComplete: string, multiline?: boolean, rows?: number }[]} */ ([
  { id: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { id: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { id: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
  { id: 'message', label: 'Message', type: 'textarea', autoComplete: 'off', multiline: true, rows: 5 },
]);

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const {
    formData,
    isSubmitting,
    submitStatus,
    submitMessage,
    handleChange,
    handleBlur,
    handleSubmit,
    getFieldError,
  } = useContactForm();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <motion.div
          className="contact-header text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-description mx-auto">
            Open to internships, collaborations, and full-time opportunities. Reach out — I&apos;ll do my
            best to respond promptly.
          </p>
        </motion.div>

        <motion.div
          className="contact-container"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="contact-info glass-card">
            <h3>Let&apos;s Connect</h3>
            <p>
              Based in {personalInfo.location}. Always interested in Android, full-stack, and
              software engineering opportunities.
            </p>

            <div className="info-items">
              <div className="info-item">
                <div className="info-icon">
                  <FiMail />
                </div>
                <div className="info-content">
                  <h4>Email</h4>
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <FiPhone />
                </div>
                <div className="info-content">
                  <h4>Phone</h4>
                  <a href={personalInfo.phoneHref}>{personalInfo.phone}</a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <FiMapPin />
                </div>
                <div className="info-content">
                  <h4>Location</h4>
                  <p>{personalInfo.location}</p>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="social-icon" aria-label="Email">
                <FiMail />
              </a>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="contact-form-container glass-card">
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              {/* Honeypot — hidden from users, visible to bots */}
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  onChange={handleChange}
                />
              </div>

              {FORM_FIELDS.map((field) => {
                const error = getFieldError(field.id);
                const errorId = `${field.id}-error`;

                return (
                  <div className="form-group" key={field.id}>
                    <label className="form-label" htmlFor={field.id}>
                      {field.label}
                      <span className="form-required" aria-hidden="true">
                        *
                      </span>
                    </label>

                    {field.multiline ? (
                      <textarea
                        id={field.id}
                        name={field.id}
                        value={formData[field.id]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        rows={field.rows}
                        required
                        aria-required="true"
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? errorId : undefined}
                        className={`form-control ${error ? 'is-invalid' : ''}`}
                        placeholder={`Your ${field.label.toLowerCase()}`}
                      />
                    ) : (
                      <input
                        id={field.id}
                        type={field.type}
                        name={field.id}
                        value={formData[field.id]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        autoComplete={field.autoComplete}
                        required
                        aria-required="true"
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? errorId : undefined}
                        className={`form-control ${error ? 'is-invalid' : ''}`}
                        placeholder={`Your ${field.label.toLowerCase()}`}
                      />
                    )}

                    <AnimatePresence mode="wait">
                      {error && (
                        <motion.p
                          id={errorId}
                          className="form-error"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2 }}
                        >
                          <FiAlertCircle aria-hidden="true" />
                          {error}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <FiLoader className="submit-spinner" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message <FiSend aria-hidden="true" />
                  </>
                )}
              </button>

              <AnimatePresence>
                {submitStatus !== 'idle' && submitMessage && (
                  <motion.div
                    className={`form-status ${submitStatus === 'success' ? 'form-status-success' : 'form-status-error'}`}
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25 }}
                  >
                    {submitStatus === 'success' ? (
                      <FiCheckCircle aria-hidden="true" />
                    ) : (
                      <FiAlertCircle aria-hidden="true" />
                    )}
                    {submitMessage}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

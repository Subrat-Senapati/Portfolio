import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiMapPin, FiPhone, FiSend, FiGithub, FiLinkedin } from 'react-icons/fi';
import './Contact.css';

void motion;

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const EMAIL = 'subratsenapati392@gmail.com';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submitMessage, setSubmitMessage] = useState('');

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setSubmitMessage('');

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        message: `Subject: ${formData.subject}\n\n${formData.message}`,
      };

      const response = await fetch(`${apiBaseUrl}/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Failed to send message.');
      }

      setSubmitStatus('success');
      setSubmitMessage('Message sent successfully! I will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage(error.message || 'Unable to send message right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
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
            Currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <motion.div 
          className="contact-container"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="contact-info glass-card">
            <h3>Let's Connect</h3>
            <p>I'm always interested in hearing about new projects and opportunities.</p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon"><FiMail /></div>
                <div className="info-content">
                  <h4>Email</h4>
                  <a href="mailto:subratsenapati392@gmail.com">subratsenapati392@gmail.com</a>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><FiPhone /></div>
                <div className="info-content">
                  <h4>Phone</h4>
                  <a href="tel:+918926331810">+91 8926331810</a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><FiMapPin /></div>
                <div className="info-content">
                  <h4>Location</h4>
                  <p>Odisha, India</p>
                </div>
              </div>
            </div>

            <div className="contact-socials" style={{display: 'flex', gap: '15px', marginTop: '20px'}}>
              <a href="https://github.com/Subrat-Senapati" target="_blank" rel="noreferrer" className="social-icon">
                <FiGithub />
              </a>
              <a href="https://linkedin.com/in/subrat-senapati" target="_blank" rel="noreferrer" className="social-icon">
                <FiLinkedin />
              </a>
              <a href={`mailto:${EMAIL}`} className="social-icon" aria-label="Email">
                <FiMail />
              </a>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="contact-form-container glass-card">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name" 
                  required 
                  className="form-control"
                />
              </div>
              
              <div className="form-group">
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email" 
                  required 
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <input 
                  type="text" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject" 
                  required 
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message" 
                  rows="5" 
                  required 
                  className="form-control"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : (
                  <>
                    Send Message <FiSend />
                  </>
                )}
              </button>
              
              {submitStatus === 'success' && (
                <div className="success-message">{submitMessage}</div>
              )}
              {submitStatus === 'error' && (
                <div className="error-message">{submitMessage}</div>
              )}
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

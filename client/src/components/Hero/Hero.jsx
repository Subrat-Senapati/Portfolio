import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import { useTypewriter } from '../../hooks/useTypewriter';
import { personalInfo } from '../../data/portfolioData';
import './Hero.css';

void motion;

const Hero = () => {
  const typedRole = useTypewriter(personalInfo.roles, 100, 2000);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero-greeting">
            <span className="greeting-line"></span>
            <p>Hi, I&apos;m</p>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero-name">
            {personalInfo.name}
          </motion.h1>

          <motion.h2 variants={itemVariants} className="hero-role">
            <span className="hero-role-track">
              <span className="hero-role-ghost">{personalInfo.roles[0]}</span>
              <span className="hero-role-text">{typedRole}</span>
            </span>
          </motion.h2>

          <motion.p variants={itemVariants} className="hero-desc">
            {personalInfo.tagline}
          </motion.p>

          <motion.div variants={itemVariants} className="hero-cta">
            <a
              href={personalInfo.resumePath}
              download="Subrat_Senapati_Resume.pdf"
              className="btn btn-primary"
            >
              <FiDownload style={{ marginRight: '8px' }} /> Download Resume
            </a>
            <Link to="contact" smooth={true} duration={500} offset={-70}>
              <button type="button" className="btn btn-secondary">
                Contact Me
              </button>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-socials">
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
            <a
              href={`mailto:${personalInfo.email}`}
              className="social-icon"
              aria-label="Email"
            >
              <FiMail />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, type: 'spring' }}
        >
          <div className="hero-image-border">
            <img
              src="/profile.png"
              alt={personalInfo.name}
              className="hero-image"
              width={350}
              height={350}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="floating-badge badge-1">React</div>
          <div className="floating-badge badge-2">Kotlin</div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <Link to="about" smooth={true} duration={500} offset={-70} aria-label="Scroll to about">
          <div className="scroll-mouse">
            <div className="wheel"></div>
          </div>
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;

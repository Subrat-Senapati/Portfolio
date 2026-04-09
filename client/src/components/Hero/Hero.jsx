import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import { useTypewriter } from '../../hooks/useTypewriter';
import './Hero.css';

void motion;

const Hero = () => {
  const roles = ['Full Stack Developer', 'Android Developer'];
  const typedRole = useTypewriter(roles, 100, 2000);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  const handleDownloadResume = async () => {
    const pdfUrl = `${import.meta.env.BASE_URL}resume.pdf`;

    // If you add a real PDF to `public/resume.pdf`, this will use it.
    try {
      const res = await fetch(pdfUrl, { cache: 'no-store' });
      const contentType = res.headers.get('content-type') || '';

      if (res.ok && contentType.includes('application/pdf')) {
        const pdfBlob = await res.blob();
        const objectUrl = URL.createObjectURL(pdfBlob);
        const link = document.createElement('a');
        link.href = objectUrl;
        link.download = 'Subrat_Senapati_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(objectUrl);
        return;
      }
    } catch {
      // Fall back to generated text below.
    }

    const resumeText = [
      'Subrat Senapati',
      'Full Stack Developer & Android Developer',
      '',
      'Phone: 8926331810',
      'Email: subratsenapati392@gmail.com',
      'LinkedIn: https://linkedin.com/in/subrat-senapati',
      'GitHub: https://github.com/Subrat-Senapati',
      '',
      'EDUCATION',
      '- Silicon University (2023–2027) — B.Tech in CSE | CGPA: 9.62',
      '- Adyant Higher Secondary School (2021–2023) — 12th Marks: 87.17%',
      '- Panchayat Raj High School (2019–2021) — 10th Marks: 91.33%',
      '',
      'EXPERIENCE',
      '- Android Development Trainee, Ingenious-Tech (Jun 2025–Jul 2025)',
      '  - Developed Android apps using Kotlin and Jetpack Compose.',
      '  - Applied modern Android practices.',
      '- MERN Development Intern, Codebeat Team (Jun 2024–Jul 2024)',
      '  - Worked on full-stack development using React, Node.js, MongoDB.',
      '  - Built integrated frontend-backend modules.',
      '',
      'PROJECTS',
      '- PlannGo (Aug 2025–Oct 2025)',
      '  - Kotlin, Jetpack Compose, Firebase, Location Services',
      '  - Travel planning app with route optimization, group chat, and location-based recommendations.',
      '- Clot (Jun 2025–Jul 2025)',
      '  - Kotlin, Jetpack Compose, Retrofit, Firebase',
      '  - E-commerce app with Retrofit API integration and Firebase state management.',
      '- VeeChat (Jan 2025–Apr 2025)',
      '  - React, Node.js, Socket.io, WebRTC',
      '  - Real-time video chat with room-based communication and peer-to-peer streaming.',
      '',
      'SKILLS',
      '- Languages: Java, Python, C/C++, SQL, JavaScript, HTML, CSS, Kotlin',
      '- Frameworks: React, Node.js, Express, MongoDB, Jetpack Compose',
      '- Tools: Git, Android Studio, VS Code, Postman',
      '- Domains: Android Development, Full Stack Development, DSA',
      '',
      'ACHIEVEMENTS',
      '- Runner-up in Lead-o-Mania (GDG Event) — Ranked 2nd among 100+ participants',
    ].join('\n');

    try {
      const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Subrat_Senapati_Resume.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      // Fallback: log so it doesn't break UX.
      console.error(
        'Could not generate the resume file automatically. Add `public/resume.pdf` if you want PDF download.'
      );
    }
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
            Subrat Senapati
          </motion.h1>
          
          <motion.h2 variants={itemVariants} className="hero-role">
            <span className="hero-role-track">
              <span className="hero-role-ghost">{roles[0]}</span>
              <span className="hero-role-text">{typedRole}</span>
            </span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="hero-desc">
            I craft exceptional digital experiences, focusing on robust full-stack web applications and seamless native Android mobile solutions.
          </motion.p>
          
          <motion.div variants={itemVariants} className="hero-cta">
            <button type="button" className="btn btn-primary" onClick={handleDownloadResume}>
              <FiDownload style={{ marginRight: '8px' }} /> Download Resume
            </button>
            <Link to="contact" smooth={true} duration={500} offset={-70}>
              <button className="btn btn-secondary">Contact Me</button>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-socials">
            <a href="https://github.com/Subrat-Senapati" target="_blank" rel="noreferrer" className="social-icon">
              <FiGithub />
            </a>
            <a href="https://linkedin.com/in/subrat-senapati" target="_blank" rel="noreferrer" className="social-icon">
              <FiLinkedin />
            </a>
            <a href="mailto:subratsenapati392@gmail.com" className="social-icon">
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
            <img src="/profile.png" alt="Subrat Senapati" className="hero-image" />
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
        <Link to="about" smooth={true} duration={500} offset={-70}>
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;

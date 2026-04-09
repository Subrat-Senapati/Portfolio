import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

void motion; // Satisfy no-unused-vars (motion is used in JSX).

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const skills = [
    { name: 'Java / Kotlin / C++', level: 90 },
    { name: 'JavaScript / HTML / CSS', level: 95 },
    { name: 'React / Node.js / Express', level: 85 },
    { name: 'Jetpack Compose', level: 85 },
    { name: 'MongoDB / SQL', level: 80 },
    { name: 'Git / Postman', level: 90 },
    { name: 'Android Studio / VS Code', level: 95 },
  ];

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="about" className="section-padding">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}
        >
          <motion.div variants={variants} className="about-header text-center">
            <span className="section-label">Discover</span>
            <h2 className="section-title">About Me</h2>
          </motion.div>

          <div className="about-content">
            <motion.div variants={variants} className="about-bio glass-card">
              <h3>Professional Summary</h3>
              <p>
                As a B.Tech Computer Science student at Silicon University (CGPA: 9.62), 
                I specialize in both Full Stack Web Development and Native Android Development.
                I thrive on creating highly intuitive user experiences and building robust, scalable applications.
              </p>
              <p>
                My expertise spans the MERN stack for web platforms and Kotlin alongside Jetpack Compose for Android. 
                Whether it's building real-time video streaming apps with WebRTC, location-based Android applications 
                using Firebase, or designing scalable E-commerce architectures, I am deeply passionate about 
                leveraging modern tools to solve complex problems.
              </p>
              <p>
                Always eager to learn and constantly participating in hackathons-such as placing as a Runner-up 
                in the Lead-o-Mania GDG Event-I'm driven to build software that creates a meaningful impact.
              </p>
            </motion.div>

            <motion.div variants={variants} className="about-skills">
              <h3 className="skills-title">My Skills</h3>
              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <div className="skill-item" key={index}>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <motion.div 
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: 0.3 + (index * 0.1) }}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

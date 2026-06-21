import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { aboutSummary, skillCategories } from '../../data/portfolioData';
import './About.css';

void motion;

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="about" className="section-padding">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
        >
          <motion.div variants={variants} className="about-header text-center">
            <span className="section-label">Discover</span>
            <h2 className="section-title">About Me</h2>
          </motion.div>

          <div className="about-content">
            <motion.div variants={variants} className="about-bio glass-card">
              <h3>Professional Summary</h3>
              {aboutSummary.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            <motion.div variants={variants} className="about-skills">
              <h3 className="skills-title">Technical Skills</h3>
              <div className="skills-categories">
                {skillCategories.map((category, index) => (
                  <motion.div
                    key={category.name}
                    className="skill-category glass-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
                  >
                    <h4 className="skill-category-name">{category.name}</h4>
                    <ul className="skill-tags">
                      {category.items.map((skill) => (
                        <li key={skill} className="skill-tag">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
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

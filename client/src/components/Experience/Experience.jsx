import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiMapPin } from 'react-icons/fi';
import { workExperience, education } from '../../data/portfolioData';
import './Experience.css';

void motion;

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <motion.div
          className="experience-header text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Journey</span>
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-description mx-auto">
            Internships, training programs, and academic background at a glance.
          </p>
        </motion.div>

        <div ref={ref}>
          {/* Internships & Training */}
          <motion.div
            className="experience-block"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h3 className="experience-subtitle">
              <FiBriefcase aria-hidden="true" />
              Internships & Training
            </h3>

            <div className="experience-cards">
              {workExperience.map((item, index) => (
                <motion.article
                  key={`${item.title}-${item.date}`}
                  className="experience-card glass-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="experience-card-header">
                    <span className="experience-icon">{item.icon}</span>
                    <div className="experience-card-meta">
                      <span className="experience-date">{item.date}</span>
                      <h4 className="experience-role">{item.title}</h4>
                      <p className="experience-org">
                        {item.company}
                        <span className="experience-sep">·</span>
                        <FiMapPin aria-hidden="true" />
                        {item.location}
                      </p>
                    </div>
                  </div>

                  <p className="experience-summary">{item.summary}</p>

                  <div className="experience-highlights">
                    <p className="experience-label">Key Contributions</p>
                    <ul>
                      {item.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            className="experience-block education-block"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="experience-subtitle education-subtitle">Education</h3>

            <div className="education-grid">
              {education.map((item, index) => (
                <motion.article
                  key={`${item.degree}-${item.date}`}
                  className="education-card glass-card"
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.25 + index * 0.08 }}
                >
                  <span className="education-icon">{item.icon}</span>
                  <div className="education-content">
                    <span className="education-date">{item.date}</span>
                    <h4 className="education-degree">{item.degree}</h4>
                    <p className="education-institution">{item.institution}</p>
                    <p className="education-location">
                      <FiMapPin aria-hidden="true" />
                      {item.location}
                    </p>
                  </div>
                  <span className="education-score">{item.score}</span>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { achievements } from '../../data/portfolioData';
import './Achievements.css';

void motion;

const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="achievements" className="section-padding achievements-section">
      <div className="container">
        <motion.div
          ref={ref}
          className="achievements-header text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">Highlights</span>
          <h2 className="section-title">Achievements</h2>
          <p className="section-description mx-auto">
            Competitive milestones that reflect problem-solving ability, technical depth, and consistency.
          </p>
        </motion.div>

        <motion.div
          className="achievements-grid"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          {achievements.map((achievement) => (
            <motion.div
              key={achievement.title}
              className="achievement-card glass-card"
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="achievement-icon">{achievement.icon}</div>
              <span className="achievement-date">{achievement.date}</span>
              <h3 className="achievement-title">{achievement.title}</h3>
              <p className="achievement-subtitle">{achievement.subtitle}</p>
              <p className="achievement-detail">{achievement.detail}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;

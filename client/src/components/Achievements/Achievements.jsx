import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Achievements.css';

void motion;

const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const achievements = [
    {
      icon: '🏆',
      title: 'Lead-o-Mania Runner-up',
      subtitle: 'GDG event out of 100+ participants',
      detail:
        'Recognized for strong technical problem-solving, presentation, and implementation quality under competitive time constraints.',
    },
    {
      icon: '🥈',
      title: 'Ranked 2nd Overall',
      subtitle: 'Among 100+ participants',
      detail:
        'Achieved top placement by combining structured reasoning, clean architecture, and user-focused design decisions.',
    },
  ];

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
            A quick snapshot of milestones that demonstrate impact, consistency, and technical depth.
          </p>
        </motion.div>

        <motion.div
          className="achievements-grid"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          {achievements.map((a, idx) => (
            <motion.div
              key={idx}
              className="achievement-card glass-card"
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              whileHover={{ y: -8 }}
            >
              <div className="achievement-icon">{a.icon}</div>
              <h3 className="achievement-title">{a.title}</h3>
              <p className="achievement-subtitle">{a.subtitle}</p>
              <p className="achievement-detail">{a.detail}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;


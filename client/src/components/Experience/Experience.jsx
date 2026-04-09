import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Experience.css';

void motion;

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const timelineData = [
    {
      type: 'Experience',
      title: 'Android Development Trainee',
      company: 'Ingenious-Tech',
      date: 'Jun 2025 - Jul 2025',
      description:
        'Built Android apps using Kotlin and Jetpack Compose. Applied modern native Android development practices.',
      icon: '💼'
    },
    {
      type: 'Experience',
      title: 'MERN Development Intern',
      company: 'Codebeat Team',
      date: 'Jun 2024 - Jul 2024',
      description:
        'Worked on full-stack development using React, Node.js, and MongoDB. Built integrated frontend-backend modules.',
      icon: '💻'
    },
    {
      type: 'Education',
      title: 'B.Tech in CSE (CGPA: 9.62)',
      company: 'Silicon University',
      date: '2023 - 2027',
      description:
        'B.Tech in Computer Science and Engineering. Consistent academic performance with CGPA 9.62.',
      icon: '🎓'
    },
    {
      type: 'Education',
      title: 'Higher Secondary (87.17%)',
      company: 'Adyant Higher Secondary School',
      date: '2021 - 2023',
      description: 'Completed 12th grade with 87.17% marks in Science stream.',
      icon: '🏫'
    },
    {
      type: 'Education',
      title: 'High School (91.33%)',
      company: 'Panchayat Raj High School',
      date: '2019 - 2021',
      description: 'Completed 10th grade with 91.33% marks.',
      icon: '🎒'
    }
  ];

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
        </motion.div>

        <div className="timeline-container" ref={ref}>
          <div className="timeline-line"></div>
          
          {timelineData.map((item, index) => (
            <motion.div 
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="timeline-dot">
                <span className="timeline-icon">{item.icon}</span>
              </div>
              
              <div className="timeline-content glass-card">
                <span className="timeline-date">{item.date}</span>
                <span
                  className={`timeline-type-pill ${
                    item.type === 'Experience' ? 'type-experience' : 'type-education'
                  }`}
                >
                  {item.type}
                </span>
                <h3 className="timeline-title">{item.title}</h3>
                <h4 className="timeline-company">{item.company}</h4>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

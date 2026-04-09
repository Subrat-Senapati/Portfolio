import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import './Projects.css';

void motion;

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  const projects = [
    {
      title: 'PlannGo',
      description: 'Travel planning app with route optimization, real-time group chat among users, and personalized location-based recommendations.',
      tech: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Maps API'],
      github: 'https://github.com/Subrat-Senapati',
      highlights: [
        'Optimized routes for smarter travel planning.',
        'Real-time group chat for travel companions.',
        'Location-based recommendations using live location services.',
      ],
    },
    {
      title: 'Clot',
      description: 'Scalable E-commerce Android application with remote API integration via Retrofit. Includes Firebase database real-time sync & state management.',
      tech: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'Firebase'],
      github: 'https://github.com/Subrat-Senapati',
      highlights: [
        'Secure API integration using Retrofit.',
        'Firebase-backed state sync for a smooth shopping flow.',
        'Production-ready UI patterns using Jetpack Compose.',
      ],
    },
    {
      title: 'VeeChat',
      description: 'Real-time video chat web application utilizing peer-to-peer video streaming and a secure room-based communication system.',
      tech: ['React', 'Node.js', 'Socket.io', 'WebRTC'],
      github: 'https://github.com/Subrat-Senapati',
      highlights: [
        'Room-based architecture for focused video sessions.',
        'Peer-to-peer streaming via WebRTC.',
        'Socket.io powered real-time coordination.',
      ],
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const codeVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <motion.div
          className="projects-header text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">My Projects</h2>
        </motion.div>

        <motion.div 
          className="projects-grid"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {projects.map((project, index) => (
            <motion.div 
              className="project-card glass-card" 
              key={index}
              variants={codeVariants}
            >
              <div className="project-content">
                <div className="project-top">
                  <div className="folder-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="feather feather-folder">
                      <title>Folder</title>
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </div>
                  <span className="project-kicker">Featured Project</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <div className="project-desc">
                  <p>{project.description}</p>
                </div>
              </div>
              <ul className="project-tech-list">
                {project.tech.map((tech, i) => (
                  <li key={i}>{tech}</li>
                ))}
              </ul>
              <div className="project-buttons">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn project-btn-github"
                >
                  <FiGithub /> GitHub
                </a>
                <button
                  type="button"
                  className="project-btn project-btn-demo"
                  onClick={() => setActiveProject(project)}
                >
                  <FiExternalLink /> Live Demo
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <AnimatePresence>
          {activeProject && (
            <motion.div
              className="project-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setActiveProject(null)}
            >
              <motion.div
                className="project-modal glass-card"
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.98 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="project-modal-header">
                  <div>
                    <div className="project-modal-kicker">Live Preview</div>
                    <h3 className="project-modal-title">{activeProject.title}</h3>
                  </div>
                  <button
                    type="button"
                    className="project-modal-close"
                    aria-label="Close preview"
                    onClick={() => setActiveProject(null)}
                  >
                    ✕
                  </button>
                </div>

                <p className="project-modal-desc">{activeProject.description}</p>

                <div className="project-modal-tech">
                  {activeProject.tech.map((t) => (
                    <span key={t} className="project-modal-pill">
                      {t}
                    </span>
                  ))}
                </div>

                <ul className="project-modal-highlights">
                  {activeProject.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>

                <div className="project-modal-actions">
                  <a
                    className="project-btn project-btn-github"
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FiGithub /> GitHub
                  </a>
                  <button
                    type="button"
                    className="project-btn project-btn-demo"
                    onClick={() => setActiveProject(null)}
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;

import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { animateScroll as scroll } from 'react-scroll';
import { FiArrowUp } from 'react-icons/fi';
import Navbar from './components/Navbar/Navbar';
import CustomCursor from './components/common/CustomCursor';
import './App.css';

const Hero = lazy(() => import('./components/Hero/Hero'));
const About = lazy(() => import('./components/About/About'));
const Projects = lazy(() => import('./components/Projects/Projects'));
const Experience = lazy(() => import('./components/Experience/Experience'));
const Achievements = lazy(() => import('./components/Achievements/Achievements'));
const Contact = lazy(() => import('./components/Contact/Contact'));

function App() {
  const [loading, setLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Simulate loader animation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    scroll.scrollToTop({ duration: 500, smooth: true });
  };

  return (
    <div className="app">
      <AnimatePresence>
        {loading && (
          <Motion.div 
            className="loader-container"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Motion.div 
              className="loader"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
            ></Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <>
          {/* Background glow effects */}
          <div className="bg-glow glow-1"></div>
          <div className="bg-glow glow-2"></div>

          <CustomCursor />
          <Navbar />

          <Motion.main
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <Suspense fallback={null}>
              <Hero />
              <About />
              <Projects />
              <Experience />
              <Achievements />
              <Contact />
            </Suspense>
          </Motion.main>
          <footer className="footer">
            <p>© {new Date().getFullYear()} Subrat Senapati. All rights reserved.</p>
          </footer>

          {/* Scroll to Top Button */}
          <AnimatePresence>
            {showScrollTop && (
              <Motion.button 
                className="scroll-to-top"
                onClick={scrollToTop}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiArrowUp />
              </Motion.button>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}

export default App;

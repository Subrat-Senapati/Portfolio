import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiMoon, FiSun } from 'react-icons/fi';

const THEME_KEY = 'theme';

void motion;

export default function ThemeToggle({ className = '' }) {
  const getInitialTheme = () => {
    try {
      const stored = window.localStorage.getItem(THEME_KEY);
      if (stored === 'light' || stored === 'dark') return stored;
      const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches;
      return prefersDark ? 'dark' : 'light';
    } catch {
      return 'dark';
    }
  };

  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors (private mode / blocked cookies)
    }
  }, [theme]);

  const nextTheme = useMemo(() => (theme === 'dark' ? 'light' : 'dark'), [theme]);

  return (
    <motion.button
      type="button"
      className={`theme-toggle ${className}`}
      aria-label={`Switch to ${nextTheme} theme`}
      onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {theme === 'dark' ? <FiSun /> : <FiMoon />}
    </motion.button>
  );
}


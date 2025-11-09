import { useState } from 'react';
import { motion } from 'framer-motion';
import TeacherDashboard from '../components/TeacherDashboard';

function TeacherPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-6 right-6 z-50 p-4 bg-white dark:bg-gray-800 rounded-full shadow-lg text-2xl"
      >
        {darkMode ? '☀️' : '🌙'}
      </motion.button>

      <TeacherDashboard darkMode={darkMode} />
    </div>
  );
}

export default TeacherPage;

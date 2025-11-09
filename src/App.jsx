import { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from './components/Hero';
import TeacherMessage from './components/TeacherMessage';
import MemoriesGallery from './components/MemoriesGallery';
import MessageWall from './components/MessageWall';
import QuoteSection from './components/QuoteSection';
import FarewellSection from './components/FarewellSection';
import TeacherNoteSection from './components/TeacherNoteSection';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark' : ''}>
      {/* Dark mode toggle */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-6 right-6 z-50 p-4 bg-white dark:bg-gray-800 rounded-full shadow-lg text-2xl"
      >
        {darkMode ? '☀️' : '🌙'}
      </motion.button>

      <Hero darkMode={darkMode} />
      <TeacherMessage darkMode={darkMode} />
      <MemoriesGallery darkMode={darkMode} />
      <QuoteSection darkMode={darkMode} />
      <MessageWall darkMode={darkMode} />
      <FarewellSection darkMode={darkMode} />
      <TeacherNoteSection darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;

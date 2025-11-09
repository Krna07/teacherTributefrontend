import { motion } from 'framer-motion';

function Hero({ darkMode }) {
  return (
    <section className={`min-h-screen flex items-center justify-center relative overflow-hidden ${
      darkMode ? 'bg-gray-900' : 'gradient-pastel'
    }`}>
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 text-6xl opacity-20"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          📚
        </motion.div>
        <motion.div
          className="absolute top-40 right-20 text-5xl opacity-20"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ✨
        </motion.div>
        <motion.div
          className="absolute bottom-40 left-20 text-6xl opacity-20"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        >
          💝
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-40 text-5xl opacity-20"
          animate={{ y: [0, 25, 0] }}
          transition={{ duration: 4.5, repeat: Infinity }}
        >
          🌟
        </motion.div>
      </div>

      <div className="text-center z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <div className="w-64 h-64 mx-auto mb-8 rounded-full bg-white shadow-2xl overflow-hidden border-8 border-purple-200">
            <img 
              src="/images/image.png" 
              alt="Our beloved teacher"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className={`font-dancing text-6xl md:text-8xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-purple-900'
          }`}
        >
          Dear Sir,
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className={`font-playfair text-3xl md:text-5xl mb-8 ${
            darkMode ? 'text-purple-300' : 'text-purple-800'
          }`}
        >
          You'll Always Be Remembered
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className={`text-xl md:text-2xl font-light ${
            darkMode ? 'text-gray-300' : 'text-purple-700'
          }`}
        >
          From your students of 2025, with love and gratitude ❤️
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12"
        >
          <button className="px-8 py-4 bg-white text-purple-700 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
            Scroll to explore our tribute ↓
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;

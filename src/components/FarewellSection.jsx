import { motion } from 'framer-motion';
import { useState } from 'react';

function FarewellSection({ darkMode }) {
  const [showConfetti, setShowConfetti] = useState(false);

  const handlePlayMusic = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  return (
    <section className={`py-20 px-4 relative overflow-hidden ${
      darkMode ? 'bg-gray-900' : 'gradient-pastel'
    }`}>
      {/* Confetti effect */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                y: -20, 
                x: Math.random() * window.innerWidth,
                opacity: 1 
              }}
              animate={{ 
                y: window.innerHeight + 20,
                rotate: Math.random() * 360,
                opacity: 0
              }}
              transition={{ 
                duration: Math.random() * 2 + 2,
                ease: "linear"
              }}
              className="absolute text-3xl"
            >
              {['🎉', '✨', '💝', '🌟', '❤️'][Math.floor(Math.random() * 5)]}
            </motion.div>
          ))}
        </div>
      )}

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className={`${
            darkMode ? 'bg-gray-800' : 'bg-white'
          } rounded-3xl shadow-2xl p-12 md:p-16`}
        >
          <div className="text-6xl mb-6">🎓</div>
          
          <h2 className={`font-playfair text-4xl md:text-5xl mb-8 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            A Heartfelt Farewell
          </h2>

          <div className={`text-lg md:text-xl leading-relaxed space-y-6 ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            <p>
              Dear Sir, as you embark on this new journey, we want you to know that your impact on our lives goes far beyond the classroom walls.
            </p>
            <p>
              You didn't just teach us subjects; you taught us how to think, how to question, and how to grow. Your patience, wisdom, and dedication have shaped us into better individuals.
            </p>
            <p>
              Though you're leaving this campus, you'll forever remain in our hearts. The lessons you've taught us will guide us throughout our lives.
            </p>
            <p className="font-semibold text-2xl text-purple-600">
              Thank you for everything. We wish you all the success and happiness in the world! 🌟
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePlayMusic}
            className="mt-12 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
          >
            🎵 Celebrate with Music
          </motion.button>

          <div className="mt-12 flex justify-center gap-4 text-4xl">
            <motion.span animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 1, repeat: Infinity }}>
              👋
            </motion.span>
            <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }}>
              ❤️
            </motion.span>
            <motion.span animate={{ rotate: [0, -10, 10, 0] }} transition={{ duration: 1, repeat: Infinity }}>
              🙏
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default FarewellSection;

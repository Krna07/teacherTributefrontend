import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { quotes } from '../data/content';

function QuoteSection({ darkMode }) {
  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={`py-20 px-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          key={currentQuote}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="text-8xl text-purple-300 opacity-30 absolute -top-8 left-0">"</div>
          <p className={`font-playfair text-3xl md:text-4xl italic mb-8 relative z-10 ${
            darkMode ? 'text-purple-300' : 'text-purple-900'
          }`}>
            {quotes[currentQuote]}
          </p>
          <div className="text-8xl text-purple-300 opacity-30 absolute -bottom-8 right-0">"</div>
        </motion.div>

        <div className="flex justify-center gap-2 mt-12">
          {quotes.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuote(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentQuote 
                  ? 'bg-purple-600 w-8' 
                  : darkMode ? 'bg-gray-600' : 'bg-purple-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default QuoteSection;

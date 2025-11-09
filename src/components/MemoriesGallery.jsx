import { motion } from 'framer-motion';
import { memories } from '../data/content';

function MemoriesGallery({ darkMode }) {
  return (
    <section className={`py-20 px-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`font-playfair text-5xl md:text-6xl text-center mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          Cherished Memories
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={`text-center text-xl mb-16 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          Moments we'll treasure forever
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {memories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className={`rounded-2xl overflow-hidden shadow-xl ${
                darkMode ? 'bg-gray-700' : 'bg-gradient-to-br from-purple-100 to-pink-100'
              }`}
            >
              <div className="relative group">
                <img 
                  src={memory.image} 
                  alt={memory.caption}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                  <p className="text-white text-2xl font-playfair opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {memory.caption}
                  </p>
                </div>
              </div>
              <div className={`p-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                <p className="text-center font-semibold text-lg">{memory.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MemoriesGallery;

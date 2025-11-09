import { motion } from 'framer-motion';

function Footer({ darkMode }) {
  return (
    <footer className={`py-16 px-4 ${darkMode ? 'bg-gray-800' : 'bg-gradient-to-br from-purple-900 to-indigo-900'} text-white`}>
      <div className="max-w-7xl mx-auto">
        {/* Main Tribute Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-6xl mb-6"
          >
            🌟
          </motion.div>

          <h2 className="font-playfair text-4xl md:text-5xl mb-6">
            A Tribute to Mr. Yasir Sir
          </h2>

          <div className="max-w-3xl mx-auto">
            <p className="text-xl md:text-2xl mb-4 font-light leading-relaxed">
              From <span className="font-semibold text-yellow-300">Tushar</span> and All Students
            </p>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 text-lg opacity-90 leading-relaxed"
            >
              <p className="mb-4">
                Your wisdom, patience, and dedication have left an indelible mark on our lives.
              </p>
              <p>
                This tribute is a small token of our immense gratitude and respect.
              </p>
            </motion.div>
          </div>

          <div className="flex justify-center gap-6 text-4xl mt-10">
            <motion.span 
              whileHover={{ scale: 1.3, rotate: 10 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0 }}
            >
              📚
            </motion.span>
            <motion.span 
              whileHover={{ scale: 1.3, rotate: -10 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            >
              ✨
            </motion.span>
            <motion.span 
              whileHover={{ scale: 1.3, rotate: 10 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
            >
              🎓
            </motion.span>
            <motion.span 
              whileHover={{ scale: 1.3, rotate: -10 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
            >
              💝
            </motion.span>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-white border-opacity-20 my-8"></div>

        {/* Footer Credits */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center space-y-3"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-3xl mb-4"
          >
            ❤️
          </motion.div>
          
          <p className="text-lg font-playfair">
            Created with love and gratitude
          </p>
          
          <p className="text-base opacity-80">
            By your students of 2025
          </p>

          <div className="pt-6 text-sm opacity-60">
            <p>This tribute will remain in our hearts forever</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;

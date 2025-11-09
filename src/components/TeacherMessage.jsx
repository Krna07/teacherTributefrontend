import { motion } from 'framer-motion';

function TeacherMessage({ darkMode }) {
  return (
    <section className={`py-20 px-4 ${
      darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-purple-50'
    }`}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Decorative quote marks */}
          <div className="absolute -top-8 -left-4 text-8xl text-purple-300 opacity-30 font-serif">"</div>
          
          <div className={`${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'
          } rounded-3xl shadow-2xl p-8 md:p-12 border-4 border-purple-200 relative overflow-hidden`}>
            
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-100 rounded-full opacity-20 -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-100 rounded-full opacity-20 -ml-16 -mb-16"></div>
            
            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring" }}
                className="flex justify-center mb-6"
              >
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                  📝 Message from Sir
                </div>
              </motion.div>

              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className={`font-playfair text-2xl md:text-3xl mb-6 text-center ${
                  darkMode ? 'text-purple-300' : 'text-purple-900'
                }`}
              >
                Dear Students,
              </motion.h3>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className={`text-lg md:text-xl leading-relaxed text-center italic ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                I am going home now, so this is my final goodbye. It was a pleasure to teach you all. 
                I wish you a very bright and successful future. Keep working hard and take care of yourselves.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
                className="mt-8 text-center"
              >
                <p className={`font-playfair text-xl ${
                  darkMode ? 'text-purple-400' : 'text-purple-700'
                }`}>
                  — With love and best wishes
                </p>
              </motion.div>

              {/* Decorative hearts */}
              <div className="flex justify-center gap-4 mt-8 text-3xl">
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                >
                  💙
                </motion.span>
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                >
                  💜
                </motion.span>
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                >
                  💖
                </motion.span>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-4 text-8xl text-purple-300 opacity-30 font-serif">"</div>
        </motion.div>
      </div>
    </section>
  );
}

export default TeacherMessage;

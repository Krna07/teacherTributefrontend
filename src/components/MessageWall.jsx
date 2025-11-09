import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { messageAPI } from '../services/api';

function MessageCard({ _id, studentName, message, color, teacherReply, hasReply, index, darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.05, rotate: 1 }}
      className={`${darkMode ? 'bg-gray-700' : color} p-6 rounded-2xl shadow-lg relative`}
    >
      <div className="absolute -top-4 -left-4 text-6xl opacity-20">💌</div>
      <h3 className={`font-semibold text-xl mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
        {studentName}
      </h3>
      <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed italic`}>
        "{message}"
      </p>
      
      {hasReply && teacherReply && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className={`mt-4 pt-4 border-t ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}
        >
          <p className={`text-sm font-semibold mb-2 ${darkMode ? 'text-purple-300' : 'text-purple-700'}`}>
            💬 Sir's Reply:
          </p>
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm leading-relaxed`}>
            "{teacherReply}"
          </p>
        </motion.div>
      )}
      
      <div className="mt-4 flex justify-end">
        <span className="text-2xl">❤️</span>
      </div>
    </motion.div>
  );
}

function MessageWall({ darkMode }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMessages();
    // Poll for new replies every 5 seconds
    const interval = setInterval(loadMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadMessages = async () => {
    try {
      const data = await messageAPI.getAll();
      if (data && data.length > 0) {
        setMessages(data);
      } else {
        // Use fallback data from content.js if backend returns empty
        const { messages: fallbackMessages } = await import('../data/content');
        setMessages(fallbackMessages);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading messages:', error);
      // Use fallback data if backend is not available
      const { messages: fallbackMessages } = await import('../data/content');
      setMessages(fallbackMessages);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className={`py-20 px-4 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 to-pink-50'}`}>
        <div className="text-center">
          <p className={darkMode ? 'text-white' : 'text-gray-900'}>Loading messages...</p>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-20 px-4 ${
      darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 to-pink-50'
    }`}>
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`font-playfair text-5xl md:text-6xl text-center mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          Messages from Your Students
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={`text-center text-xl mb-16 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          Words from the heart
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {messages.map((msg, index) => (
            <MessageCard 
              key={msg._id} 
              {...msg} 
              index={index}
              darkMode={darkMode}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default MessageWall;

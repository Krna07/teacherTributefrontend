import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { teacherNoteAPI } from '../services/api';
import Notification from './Notification';

function TeacherNoteSection({ darkMode }) {
  const [notes, setNotes] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [code, setCode] = useState('');
  const [showCodeInput, setShowCodeInput] = useState(false);
  const [notification, setNotification] = useState({ message: '', type: '' });

  useEffect(() => {
    loadNotes();
    // Poll for updates every 5 seconds
    const interval = setInterval(loadNotes, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadNotes = async () => {
    try {
      const data = await teacherNoteAPI.get();
      if (data && Array.isArray(data)) {
        setNotes(data);
      }
    } catch (error) {
      console.error('Error loading teacher notes:', error);
    }
  };

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification({ message: '', type: '' });
    }, 3000);
  };

  const handleVerifyCode = (e) => {
    e.preventDefault();
    if (code === '1729') {
      setIsVerified(true);
      setShowCodeInput(false);
      showNotification('Verified! Welcome, Mr. Yasir Sir!', 'success');
    } else {
      showNotification('Invalid code. Please try again.', 'error');
      setCode('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isVerified) {
      showNotification('Please verify your code first!', 'error');
      return;
    }

    if (!inputText.trim()) {
      showNotification('Please write a message first!', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      await teacherNoteAPI.create({ message: inputText });
      showNotification('Message saved successfully!', 'success');
      setInputText('');
      await loadNotes(); // Reload all notes immediately
    } catch (error) {
      console.error('Error saving note:', error);
      showNotification('Failed to save message. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Notification 
        message={notification.message} 
        type={notification.type}
        onClose={() => setNotification({ message: '', type: '' })}
      />
      
      <section className={`py-20 px-4 ${
        darkMode ? 'bg-gray-800' : 'bg-gradient-to-br from-blue-50 to-purple-50'
      }`}>
        <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`font-playfair text-4xl md:text-5xl text-center mb-12 ${
            darkMode ? 'text-white' : 'text-purple-900'
          }`}
        >
          Messages from Sir 💌
        </motion.h2>

        {/* Display all notes */}
        {notes.length > 0 ? (
          <div className="space-y-6 mb-8">
            {notes.map((note, index) => (
              <motion.div
                key={note._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`${
                  darkMode ? 'bg-gray-700' : 'bg-white'
                } rounded-2xl shadow-2xl p-8 border-4 border-purple-300`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-purple-400 shadow-lg flex-shrink-0">
                    <img 
                      src="/images/image.png" 
                      alt="Mr. Yasir"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className={`text-2xl font-bold ${
                    darkMode ? 'text-purple-300' : 'text-purple-900'
                  }`}>
                    {note.teacherName || 'Mr. Yasir'}
                  </h3>
                </div>
                <p className={`text-lg leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {note.message}
                </p>
                <p className={`text-sm mt-4 ${
                  darkMode ? 'text-gray-500' : 'text-gray-500'
                }`}>
                  Posted on {new Date(note.createdAt).toLocaleDateString()} at {new Date(note.createdAt).toLocaleTimeString()}
                </p>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-center py-12 mb-8 ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            <p className="text-xl">No messages from Sir yet...</p>
          </motion.div>
        )}

        {/* Input form for teacher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`${
            darkMode ? 'bg-gray-700' : 'bg-white'
          } rounded-2xl shadow-xl p-8`}
        >
          {!isVerified ? (
            <>
              <h3 className={`text-xl font-semibold mb-4 text-center ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                🔒 Teacher Access Only
              </h3>
              
              {!showCodeInput ? (
                <div className="text-center">
                  <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    This section is reserved for Mr. Yasir Sir
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowCodeInput(true)}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:from-purple-700 hover:to-pink-700 transition-all"
                  >
                    Enter Access Code 🔑
                  </motion.button>
                </div>
              ) : (
                <form onSubmit={handleVerifyCode} className="space-y-4">
                  <div>
                    <label className={`block mb-2 font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      Enter your access code:
                    </label>
                    <input
                      type="password"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="Enter code..."
                      className={`w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-center text-2xl tracking-widest ${
                        darkMode 
                          ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400' 
                          : 'bg-gray-50 border-purple-300 text-gray-900'
                      }`}
                      autoFocus
                    />
                  </div>
                  <div className="flex gap-3">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:from-purple-700 hover:to-pink-700 transition-all"
                    >
                      Verify ✓
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={() => {
                        setShowCodeInput(false);
                        setCode('');
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`px-6 py-3 rounded-xl font-semibold ${
                        darkMode 
                          ? 'bg-gray-600 text-white hover:bg-gray-500' 
                          : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                      }`}
                    >
                      Cancel
                    </motion.button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-xl font-semibold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  ✍️ Write a message for your students:
                </h3>
                <span className="text-green-500 text-sm font-semibold">✓ Verified</span>
              </div>
              
              <form onSubmit={handleSubmit}>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type your message here..."
                  className={`w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                    darkMode 
                      ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400' 
                      : 'bg-gray-50 border-purple-300 text-gray-900'
                  }`}
                  rows="5"
                />
                
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-4 w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'Saving...' : 'Post Message 📤'}
                </motion.button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </section>
    </>
  );
}

export default TeacherNoteSection;

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { messageAPI } from '../services/api';

function TeacherDashboard({ darkMode }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyTexts, setReplyTexts] = useState({});

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      const data = await messageAPI.getAll();
      setMessages(data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading messages:', error);
      setLoading(false);
    }
  };

  const handleReplyChange = (messageId, text) => {
    setReplyTexts({ ...replyTexts, [messageId]: text });
  };

  const sendReply = async (messageId) => {
    const replyText = replyTexts[messageId];
    
    if (!replyText || !replyText.trim()) {
      alert('Please write a reply first!');
      return;
    }

    try {
      await messageAPI.addReply(messageId, replyText);
      alert('Reply sent successfully! ✅');
      loadMessages();
      setReplyTexts({ ...replyTexts, [messageId]: '' });
    } catch (error) {
      console.error('Error sending reply:', error);
      alert('Failed to send reply. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 to-pink-50'
      }`}>
        <p className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Loading messages...
        </p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen py-12 px-4 ${
      darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 to-pink-50'
    }`}>
      <div className="max-w-6xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className={`font-playfair text-5xl md:text-6xl mb-4 ${
            darkMode ? 'text-white' : 'text-purple-900'
          }`}>
            Welcome, Mr. Yasir Sir! 🌟
          </h1>
          <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-700'}`}>
            View and reply to your students' heartfelt messages
          </p>
        </motion.header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {messages.map((msg, index) => (
            <motion.div
              key={msg._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`${
                darkMode ? 'bg-gray-800' : 'bg-white'
              } rounded-2xl shadow-xl p-6`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-2xl font-bold ${
                  darkMode ? 'text-purple-300' : 'text-purple-900'
                }`}>
                  {msg.studentName}
                </h3>
                <span className="text-3xl">💌</span>
              </div>

              <div className={`${
                darkMode ? 'bg-gray-700' : 'bg-purple-50'
              } rounded-lg p-4 mb-4`}>
                <p className={`italic ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  "{msg.message}"
                </p>
              </div>

              {msg.hasReply && (
                <div className={`${
                  darkMode ? 'bg-green-900 bg-opacity-30' : 'bg-green-50'
                } rounded-lg p-4 mb-4`}>
                  <p className={`text-sm font-semibold mb-2 ${
                    darkMode ? 'text-green-300' : 'text-green-700'
                  }`}>
                    ✅ Your Reply:
                  </p>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-800'}>
                    "{msg.teacherReply}"
                  </p>
                </div>
              )}

              <div className="mt-4">
                <textarea
                  value={replyTexts[msg._id] || msg.teacherReply || ''}
                  onChange={(e) => handleReplyChange(msg._id, e.target.value)}
                  placeholder="Write your reply here..."
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-purple-300 text-gray-900'
                  }`}
                  rows="3"
                />
                <button
                  onClick={() => sendReply(msg._id)}
                  className="mt-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all font-semibold"
                >
                  {msg.hasReply ? 'Update Reply' : 'Send Reply'} ✉️
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {messages.length === 0 && (
          <div className="text-center py-12">
            <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              No messages yet. Students will see this page once they send messages.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TeacherDashboard;

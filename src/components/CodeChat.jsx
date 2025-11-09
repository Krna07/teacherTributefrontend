import { useState } from 'react';
import './CodeChat.css';

function CodeChat({ messages, onSendMessage }) {
  const [input, setInput] = useState('');
  const [sender, setSender] = useState('student');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input, sender);
      setInput('');
    }
  };

  return (
    <div className="code-chat">
      <div className="chat-header">
        <h3>{'// Collaboration Console'}</h3>
        <div className="sender-toggle">
          <button 
            className={sender === 'student' ? 'active' : ''}
            onClick={() => setSender('student')}
          >
            Student
          </button>
          <button 
            className={sender === 'teacher' ? 'active' : ''}
            onClick={() => setSender('teacher')}
          >
            Teacher
          </button>
        </div>
      </div>

      <div className="messages">
        {messages.length === 0 ? (
          <div className="empty-state">
            <p>{'// No messages yet...'}</p>
            <p>{'// Start the conversation!'}</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              <div className="message-header">
                <span className="sender-label">
                  {msg.sender === 'student' ? '👨‍💻 Student' : '👩‍🏫 Teacher'}
                </span>
                <span className="timestamp">
                  {msg.timestamp.toLocaleTimeString()}
                </span>
              </div>
              <div className="message-body">
                {msg.text}
              </div>
            </div>
          ))
        )}
      </div>

      <form className="chat-input" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`// Type as ${sender}...`}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default CodeChat;

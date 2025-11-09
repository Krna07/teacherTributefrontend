const API_URL = 'https://teacher-tribute.vercel.app/api';

export const messageAPI = {
  // Get all messages
  getAll: async () => {
    try {
      const response = await fetch(`${API_URL}/messages`);
      if (!response.ok) throw new Error('Failed to fetch messages');
      return response.json();
    } catch (error) {
      console.error('API Error:', error);
      // Return fallback data if backend is not running
      return [];
    }
  },

  // Add new message
  create: async (messageData) => {
    try {
      const response = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messageData)
      });
      if (!response.ok) throw new Error('Failed to create message');
      return response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },

  // Teacher reply
  addReply: async (messageId, reply) => {
    try {
      const response = await fetch(`${API_URL}/messages/${messageId}/reply`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teacherReply: reply })
      });
      if (!response.ok) throw new Error('Failed to add reply');
      return response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
};

export const memoryAPI = {
  // Get all memories
  getAll: async () => {
    try {
      const response = await fetch(`${API_URL}/memories`);
      if (!response.ok) throw new Error('Failed to fetch memories');
      return response.json();
    } catch (error) {
      console.error('API Error:', error);
      return [];
    }
  },

  // Add new memory
  create: async (memoryData) => {
    try {
      const response = await fetch(`${API_URL}/memories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(memoryData)
      });
      if (!response.ok) throw new Error('Failed to create memory');
      return response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
};

export const teacherNoteAPI = {
  // Get all teacher's notes
  get: async () => {
    try {
      const response = await fetch(`${API_URL}/teacher-note`);
      if (!response.ok) throw new Error('Failed to fetch teacher notes');
      return response.json();
    } catch (error) {
      console.error('API Error:', error);
      return [];
    }
  },

  // Add teacher's note
  create: async (noteData) => {
    try {
      const response = await fetch(`${API_URL}/teacher-note`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(noteData)
      });
      if (!response.ok) throw new Error('Failed to create teacher note');
      return response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
};

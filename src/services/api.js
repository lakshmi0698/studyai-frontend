import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// ─── Chat ─────────────────────────────────────────────────────────────────────
export const chatAPI = {
  sendMessage: (payload) => api.post('/chat/message', payload),
  getHistory: (sessionId) => api.get(`/chat/history/${sessionId}`),
  clearHistory: (sessionId) => api.delete(`/chat/history/${sessionId}`),
  streamMessage: async (payload, onChunk, onDone, onError) => {
    try {
      const response = await fetch(`${BASE_URL}/chat/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) { onDone(); break; }
        const chunk = decoder.decode(value, { stream: true });
        onChunk(chunk);
      }
    } catch (err) {
      onError(err);
    }
  },
};

// ─── Quiz ──────────────────────────────────────────────────────────────────────
export const quizAPI = {
  generate: (payload) => api.post('/quiz/generate', payload),
  submit: (payload) => api.post('/quiz/submit', payload),
  getResults: (quizId) => api.get(`/quiz/results/${quizId}`),
};

// ─── Flashcards ────────────────────────────────────────────────────────────────
export const flashcardAPI = {
  generate: (payload) => api.post('/flashcards/generate', payload),
  getDecks: () => api.get('/flashcards/decks'),
  getDeck: (deckId) => api.get(`/flashcards/decks/${deckId}`),
  saveDeck: (payload) => api.post('/flashcards/decks', payload),
};

// ─── Summary ───────────────────────────────────────────────────────────────────
export const summaryAPI = {
  generate: (payload) => api.post('/summary/generate', payload),
  getAll: () => api.get('/summary/all'),
};

export default api;

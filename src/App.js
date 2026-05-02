import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './assets/styles/globals.css';

import Sidebar from './components/shared/Sidebar';
import { ErrorBoundary } from './components/shared/ErrorDisplay';

import Chat from './components/Chat/Chat';
import Quiz from './components/Quiz/Quiz';
import Flashcards from './components/Flashcard/Flashcard';
import Summary from './components/Summary/Summary';

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
          <Sidebar />
          <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <Routes>
              <Route path="/" element={<Navigate to="/chat" replace />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/flashcards" element={<Flashcards />} />
              <Route path="/summary" element={<Summary />} />
              <Route path="*" element={<Navigate to="/chat" replace />} />
            </Routes>
          </main>
        </div>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

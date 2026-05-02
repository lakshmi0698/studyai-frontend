import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './Sidebar.css';

const NAV_ITEMS = [
  { path: '/chat',      icon: '💬', label: 'Ask AI',      desc: 'Chat & Q&A' },
  { path: '/quiz',      icon: '🧠', label: 'Quiz',         desc: 'Test yourself' },
  { path: '/flashcards',icon: '🃏', label: 'Flashcards',   desc: 'Spaced recall' },
  { path: '/summary',   icon: '📖', label: 'Summaries',    desc: 'Key topics' },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-mark">S</div>
        <div>
          <div className="sidebar-logo-name">StudyAI</div>
          <div className="sidebar-logo-sub">your learning companion</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            <div className="sidebar-link-text">
              <span className="sidebar-link-label">{item.label}</span>
              <span className="sidebar-link-desc">{item.desc}</span>
            </div>
            {location.pathname.startsWith(item.path) && (
              <span className="sidebar-link-dot" />
            )}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-badge">
          <span className="sidebar-footer-dot" />
          AI Online
        </div>
      </div>
    </aside>
  );
}

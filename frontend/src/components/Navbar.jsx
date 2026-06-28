import React, { useState, useEffect } from 'react';
import { CheckSquare, Plus, Moon, Sun } from 'lucide-react';

const Navbar = ({ onAddTaskClick }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <nav className="navbar">
      <div className="brand">
        <CheckSquare size={28} style={{ color: 'var(--primary)' }} />
        <span>TaskFlow</span>
      </div>
      
      <div className="nav-actions">
        <button 
          onClick={toggleTheme} 
          className="icon-btn" 
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        
        <button onClick={onAddTaskClick} className="primary-btn">
          <Plus size={18} />
          <span>New Task</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

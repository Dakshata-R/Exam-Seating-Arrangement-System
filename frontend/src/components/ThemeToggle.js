import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';

const ThemeToggle = ({ size = 'medium', showText = false }) => {
  const { toggleTheme, isDark } = useTheme();

  const sizes = {
    small: {
      button: { padding: '6px', fontSize: '14px' },
      icon: 16
    },
    medium: {
      button: { padding: '8px 12px', fontSize: '14px' },
      icon: 18
    },
    large: {
      button: { padding: '10px 16px', fontSize: '16px' },
      icon: 20
    }
  };

  const currentSize = sizes[size];

  return (
    <button
      onClick={toggleTheme}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        fontWeight: '500',
        outline: 'none',
        ...currentSize.button,
        backgroundColor: isDark ? '#4a5568' : '#e2e8f0',
        color: isDark ? '#e2e8f0' : '#4a5568',
      }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
    >
      {isDark ? (
        <FiSun size={currentSize.icon} style={{ transition: 'transform 0.3s ease' }} />
      ) : (
        <FiMoon size={currentSize.icon} style={{ transition: 'transform 0.3s ease' }} />
      )}
      {showText && (
        <span style={{ whiteSpace: 'nowrap' }}>
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </span>
      )}
    </button>
  );
};

export default ThemeToggle;
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import ThemeToggle from '../ThemeToggle';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <div style={styles.logoSection}>
          <Link to="/" style={styles.logo}>
            Exam Seating Planner
          </Link>
        </div>
        
        <div style={styles.navLinks}>
          {user ? (
            <>
              <div style={styles.userInfoContainer}>
                <span style={styles.userInfo}>
                  {user.name} 
                </span>
                <span style={styles.userRole}>
                  ({user.role})
                </span>
              </div>
              
              <div style={styles.actions}>
                <div style={styles.themeToggleWrapper}>
                  <ThemeToggle size="small" />
                </div>
                
                <button onClick={handleLogout} style={styles.logoutBtn}>
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <div style={styles.authLinks}>
                <Link to="/login" style={styles.link}>
                  Login
                </Link>
                <Link to="/register" style={styles.link}>
                  Register
                </Link>
              </div>
              
              <div style={styles.themeToggleWrapper}>
                <ThemeToggle size="small" />
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: 'var(--card-bg)',
    color: 'var(--text-primary)',
    padding: '1rem 0',
    boxShadow: 'var(--shadow)',
    borderBottom: '1px solid var(--border-color)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    height: '70px',
    display: 'flex',
    alignItems: 'center',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  logoSection: {
    display: 'flex',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'var(--button-primary)',
    textDecoration: 'none',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  userInfoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    marginRight: '8px',
  },
  userInfo: {
    color: 'var(--text-primary)',
    fontSize: '14px',
    fontWeight: '600',
  },
  userRole: {
    color: 'var(--text-muted)',
    fontSize: '13px',
    fontStyle: 'italic',
  },
  authLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  link: {
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    transition: 'all 0.2s ease',
    fontSize: '14px',
    fontWeight: '500',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  themeToggleWrapper: {
    display: 'flex',
    alignItems: 'center',
  },
  logoutBtn: {
    backgroundColor: 'var(--error-text)',
    color: 'white',
    border: 'none',
    padding: '8px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontSize: '14px',
    fontWeight: '500',
    minWidth: '90px',
    height: '36px',
  },
};

export default Navbar;
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { FcGoogle } from 'react-icons/fc';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import ThemeToggle from '../../components/ThemeToggle';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        const redirectPath = result.data.role === 'admin' ? '/admin' : '/student';
        navigate(redirectPath);
      } else {
        setError(result.error || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    setLoading(true);
    setTimeout(() => {
      const isAdmin = formData.email === 'dakshata277@gmail.com';
      const token = 'mock-google-token';
      localStorage.setItem('token', token);
      const redirectPath = isAdmin ? '/admin' : '/student';
      navigate(redirectPath);
      setLoading(false);
    }, 1000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.themeToggleContainer}>
        <ThemeToggle size="small" />
      </div>
      
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Exam Seating Planner</h1>
          <p style={styles.subtitle}>Sign in to access your dashboard</p>
        </div>

        {error && (
          <div style={styles.errorAlert}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
              placeholder="you@example.com"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="password">Password</label>
            <div style={styles.passwordContainer}>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                style={styles.passwordInput}
                required
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                {showPassword ? 
                  <AiOutlineEyeInvisible size={18} color={isDark ? '#cbd5e0' : '#4a5568'} /> : 
                  <AiOutlineEye size={18} color={isDark ? '#cbd5e0' : '#4a5568'} />
                }
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            style={styles.submitButton}
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={styles.divider}>
          <hr style={styles.dividerLine} />
          <span style={styles.dividerText}>or continue with</span>
          <hr style={styles.dividerLine} />
        </div>

        <button
          onClick={handleGoogleSignIn}
          style={styles.googleButton}
          disabled={loading}
        >
          <FcGoogle size={18} />
          <span>Sign in with Google</span>
        </button>

        <p style={styles.registerText}>
          Don't have an account?{' '}
          <Link to="/register" style={styles.registerLink}>
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-gradient)',
    padding: '16px',
    position: 'relative',
  },
  themeToggleContainer: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    zIndex: 10,
  },
  card: {
    width: '100%',
    maxWidth: '400px',
    backgroundColor: 'var(--card-bg)',
    borderRadius: '12px',
    padding: '32px',
    boxShadow: 'var(--shadow)',
    border: '1px solid var(--border-color)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '24px',
  },
  title: {
    fontSize: '24px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    margin: '0 0 8px 0',
  },
  subtitle: {
    fontSize: '14px',
    color: 'var(--text-muted)',
    margin: '0',
  },
  errorAlert: {
    backgroundColor: 'var(--error-bg)',
    color: 'var(--error-text)',
    padding: '10px 14px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '14px',
  },
  form: {
    marginBottom: '20px',
  },
  formGroup: {
    marginBottom: '18px',
  },
  label: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    marginBottom: '6px',
  },
  input: {
    width: '100%',
    padding: '12px',
    backgroundColor: 'var(--input-bg)',
    border: '1.5px solid var(--border-color)',
    borderRadius: '8px',
    fontSize: '15px',
    color: 'var(--text-primary)',
    transition: 'all 0.2s ease',
    outline: 'none',
    boxSizing: 'border-box',
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    width: '100%',
    padding: '12px 40px 12px 12px',
    backgroundColor: 'var(--input-bg)',
    border: '1.5px solid var(--border-color)',
    borderRadius: '8px',
    fontSize: '15px',
    color: 'var(--text-primary)',
    transition: 'all 0.2s ease',
    outline: 'none',
    boxSizing: 'border-box',
  },
  eyeButton: {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--text-secondary)',
  },
  submitButton: {
    width: '100%',
    padding: '14px',
    backgroundColor: 'var(--button-primary)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    marginTop: '4px',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    margin: '20px 0',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    backgroundColor: 'var(--border-color)',
    border: 'none',
    margin: 0,
  },
  dividerText: {
    padding: '0 12px',
    color: 'var(--text-muted)',
    fontSize: '13px',
    whiteSpace: 'nowrap',
  },
  googleButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: 'var(--card-bg)',
    border: '1.5px solid var(--border-color)',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '20px',
    transition: 'all 0.2s ease',
  },
  registerText: {
    color: 'var(--text-muted)',
    fontSize: '14px',
    margin: '0',
    textAlign: 'center',
  },
  registerLink: {
    color: 'var(--button-primary)',
    fontWeight: '600',
    textDecoration: 'none',
    fontSize: '14px',
  },
};

export default Login;
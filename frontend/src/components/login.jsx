import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from './navbar.jsx';
import Footer from './footer.jsx';

const Login = () => {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Login failed');
        return;
      }

      // Save token and user info
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user || {}));
      
      setLoginData({ email: '', password: '' });
      alert('Login successful!');
      navigate('/homepage');
    } catch (err) {
      setError('Error connecting to server: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    body: {
      backgroundColor: '#F8F5EE',
      fontFamily: "'Georgia', serif",
      color: '#3E2723',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    container: {
      backgroundColor: '#FAF1E6',
      borderRadius: '12px',
      padding: '40px',
      maxWidth: '400px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
      textAlign: 'center'
    },
    heading: {
      color: '#8B0000',
      marginBottom: '25px'
    },
    input: {
      width: '100%',
      padding: '10px',
      border: 'none',
      borderBottom: '2px solid #333',
      background: 'transparent',
      outline: 'none',
      fontSize: '16px',
      marginBottom: '20px',
      boxSizing: 'border-box'
    },
    button: {
      backgroundColor: '#a43535',
      color: '#fff',
      border: 'none',
      padding: '12px 30px',
      fontSize: '16px',
      borderRadius: '8px',
      cursor: 'pointer',
      width: '100%',
      fontWeight: 'bold'
    },
    buttonDisabled: {
      backgroundColor: '#ccc',
      cursor: 'not-allowed'
    },
    error: {
      color: '#d32f2f',
      marginBottom: '15px',
      fontSize: '14px'
    },
    link: {
      color: '#8B0000',
      textDecoration: 'underline'
    }
  };

  return (
    <>
      <Navbar />
      <div style={styles.body}>
        <div style={styles.container}>
          <h2 style={styles.heading}>Member Login</h2>
          {error && <p style={styles.error}>{error}</p>}
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={loginData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={loginData.password}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <button 
              type="submit" 
              style={{...styles.button, ...(loading ? styles.buttonDisabled : {})}}
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
          <p style={{ marginTop: '15px' }}>
            Don't have an account?{' '}
            <Link to="/signup" style={styles.link}>
              Sign up here
            </Link>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
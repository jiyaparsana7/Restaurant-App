import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from './navbar.jsx';
import Footer from './footer.jsx';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    dob: '',
    anniversary: '',
    cuisine: '',
    dietary: '',
    communication: '',
    promotional: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Remove confirmPassword before sending
      const dataToSend = { ...formData };
      delete dataToSend.confirmPassword;

      const response = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSend)
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Registration failed');
        return;
      }

      // Save token and user info
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user || {}));
      
      alert('Sign up successful!');
      navigate('/homepage');
    } catch (err) {
      setError('Error connecting to server: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      fontFamily: "'Times New Roman', Times, serif",
      backgroundColor: '#F8F5EE',
      color: '#3E2723',
      minHeight: '100vh',
      paddingBottom: '40px'
    },
    content: {
      width: '90%',
      maxWidth: '600px',
      margin: '40px auto',
      padding: '30px',
      backgroundColor: '#FAF1E6',
      borderRadius: '12px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
    },
    heading: {
      textAlign: 'center',
      color: '#8B0000',
      marginBottom: '30px',
      fontSize: '28px'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '15px'
    },
    input: {
      padding: '10px',
      border: 'none',
      borderBottom: '2px solid #333',
      background: 'transparent',
      fontSize: '16px',
      outline: 'none',
      boxSizing: 'border-box'
    },
    select: {
      padding: '10px',
      border: 'none',
      borderBottom: '2px solid #333',
      background: 'transparent',
      fontSize: '16px',
      outline: 'none',
      boxSizing: 'border-box'
    },
    checkbox: {
      marginRight: '10px',
      cursor: 'pointer'
    },
    checkboxLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      cursor: 'pointer'
    },
    button: {
      backgroundColor: '#a43535',
      color: '#fff',
      border: 'none',
      padding: '12px 30px',
      fontSize: '16px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: 'bold',
      marginTop: '20px'
    },
    buttonDisabled: {
      backgroundColor: '#ccc',
      cursor: 'not-allowed'
    },
    error: {
      color: '#d32f2f',
      marginBottom: '15px',
      fontSize: '14px',
      padding: '10px',
      backgroundColor: '#ffebee',
      borderRadius: '4px'
    },
    link: {
      color: '#8B0000',
      textDecoration: 'underline',
      textAlign: 'center',
      marginTop: '15px'
    }
  };

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.content}>
          <h2 style={styles.heading}>Create Account</h2>
          {error && <p style={styles.error}>{error}</p>}
          
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formRow}>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name *"
                value={formData.fullName}
                onChange={handleChange}
                style={styles.input}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email *"
                value={formData.email}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.formRow}>
              <input
                type="password"
                name="password"
                placeholder="Password *"
                value={formData.password}
                onChange={handleChange}
                style={styles.input}
                required
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password *"
                value={formData.confirmPassword}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.formRow}>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={handleChange}
                style={styles.input}
                required
              />
              <input
                type="date"
                name="dob"
                placeholder="Date of Birth"
                value={formData.dob}
                onChange={handleChange}
                style={styles.input}
              />
            </div>

            <input
              type="date"
              name="anniversary"
              placeholder="Anniversary"
              value={formData.anniversary}
              onChange={handleChange}
              style={styles.input}
            />

            <div style={styles.formRow}>
              <select
                name="cuisine"
                value={formData.cuisine}
                onChange={handleChange}
                style={styles.select}
              >
                <option value="">Select Preferred Cuisine</option>
                <option value="Italian">Italian</option>
                <option value="Chinese">Chinese</option>
                <option value="Indian">Indian</option>
                <option value="Continental">Continental</option>
                <option value="Asian">Asian</option>
              </select>

              <select
                name="dietary"
                value={formData.dietary}
                onChange={handleChange}
                style={styles.select}
              >
                <option value="">Select Dietary Preference</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
                <option value="None">None</option>
              </select>
            </div>

            <select
              name="communication"
              value={formData.communication}
              onChange={handleChange}
              style={styles.select}
            >
              <option value="">Preferred Communication</option>
              <option value="Email">Email</option>
              <option value="Phone">Phone</option>
              <option value="SMS">SMS</option>
            </select>

            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="promotional"
                checked={formData.promotional}
                onChange={handleChange}
                style={styles.checkbox}
              />
              I'd like to receive promotional offers and updates
            </label>

            <button
              type="submit"
              style={{...styles.button, ...(loading ? styles.buttonDisabled : {})}}
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          <p style={styles.link}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#8B0000', textDecoration: 'underline' }}>
              Login here
            </Link>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Signup;

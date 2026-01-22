import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './navbar.jsx';
import Footer from './footer.jsx';

const Membership = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    anniversary: '',
    cuisine: '',
    dietary: '',
    communication: '',
    promotional: false
  });

  const slides = [
    'https://one8commune.co.in/wp-content/uploads/2024/03/LAH-3.webp',
    'https://one8commune.co.in/wp-content/uploads/2024/03/PHOTO-2023-09-07-18-36-44.webp',
    'https://one8commune.co.in/wp-content/uploads/2024/03/Super-food-Salad.webp'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Membership form submitted! (No backend connected)');
  };

  const styles = {
    container: {
      fontFamily: "'Times New Roman', Times, serif",
      backgroundColor: '#F8F5EE',
      color: '#3E2723',
      minHeight: '100vh'
    },
    content: {
      width: '80%',
      margin: 'auto',
      padding: '20px'
    },
    slider: {
      width: '100%',
      overflow: 'hidden',
      position: 'relative',
      height: '400px',
      marginBottom: '30px'
    },
    slides: {
      display: 'flex',
      transition: 'transform 0.5s ease-in-out',
      transform: `translateX(-${currentSlide * 100}%)`
    },
    slideImg: {
      width: '100%',
      height: '400px',
      objectFit: 'cover',
      flexShrink: 0
    },
    form: {
      backgroundColor: '#FAF1E6',
      padding: '30px',
      borderRadius: '12px',
      maxWidth: '1000px',
      margin: 'auto'
    },
    formRow: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '20px',
      marginBottom: '20px',
      justifyContent: 'center'
    },
    input: {
      flex: '1 1 250px',
      padding: '10px',
      border: 'none',
      borderBottom: '2px solid #333',
      background: 'transparent',
      fontSize: '16px',
      outline: 'none'
    },
    button: {
      backgroundColor: '#a43535',
      color: '#fff',
      border: 'none',
      padding: '12px 30px',
      fontSize: '16px',
      borderRadius: '8px',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.container}>
      <Navbar />
      
      <h1 style={{ textAlign: 'center', margin: '20px 0' }}>
        Become a Member of INKA and Enjoy our Exclusive Perks!!
      </h1>

      <div style={styles.content}>
        <div style={styles.slider}>
          <div style={styles.slides}>
            {slides.map((slide, idx) => (
              <img key={idx} src={slide} alt={`Slide ${idx + 1}`} style={styles.slideImg} />
            ))}
          </div>
        </div>

        <p>Join our exclusive membership program and unlock a world of benefits designed to enhance your dining experience!</p>
        <ul>
          <li><strong>Priority Reservations</strong> – Secure your table ahead of time.</li>
          <li><strong>Exclusive Discounts</strong> – Get special offers on meals and drinks.</li>
          <li><strong>Birthday & Anniversary Perks</strong> – Complimentary treats on special days.</li>
          <li><strong>Early Access to Events</strong> – Be the first to book special events.</li>
          <li><strong>Loyalty Rewards</strong> – Earn and redeem points for exciting rewards.</li>
        </ul>

        <h2 style={{ textAlign: 'center', fontSize: '32px', fontWeight: 'bold', margin: '30px 0' }}>
          Register Here!
        </h2>

        <form style={styles.form} onSubmit={handleSubmit}>
          <div style={styles.formRow}>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formRow}>
            <input
              type="date"
              name="dob"
              placeholder="Date of Birth"
              value={formData.dob}
              onChange={handleChange}
              style={styles.input}
            />
            <input
              type="date"
              name="anniversary"
              placeholder="Anniversary (if any)"
              value={formData.anniversary}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.formRow}>
            <input
              type="text"
              name="cuisine"
              placeholder="Favorite Cuisine"
              value={formData.cuisine}
              onChange={handleChange}
              style={styles.input}
            />
            <input
              type="text"
              name="dietary"
              placeholder="Dietary Preferences/Restrictions"
              value={formData.dietary}
              onChange={handleChange}
              style={styles.input}
            />
            <select
              name="communication"
              value={formData.communication}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">Preferred Communication</option>
              <option value="email">Email</option>
              <option value="sms">SMS</option>
              <option value="whatsapp">WhatsApp</option>
            </select>
          </div>

          <div style={{ ...styles.formRow, justifyContent: 'center', fontSize: '14px' }}>
            <label>
              <input
                type="checkbox"
                name="promotional"
                checked={formData.promotional}
                onChange={handleChange}
              />
              {' '}I agree to receive promotional offers.
            </label>
          </div>

          <div style={{ ...styles.formRow, justifyContent: 'center' }}>
            <button type="submit" style={styles.button}>Join Now</button>
          </div>

          <div style={{ ...styles.formRow, justifyContent: 'center', marginTop: '10px' }}>
            <p>
              Already registered?{' '}
              <Link to="/login" style={{ color: '#a43535', textDecoration: 'underline' }}>
                Login
              </Link>
            </p>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default Membership;
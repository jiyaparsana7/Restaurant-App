import React, { useState } from 'react';
import Navbar from './navbar.jsx';
import Footer from './footer.jsx';

const Feedback = () => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    feedback: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all fields are filled
    if (!formData.firstName.trim()) {
      alert('Please enter your first name');
      return;
    }
    if (!formData.lastName.trim()) {
      alert('Please enter your last name');
      return;
    }
    if (!formData.email.trim()) {
      alert('Please enter your email');
      return;
    }
    if (!formData.phone.trim()) {
      alert('Please enter your phone number');
      return;
    }
    if (!formData.feedback.trim()) {
      alert('Please enter your feedback');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Feedback submission failed');
        return;
      }

      setShowModal(true);
      setFormData({ firstName: '', lastName: '', email: '', phone: '', feedback: '' });
    } catch (err) {
      alert('Error submitting feedback: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const styles = {
    container: {
      margin: 0,
      fontFamily: "'Helvetica Neue', sans-serif",
      backgroundColor: '#fffdf7',
      color: '#0a2b2d',
      minHeight: '100vh'
    },
    section: {
      textAlign: 'center',
      padding: '40px 20px'
    },
    heading: {
      fontSize: '1.5rem',
      marginBottom: '10px',
      color: '#8B0000'
    },
    grid: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: '30px',
      paddingTop: '30px',
      flexWrap: 'wrap',
      maxWidth: '1000px',
      margin: 'auto'
    },
    infoSection: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: '30px',
      alignItems: 'center'
    },
    infoBox: {
      textAlign: 'center'
    },
    icon: {
      fontSize: '2rem',
      color: '#a68340'
    },
    formSection: {
      flex: 1,
      maxWidth: '400px',
      textAlign: 'left'
    },
    inputRow: {
      display: 'flex',
      gap: '10px',
      marginBottom: '15px'
    },
    input: {
      width: '100%',
      padding: '10px',
      border: 'none',
      borderBottom: '1px solid #ccc',
      background: 'transparent',
      fontSize: '16px',
      outline: 'none'
    },
    textarea: {
      width: '100%',
      padding: '10px',
      border: 'none',
      borderBottom: '1px solid #ccc',
      background: 'transparent',
      resize: 'vertical',
      fontSize: '16px',
      outline: 'none'
    },
    button: {
      backgroundColor: '#a68340',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      cursor: 'pointer',
      marginTop: '10px',
      fontFamily: "'Times New Roman', serif",
      fontSize: '16px',
      borderRadius: '5px'
    },
    modal: {
      display: showModal ? 'block' : 'none',
      position: 'fixed',
      zIndex: 1001,
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0,0,0,0.5)'
    },
    modalContent: {
      background: '#fffdf7',
      maxWidth: '500px',
      margin: '100px auto',
      padding: '30px',
      borderRadius: '14px',
      position: 'relative',
      boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
      textAlign: 'center'
    },
    closeBtn: {
      position: 'absolute',
      top: '10px',
      right: '15px',
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#a68340',
      cursor: 'pointer',
      background: 'none',
      border: 'none',
      padding: 0
    }
  };

  return (
    <div style={styles.container}>
      <Navbar />

      <main>
        <section style={styles.section}>
          <h2 style={styles.heading}>SHARE YOUR FEEDBACK</h2>
          <p style={{ fontSize: '1rem', color: '#555' }}>
            We'd love to hear your thoughts and improve your experience with us!
          </p>

          <div style={styles.grid}>
            <div style={styles.infoSection}>
              <div style={styles.infoBox}>
                <div style={styles.icon}>⭐</div>
                <h4>YOUR EXPERIENCE MATTERS</h4>
                <p>
                  Tell us what you loved, what could be better,<br />
                  and how we can make your next visit amazing!
                </p>
              </div>
              <div style={styles.infoBox}>
                <div style={styles.icon}>💬</div>
                <h4>FEEDBACK HELPS US GROW</h4>
                <p>
                  Your suggestions and opinions<br />
                  help us serve you better every day.
                </p>
              </div>
            </div>

            <div style={styles.formSection}>
              <h3 style={{ fontSize: '1rem', marginBottom: '20px' }}>
                GIVE YOUR VALUABLE FEEDBACK
              </h3>
              <form onSubmit={handleSubmit}>
                <div style={styles.inputRow}>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  />
                </div>
                <div style={styles.inputRow}>
                  <input
                    type="email"
                    name="email"
                    placeholder="E-mail"
                    value={formData.email}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone (optional)"
                    value={formData.phone}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>
                <textarea
                  name="feedback"
                  placeholder="Your Feedback..."
                  rows="4"
                  value={formData.feedback}
                  onChange={handleChange}
                  style={styles.textarea}
                  required
                />
                <button type="submit" style={styles.button}>
                  Submit Feedback
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Modal */}
      <div style={styles.modal} onClick={closeModal}>
        <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
          <button style={styles.closeBtn} onClick={closeModal}>
            &times;
          </button>
          <h2>Thank You 💬</h2>
          <p>Your feedback has been received successfully!</p>
          <button onClick={closeModal} style={{ ...styles.button, marginTop: '20px' }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
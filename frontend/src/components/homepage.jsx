import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './navbar.jsx';
import Footer from './footer.jsx';
import { useAuth } from '../hooks/useAuth.js';

const Homepage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    people: '',
    datetime: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      alert('Please login to book a table');
      navigate('/login');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      
      if (!response.ok) {
        alert(data.message || 'Booking failed');
        return;
      }

      alert(data.message || `Table booked for ${formData.name} at ${formData.location}!`);
      setFormData({ name: '', phone: '', location: '', people: '', datetime: '' });
    } catch (err) {
      alert('Error booking table: ' + err.message);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const styles = {
    body: {
      fontFamily: "Georgia, 'Times New Roman', Times, serif",
      margin: 0,
      padding: 0,
      backgroundColor: '#FAF1E6',
      color: '#333'
    },
    hero: {
      height: '100vh',
      background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0)), url("https://one8commune.co.in/wp-content/uploads/2024/03/LAH-3.webp") no-repeat center/cover',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative'
    },
    heroContent: {
      position: 'absolute',
      top: '20px',
      left: '20px'
    },
    btn: {
      padding: '10px 20px',
      backgroundColor: '#fff',
      color: '#000',
      border: '1px solid #fff',
      textDecoration: 'none',
      fontWeight: 'bold',
      borderRadius: '5px',
      cursor: 'pointer'
    },
    branches: {
      textAlign: 'left',
      padding: '60px 40px',
      backgroundImage: "url('https://one8commune.co.in/wp-content/uploads/2024/03/Virat-kohli-bg.png')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'white'
    },
    branchImages: {
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap'
    },
    branchImg: {
      width: '280px',
      height: 'auto',
      objectFit: 'cover',
      borderRadius: '0px'
    },
    chefsBest: {
      textAlign: 'center',
      backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/018/747/268/non_2x/aesthetic-red-abstract-background-with-copy-space-area-suitable-for-poster-and-banner-vector.jpg')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      padding: '50px',
      color: '#efe9e9'
    },
    menuItems: {
      display: 'flex',
      justifyContent: 'center',
      gap: '20px',
      flexWrap: 'wrap'
    },
    dish: {
      width: '300px',
      padding: '15px',
      borderRadius: '10px',
      backgroundColor: 'white',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
      textAlign: 'center'
    },
    dishImg: {
      width: '100%',
      height: '230px',
      objectFit: 'cover',
      borderRadius: '8px'
    },
    bookTable: {
      backgroundColor: '#fdf6f1',
      padding: '70px 30px',
      textAlign: 'center'
    },
    formGroup: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: '30px',
      marginBottom: '20px',
      flexWrap: 'wrap'
    },
    input: {
      flex: 1,
      padding: '12px',
      border: 'none',
      borderBottom: '3px solid #100101',
      fontSize: '1.1rem',
      background: 'transparent',
      outline: 'none',
      minWidth: '200px'
    }
  };

  const dishes = [
    {
      name: 'Truffle Parmesan Arancini',
      img: 'https://images.getrecipekit.com/20250711210826-perigord-truffle-arancini.jpg?aspect_ratio=1&quality=90&',
      desc: 'Creamy risotto balls blended with Parmesan and truffle oil, fried to golden perfection.'
    },
    {
      name: 'Lobster Bisque',
      img: 'https://www.howsweeteats.com/wp-content/uploads/2018/11/lobster-bisque-I-howsweeteats.com-5.jpg',
      desc: 'A rich, velvety lobster soup finished with cream and a hint of sherry.'
    },
    {
      name: 'Burrata & Heirloom Tomato Salad',
      img: 'https://www.daisybeet.com/wp-content/uploads/2022/07/Heirloom-Tomato-and-Burrata-Salad-5052.jpg',
      desc: 'Fresh heirloom tomatoes, creamy burrata, and basil drizzled with olive oil.'
    },
    {
      name: 'Seafood Tartare',
      img: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
      desc: 'Fresh tuna, salmon, and shrimp, diced and tossed in a zesty citrus dressing.'
    }
  ];

  const galleryImages = [
    'https://one8commune.co.in/wp-content/uploads/2025/02/One8-Pune.webp',
    'https://one8commune.co.in/wp-content/uploads/2024/03/DSC07198-1024x1536.webp',
    'https://b.zmtcdn.com/data/pictures/2/20411632/6a4009f15bc30bda94875fa6edd26509.jpg',
    'https://assets.vogue.in/photos/633e8646f8bb93a691e32f65/master/w_1600%2Cc_limit/LAH-09649.jpg',
    'https://assets.vogue.in/photos/633e864496a8eee821d2f536/master/w_1600%2Cc_limit/LAH-00041%2520(1).jpg'
  ];

  return (
    <div style={styles.body}>
      <Navbar />
      
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <a href="#table" style={styles.btn}>Book a table</a>
        </div>
      </section>

      <section style={styles.branches}>
        <h2>Our Gallery</h2>
        <div style={styles.branchImages}>
          {galleryImages.map((img, idx) => (
            <img key={idx} src={img} alt={`Branch ${idx + 1}`} style={styles.branchImg} />
          ))}
        </div>
      </section>

      <section style={styles.chefsBest} id="menu">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Chef's Best</h2>
        <div style={styles.menuItems}>
          {dishes.map((dish, idx) => (
            <div key={idx} style={styles.dish}>
              <img src={dish.img} alt={dish.name} style={styles.dishImg} />
              <p style={{ fontSize: '18px', marginTop: '12px', color: '#791d1d', fontWeight: 'bold' }}>
                {dish.name}
              </p>
              <p style={{ fontSize: '14px', color: '#666' }}>{dish.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={styles.bookTable} id="table">
        <h2 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '30px' }}>
          BOOK YOUR TABLE
        </h2>
        <form onSubmit={handleSubmit} style={{ maxWidth: '900px', margin: 'auto' }}>
          <div style={styles.formGroup}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Your Phone"
              value={formData.phone}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <select
              name="location"
              value={formData.location}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">Location</option>
              <option value="juhu">Juhu</option>
              <option value="lower-parel">Lower Parel</option>
              <option value="bandra">Bandra</option>
            </select>
          </div>
          <div style={styles.formGroup}>
            <select
              name="people"
              value={formData.people}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">People</option>
              <option value="1">1 Person</option>
              <option value="2">2 People</option>
              <option value="3">3 People</option>
              <option value="4+">4+ People</option>
            </select>
            <input
              type="datetime-local"
              name="datetime"
              value={formData.datetime}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>
          <button type="submit" style={{ ...styles.btn, marginTop: '20px' }}>
            BOOK A TABLE
          </button>
        </form>
      </section>

      <Footer />
    </div>
  );
};

export default Homepage;

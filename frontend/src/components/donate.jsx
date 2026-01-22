import React, { useState } from 'react';
import Navbar from './navbar.jsx';
import Footer from './footer.jsx';

const Donate = () => {
  const [activeForm, setActiveForm] = useState(null);
  const [thankYouMsg, setThankYouMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [foodForm, setFoodForm] = useState({
    foodName: '',
    quantity: '',
    ngoName: '',
    yourName: '',
    pickupAddress: '',
    contactNumber: ''
  });
  const [moneyForm, setMoneyForm] = useState({
    name: '',
    email: '',
    amount: '',
    method: '',
    message: ''
  });

  const foodItems = [
    'Truffle Parmesan Arancini', 'Lobster Bisque', 'Burrata & Heirloom Tomato Salad',
    'Seafood Tartare', 'Italiano Pizza', 'Kung Pao Noodles', 'Potato Rosti',
    'Classic Burger', 'Chicken Fried Rice', 'Pepperoni Pizza', 'Spaghetti Bolognese',
    'Sushi Platter', 'Beef Tacos', 'Grilled Salmon', 'Chicken Curry',
    'Hummas and Greek Salad', 'Korean Shrimp Ramen Bowl', 'Rogan Josh',
    'Kasear Salad'
  ];

  const ngos = [
    'Robin Hood Army', 'Akshaya Patra Foundation', 'Feeding India',
    'Roti Bank Mumbai', 'Smile Foundation', 'St Catherine Home',
    'Mumbai Food Project', 'Our Children Trust', 'Akanksha Foundation',
    'Pratham Mumbai Education Initiative', 'Teach for India', 'Mahila Milan',
    'SNEHA (Society for Nutrition, Education & Health Action)', 'CARE India',
    'Bhavishya Anand Sanstha'
  ];

  const handleFoodChange = (e) => {
    setFoodForm({ ...foodForm, [e.target.name]: e.target.value });
  };

  const handleMoneyChange = (e) => {
    setMoneyForm({ ...moneyForm, [e.target.name]: e.target.value });
  };

  const handleFoodSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/donations/food', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(foodForm)
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Food donation failed');
        return;
      }

      setThankYouMsg(data.message || 'Thank you for donating food!');
      setFoodForm({
        foodName: '', quantity: '', ngoName: '', yourName: '',
        pickupAddress: '', contactNumber: ''
      });
    } catch (err) {
      alert('Error submitting food donation: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMoneySubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/donations/money', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(moneyForm)
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Money donation failed');
        return;
      }

      setThankYouMsg(data.message || 'Thank you for your monetary donation!');
      setMoneyForm({ name: '', email: '', amount: '', method: '', message: '' });
    } catch (err) {
      alert('Error submitting money donation: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      fontFamily: "'Times New Roman', Times, serif",
      backgroundImage: "url('https://one8commune.co.in/wp-content/uploads/2024/03/LAH-3.webp')",
      backgroundSize: 'cover',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: '100vh',
      color: '#3E2723'
    },
    donateSection: {
      background: 'rgba(255,253,247,0.96)',
      borderRadius: '14px',
      boxShadow: '0 4px 18px rgba(0,0,0,0.10)',
      padding: '40px',
      maxWidth: '600px',
      margin: '250px auto'
    },
    heading: {
      textAlign: 'center',
      color: '#8B0000',
      marginBottom: '10px'
    },
    text: {
      textAlign: 'center'
    },
    choiceButtons: {
      textAlign: 'center',
      marginBottom: '20px'
    },
    button: {
      backgroundColor: '#a68340',
      color: 'white',
      border: 'none',
      padding: '10px 25px',
      margin: '0 10px',
      cursor: 'pointer',
      borderRadius: '5px',
      fontSize: '16px'
    },
    form: {
      display: activeForm ? 'block' : 'none',
      marginTop: '20px'
    },
    input: {
      width: '100%',
      marginBottom: '10px',
      padding: '8px',
      border: '1px solid #ccc',
      borderRadius: '5px',
      fontSize: '16px',
      boxSizing: 'border-box'
    },
    submitBtn: {
      backgroundColor: '#a68340',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      cursor: 'pointer',
      fontSize: '16px',
      borderRadius: '5px',
      width: '100%'
    },
    thankYouMsg: {
      display: thankYouMsg ? 'block' : 'none',
      textAlign: 'center',
      color: 'green',
      marginTop: '15px',
      fontWeight: 'bold'
    }
  };

  return (
    <div style={styles.container}>
      <Navbar />

      <main>
        <section style={styles.donateSection}>
          <h2 style={styles.heading}>Dine and Donate</h2>
          <p style={styles.text}>
            Choose how you would like to help – donate food or money to support our cause!
          </p>

          <div style={styles.choiceButtons}>
            <button
              style={styles.button}
              onClick={() => {
                setActiveForm('food');
                setThankYouMsg('');
              }}
            >
              Donate Food
            </button>
            <button
              style={styles.button}
              onClick={() => {
                setActiveForm('money');
                setThankYouMsg('');
              }}
            >
              Donate Money
            </button>
          </div>

          {/* Food Donation Form */}
          <form
            style={{ ...styles.form, display: activeForm === 'food' ? 'block' : 'none' }}
            onSubmit={handleFoodSubmit}
          >
            <h3>Food Donation Details</h3>
            <select
              name="foodName"
              value={foodForm.foodName}
              onChange={handleFoodChange}
              style={styles.input}
              required
            >
              <option value="">Select Food Item</option>
              {foodItems.map((item, idx) => (
                <option key={idx} value={item}>{item}</option>
              ))}
            </select>

            <input
              type="number"
              name="quantity"
              placeholder="Quantity (kg or servings)"
              value={foodForm.quantity}
              onChange={handleFoodChange}
              style={styles.input}
              required
            />

            <select
              name="ngoName"
              value={foodForm.ngoName}
              onChange={handleFoodChange}
              style={styles.input}
              required
            >
              <option value="">Select NGO (Mumbai)</option>
              {ngos.map((ngo, idx) => (
                <option key={idx} value={ngo}>{ngo}</option>
              ))}
            </select>

            <input
              type="text"
              name="yourName"
              placeholder="Your Name"
              value={foodForm.yourName}
              onChange={handleFoodChange}
              style={styles.input}
              required
            />

            <input
              type="text"
              name="pickupAddress"
              placeholder="Pickup Address"
              value={foodForm.pickupAddress}
              onChange={handleFoodChange}
              style={styles.input}
              required
            />

            <input
              type="tel"
              name="contactNumber"
              placeholder="Your Contact Number"
              value={foodForm.contactNumber}
              onChange={handleFoodChange}
              style={styles.input}
              required
            />

            <button type="submit" style={styles.submitBtn}>
              Submit Food Donation
            </button>
          </form>

          {/* Money Donation Form */}
          <form
            style={{ ...styles.form, display: activeForm === 'money' ? 'block' : 'none' }}
            onSubmit={handleMoneySubmit}
          >
            <h3>Monetary Donation</h3>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={moneyForm.name}
              onChange={handleMoneyChange}
              style={styles.input}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email (optional)"
              value={moneyForm.email}
              onChange={handleMoneyChange}
              style={styles.input}
            />

            <input
              type="number"
              name="amount"
              placeholder="Donation Amount (INR)"
              value={moneyForm.amount}
              onChange={handleMoneyChange}
              style={styles.input}
              required
            />

            <select
              name="method"
              value={moneyForm.method}
              onChange={handleMoneyChange}
              style={styles.input}
              required
            >
              <option value="">Payment Method</option>
              <option value="upi">UPI</option>
              <option value="card">Credit/Debit Card</option>
              <option value="cash">Cash</option>
            </select>

            <textarea
              name="message"
              placeholder="Message (optional)"
              value={moneyForm.message}
              onChange={handleMoneyChange}
              style={{ ...styles.input, resize: 'vertical' }}
              rows="3"
            />

            <button type="submit" style={styles.submitBtn}>
              Donate Now
            </button>
          </form>

          <p style={styles.thankYouMsg}>{thankYouMsg}</p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Donate;
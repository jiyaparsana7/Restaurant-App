import React, { useState } from 'react';
import Navbar from './navbar.jsx';
import Footer from './footer.jsx';

const Order = () => {
  const [orderItems, setOrderItems] = useState([]);
  const [plateImage, setPlateImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const dishPrices = {
    'Italiano Pizza': 450,
    'Kung Pao Noodles': 300,
    'Potato Rosti': 200,
    'Classic Burger': 250,
    'Chicken Fried Rice': 350,
    'Pepperoni Pizza': 500,
    'Spaghetti Bolognese': 400,
    'Sushi Platter': 600,
    'Beef Tacos': 350,
    'Grilled Salmon': 700,
    'Chicken Curry': 300,
    'Hummas and Greek Salad': 250,
    'Korean Shrimp Ramen Bowl': 400,
    'Rogan Josh': 450,
    'Kasear Salad': 200,
    'Special Thanksgiving Dinner': 800
  };

  const foodItems = [
    { name: 'Italiano Pizza', img: 'https://e0.pxfuel.com/wallpapers/741/526/desktop-wallpaper-pizza-fast-food-food-vegetables-white-background-food-pizza.jpg' },
    { name: 'Kung Pao Noodles', img: 'https://www.pngmart.com/files/15/Noodle-Food-Plate-Top-View-PNG.png' },
    { name: 'Potato Rosti', img: 'https://static.vecteezy.com/system/resources/previews/021/333/207/original/white-plate-with-food-isolated-on-a-transparent-background-png.png' },
    { name: 'Classic Burger', img: 'https://img.freepik.com/premium-photo/delicious-non-veg-burger-top-view-isolated-white-background_759707-2377.jpg' },
    { name: 'Chicken Fried Rice', img: 'https://www.shutterstock.com/image-photo/schezwan-chicken-fried-rice-black-600w-1837716601.jpg' },
    { name: 'Pepperoni Pizza', img: 'https://thumbs.dreamstime.com/b/fresh-tasty-pizza-pepperoni-isolated-white-background-top-view-125188321.jpg' },
    { name: 'Spaghetti Bolognese', img: 'https://img.freepik.com/premium-photo/top-view-spaghetti-bolognese-white-round-plate-white-background-generative-ai_918839-7132.jpg' },
    { name: 'Sushi Platter', img: 'https://bosusushii.com.au/wp-content/uploads/2021/04/Sushi-Deluxe-Platter-e1662462203613.png' },
    { name: 'Beef Tacos', img: 'https://cdn.pixabay.com/photo/2023/01/31/21/52/tacos-7759107_1280.jpg' },
    { name: 'Grilled Salmon', img: 'https://static.vecteezy.com/system/resources/previews/053/590/973/non_2x/bbq-grilled-salmon-fish-steak-on-a-grill-with-thyme-and-pink-salt-isolated-on-white-background-photo.jpg' },
    { name: 'Chicken Curry', img: 'https://thumbs.dreamstime.com/b/isolated-top-view-kimchi-soup-bowl-korean-white-background-asian-food-menu-313311323.jpg' },
    { name: 'Hummus and Greek Salad', img: 'https://reluctantentertainer.com/wp-content/uploads/2025/05/Hummus-Plates.jpg' },
    { name: 'Korean Shrimp Ramen Bowl', img: 'https://i0.wp.com/dishonfish.com/wp-content/uploads/2024/08/2024.2.12-DOF6144-1.jpg?fit=8009%2C5342&ssl=1' },
    { name: 'Rogan Josh', img: 'https://as2.ftcdn.net/v2/jpg/08/02/17/69/1000_F_802176970_EITCWf5Z14Tp1J9VEII6UdqVcXnvTjhe.jpg' },
    { name: 'Kasear Salad', img: 'https://cdn.loveandlemons.com/wp-content/uploads/2024/12/caesar-salad-recipe.jpg' },
  ];

  const handleDragStart = (e, item) => {
    e.dataTransfer.setData('foodName', item.name);
    e.dataTransfer.setData('foodImg', item.img);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const name = e.dataTransfer.getData('foodName');
    const img = e.dataTransfer.getData('foodImg');
    
    setPlateImage(img);
    if (!orderItems.includes(name)) {
      setOrderItems([...orderItems, name]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const removeItem = (item) => {
    setOrderItems(orderItems.filter(i => i !== item));
  };

  const handleInputChange = (e) => {
    setCustomerInfo({ ...customerInfo, [e.target.name]: e.target.value });
  };

  const submitOrder = async () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address || orderItems.length === 0) {
      alert('Please fill all fields and select at least one food item.');
      return;
    }

    setLoading(true);
    const items = orderItems.map(item => ({ name: item, price: dishPrices[item] }));
    const total = orderItems.reduce((sum, item) => sum + dishPrices[item], 0);

    try {
      const response = await fetch('http://localhost:5000/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerInfo.name,
          phone: customerInfo.phone,
          address: customerInfo.address,
          items,
          totalPrice: total
        })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Order failed');
        return;
      }

      alert(data.message || `Thank you ${customerInfo.name}! Your order totaling ₹${total} has been placed successfully.`);
      setOrderItems([]);
      setCustomerInfo({ name: '', phone: '', address: '' });
      setPlateImage(null);
    } catch (err) {
      alert('Error placing order: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const totalPrice = orderItems.reduce((sum, item) => sum + dishPrices[item], 0);

  const styles = {
    container: {
      fontFamily: "'Times New Roman', serif",
      backgroundColor: '#FAF1E6',
      minHeight: '100vh'
    },
    carousel: {
      display: 'flex',
      gap: '20px',
      overflowX: 'auto',
      padding: '20px',
      justifyContent: 'center',
      flexWrap: 'wrap'
    },
    card: {
      minWidth: '200px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      textAlign: 'center',
      padding: '10px'
    },
    cardImg: {
      width: '100%',
      height: '150px',
      objectFit: 'cover',
      borderRadius: '12px',
      cursor: 'grab'
    },
    plateContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '400px',
      background: "url('https://img.pikbest.com/wp/202344/table-top-view-of-wooden-cookware-on-dark-weathered-texture-background_9925954.jpg!w700wp') no-repeat center/cover",
      margin: '20px 0'
    },
    plate: {
      width: '350px',
      height: '350px',
      borderRadius: '50%',
      border: '5px solid #fefefb',
      background: "url('https://upload.wikimedia.org/wikipedia/commons/7/73/White_Empty_Plate.jpg') no-repeat center/cover",
      boxShadow: '0px 4px 15px rgba(58, 57, 57, 0.3)',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    plateImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      borderRadius: '50%'
    },
    orderList: {
      margin: '20px auto',
      maxWidth: '600px',
      padding: '20px'
    },
    formContainer: {
      background: '#fff',
      borderRadius: '10px',
      padding: '20px',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
      margin: '20px auto',
      maxWidth: '500px'
    },
    input: {
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '5px',
      width: '100%',
      fontSize: '16px',
      marginBottom: '15px'
    },
    button: {
      backgroundColor: '#8B5E3C',
      color: 'white',
      padding: '10px 20px',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '18px',
      width: '100%'
    }
  };

  return (
    <div style={styles.container}>
      <Navbar />
      
      <h1 style={{ textAlign: 'center', marginTop: '20px' }}>Order Your Favorite Dishes</h1>
      
      <div style={styles.plateContainer}>
        <div 
          style={styles.plate}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          {plateImage ? (
            <img src={plateImage} alt="Selected food" style={styles.plateImg} />
          ) : (
            <p style={{ textAlign: 'center', color: '#666' }}>Drag and drop<br />food items</p>
          )}
        </div>
      </div>

      <div style={styles.carousel}>
        {foodItems.map((item, idx) => (
          <div key={idx} style={styles.card}>
            <img
              src={item.img}
              alt={item.name}
              style={styles.cardImg}
              draggable
              onDragStart={(e) => handleDragStart(e, item)}
            />
            <p style={{ fontWeight: 'bold', color: '#821c1a' }}>{item.name}</p>
          </div>
        ))}
      </div>

      <div style={styles.orderList}>
        <h2>Your Order:</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {orderItems.map((item, idx) => (
            <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
              <span>{item} - ₹{dishPrices[item]}</span>
              <button
                onClick={() => removeItem(item)}
                style={{ ...styles.button, width: 'auto', padding: '5px 10px', fontSize: '14px' }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        {orderItems.length > 0 && (
          <p style={{ fontSize: '1.2em', fontWeight: 'bold', marginTop: '20px' }}>
            Total: ₹{totalPrice}
          </p>
        )}
      </div>

      <div style={styles.formContainer}>
        <h2 style={{ textAlign: 'center' }}>Help Us Reach You!</h2>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={customerInfo.name}
          onChange={handleInputChange}
          style={styles.input}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={customerInfo.phone}
          onChange={handleInputChange}
          style={styles.input}
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={customerInfo.address}
          onChange={handleInputChange}
          style={styles.input}
        />
        <button onClick={submitOrder} style={styles.button}>
          Submit Order
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default Order;
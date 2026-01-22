const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routes
const authRoutes = require('./routes/auth');
const orderRoutes = require('./routes/orders');
const donationRoutes = require('./routes/donations');
const feedbackRoutes = require('./routes/feedback');
const reservationRoutes = require('./routes/reservations');

// Use routes
// Mount routes without the '/api' prefix per request
// Mount auth routes at root so authentication endpoints are available as
// `/register` and `/login` (instead of `/auth/register` etc.)
app.use('/', authRoutes);
app.use('/orders', orderRoutes);
app.use('/donations', donationRoutes);
app.use('/feedback', feedbackRoutes);
app.use('/reservations', reservationRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log(' MongoDB connected successfully'))
.catch((err) => console.error(' MongoDB connection error:', err));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Restaurant API Server is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

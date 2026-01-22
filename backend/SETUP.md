# Quick Setup Guide - Restaurant App Backend

## 🚀 Getting Started

### Step 1: Install Dependencies
Open terminal in the backend folder and run:
```bash
cd backend
npm install
```

### Step 2: Setup Environment Variables
1. Copy `.env.example` to create `.env` file:
   ```bash
   copy .env.example .env
   ```

2. Open `.env` file and add your MongoDB Atlas URL:
   ```
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/restaurant-db?retryWrites=true&w=majority
   PORT=5000
   JWT_SECRET=change-this-to-a-random-secret-key
   ```

### Step 3: Get MongoDB Atlas Connection String
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up/Login
3. Create a new cluster (Free tier available)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<username>`, `<password>`, and `<cluster-url>` in your `.env` file

### Step 4: Start the Backend Server
```bash
# Development mode (auto-reload on changes)
npm run dev

# OR Production mode
npm start
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server is running on port 5000
```

## 📡 Testing the API

Server is running at: `http://localhost:5000`

Test the server is running:
```
GET http://localhost:5000/
```

## 🔗 Next Steps - Connect Frontend to Backend

Update your frontend API calls to use `http://localhost:5000/...` (no `/api` prefix). Note auth endpoints are `/register` and `/login`.

Example in your React components:
```javascript
// Login example
const response = await fetch('http://localhost:5000/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});

// Order example
const response = await fetch('http://localhost:5000/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ customerName, phone, address, items, totalPrice })
});
```

## 📂 Backend Structure Created

```
backend/
├── middleware/
│   └── auth.js              # JWT authentication
├── routes/
│   ├── auth.js              # Login & Registration
│   ├── orders.js            # Food orders
│   ├── donations.js         # Food & money donations
│   ├── feedback.js          # Customer feedback
│   └── reservations.js      # Table bookings
├── schema/
│   ├── User.js              # User model
│   ├── Order.js             # Order model
│   ├── Donation.js          # Donation model
│   ├── Feedback.js          # Feedback model
│   └── Reservation.js       # Reservation model
├── .env.example             # Template for environment variables
├── .gitignore              # Files to ignore in git
├── package.json            # Dependencies
├── README.md               # Full documentation
└── server.js               # Main server file
```

## ✅ All Features Implemented

Based on your frontend, the backend supports:
- ✅ User Registration (Membership)
- ✅ User Login
- ✅ Food Orders
- ✅ Food Donations
- ✅ Money Donations
- ✅ Customer Feedback
- ✅ Table Reservations

## 🛠️ Tools Used

- **Express.js** - Web framework
- **MongoDB** - Database (via Mongoose)
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests (for frontend)

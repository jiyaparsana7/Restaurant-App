# Restaurant App Backend

Backend API server for the Restaurant Application built with Express.js and MongoDB.

## Features

- **User Authentication**: Register and login with JWT tokens
- **Order Management**: Place and track food orders
- **Donations**: Support for food and money donations
- **Feedback System**: Customer feedback collection
- **Table Reservations**: Book tables at different locations

## Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcryptjs for password hashing

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   - Copy `.env.example` to `.env`
   - Add your MongoDB Atlas connection string
   - Update JWT secret key

3. **Start the Server**
   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
-- `POST /register` - Register new user
-- `POST /login` - User login

### Orders
- `POST /orders` - Create new order
- `GET /orders` - Get all orders
- `GET /orders/:id` - Get order by ID
- `PATCH /orders/:id/status` - Update order status

### Donations
-- `POST /donations/food` - Submit food donation
-- `POST /donations/money` - Submit money donation
-- `GET /donations` - Get all donations
-- `GET /donations/type/:type` - Get donations by type

### Feedback
-- `POST /feedback` - Submit feedback
-- `GET /feedback` - Get all feedback
-- `GET /feedback/:id` - Get feedback by ID

### Reservations
-- `POST /reservations` - Create table reservation
-- `GET /reservations` - Get all reservations
-- `GET /reservations/:id` - Get reservation by ID
-- `PATCH /reservations/:id/status` - Update reservation status
-- `DELETE /reservations/:id` - Cancel reservation

## Project Structure

```
backend/
├── middleware/
│   └── auth.js          # JWT authentication middleware
├── routes/
│   ├── auth.js          # Authentication routes
│   ├── orders.js        # Order management routes
│   ├── donations.js     # Donation routes
│   ├── feedback.js      # Feedback routes
│   └── reservations.js  # Reservation routes
├── schema/
│   ├── User.js          # User model
│   ├── Order.js         # Order model
│   ├── Donation.js      # Donation model
│   ├── Feedback.js      # Feedback model
│   └── Reservation.js   # Reservation model
├── .env.example         # Environment variables template
├── .gitignore          # Git ignore file
├── package.json        # Dependencies
└── server.js           # Main server file
```

## MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and add it to `.env`

## Server Port

Default port: `5000`

Server will run at: `http://localhost:5000`

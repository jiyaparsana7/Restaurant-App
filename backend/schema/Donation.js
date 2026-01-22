const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['food', 'money'],
    required: true
  },
  // Food donation fields
  foodName: String,
  quantity: String,
  ngoName: String,
  yourName: String,
  pickupAddress: String,
  contactNumber: String,
  // Money donation fields
  name: String,
  email: String,
  amount: Number,
  method: String,
  message: String,
  donationDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Donation', donationSchema);

const express = require('express');
const router = express.Router();
const Donation = require('../schema/Donation');

// Create food donation
router.post('/food', async (req, res) => {
  try {
    const { foodName, quantity, ngoName, yourName, pickupAddress, contactNumber } = req.body;

    const donation = new Donation({
      type: 'food',
      foodName,
      quantity,
      ngoName,
      yourName,
      pickupAddress,
      contactNumber
    });

    await donation.save();

    res.status(201).json({
      message: 'Food donation recorded successfully',
      donation
    });
  } catch (error) {
    res.status(500).json({ message: 'Error recording food donation', error: error.message });
  }
});

// Create money donation
router.post('/money', async (req, res) => {
  try {
    const { name, email, amount, method, message } = req.body;

    const donation = new Donation({
      type: 'money',
      name,
      email,
      amount,
      method,
      message
    });

    await donation.save();

    res.status(201).json({
      message: 'Money donation recorded successfully',
      donation
    });
  } catch (error) {
    res.status(500).json({ message: 'Error recording money donation', error: error.message });
  }
});

// Get all donations
router.get('/', async (req, res) => {
  try {
    const donations = await Donation.find().sort({ donationDate: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching donations', error: error.message });
  }
});

// Get donations by type
router.get('/type/:type', async (req, res) => {
  try {
    const donations = await Donation.find({ type: req.params.type }).sort({ donationDate: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching donations', error: error.message });
  }
});

module.exports = router;

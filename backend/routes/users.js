const express = require('express');
const User = require('../models/User');
const Trip = require('../models/Trip');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user profile with trips
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    const trips = await Trip.find({ user: req.user._id }).sort({ createdAt: -1 });
    
    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
      },
      trips
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

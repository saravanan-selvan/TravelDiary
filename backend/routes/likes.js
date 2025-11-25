const express = require('express');
const Like = require('../models/Like');
const Trip = require('../models/Trip');
const Notification = require('../models/Notification');
const auth = require('../middleware/auth');

const router = express.Router();

// Like a trip
router.post('/trip/:tripId', auth, async (req, res) => {
  try {
    const tripId = req.params.tripId;
    
    // Check if trip exists and is public
    const trip = await Trip.findById(tripId);
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    if (!trip.isPublic) {
      return res.status(403).json({ message: 'Cannot like private trip' });
    }

    // Check if user already liked this trip
    const existingLike = await Like.findOne({ user: req.user._id, trip: tripId });
    if (existingLike) {
      return res.status(400).json({ message: 'Trip already liked' });
    }

    // Create new like
    const like = new Like({
      user: req.user._id,
      trip: tripId
    });

    await like.save();

    // Update trip likes count
    await Trip.findByIdAndUpdate(tripId, { $inc: { likesCount: 1 } });

    // Create notification for trip owner (if not the same user)
    if (trip.user.toString() !== req.user._id.toString()) {
      const notification = new Notification({
        recipient: trip.user,
        sender: req.user._id,
        type: 'like',
        trip: tripId,
        message: `${req.user.name} liked your trip "${trip.title}"`
      });
      await notification.save();
    }

    res.status(201).json({ message: 'Trip liked successfully' });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Trip already liked' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Unlike a trip
router.delete('/trip/:tripId', auth, async (req, res) => {
  try {
    const tripId = req.params.tripId;
    
    const like = await Like.findOneAndDelete({ user: req.user._id, trip: tripId });
    if (!like) {
      return res.status(404).json({ message: 'Like not found' });
    }

    // Update trip likes count
    await Trip.findByIdAndUpdate(tripId, { $inc: { likesCount: -1 } });

    res.json({ message: 'Trip unliked successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Check if user liked a trip
router.get('/trip/:tripId/status', auth, async (req, res) => {
  try {
    const like = await Like.findOne({ user: req.user._id, trip: req.params.tripId });
    res.json({ liked: !!like });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get likes for a trip
router.get('/trip/:tripId', async (req, res) => {
  try {
    const likes = await Like.find({ trip: req.params.tripId })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(likes);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;



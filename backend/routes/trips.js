const express = require('express');
const Trip = require('../models/Trip');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all trips for logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const trips = await Trip.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all public trips for community feed
router.get('/public', async (req, res) => {
  try {
    const trips = await Trip.find({ isPublic: true })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single trip
router.get('/:id', auth, async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id).populate('user', 'name email');
    
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    // Check if user owns the trip or if it's public
    if (trip.user._id.toString() !== req.user._id && !trip.isPublic) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(trip);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new trip
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, location, date, images, isPublic } = req.body;

    const trip = new Trip({
      title,
      description,
      location,
      date,
      images: images || [],
      isPublic: isPublic || false,
      user: req.user._id
    });

    await trip.save();
    await trip.populate('user', 'name email');

    res.status(201).json(trip);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update trip
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, description, location, date, images, isPublic } = req.body;

    const trip = await Trip.findById(req.params.id);
    
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    // Check if user owns the trip
    if (trip.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    trip.title = title || trip.title;
    trip.description = description || trip.description;
    trip.location = location || trip.location;
    trip.date = date || trip.date;
    trip.images = images || trip.images;
    trip.isPublic = isPublic !== undefined ? isPublic : trip.isPublic;

    await trip.save();
    await trip.populate('user', 'name email');

    res.json(trip);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete trip
router.delete('/:id', auth, async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    // Check if user owns the trip
    if (trip.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await Trip.findByIdAndDelete(req.params.id);
    res.json({ message: 'Trip deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

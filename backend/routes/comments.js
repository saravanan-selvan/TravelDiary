const express = require('express');
const Comment = require('../models/Comment');
const Trip = require('../models/Trip');
const Notification = require('../models/Notification');
const auth = require('../middleware/auth');

const router = express.Router();

// Get comments for a trip
router.get('/trip/:tripId', async (req, res) => {
  try {
    const comments = await Comment.find({ trip: req.params.tripId })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add comment to a trip
router.post('/', auth, async (req, res) => {
  try {
    const { content, tripId } = req.body;

    
    const trip = await Trip.findById(tripId);
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    if (!trip.isPublic) {
      return res.status(403).json({ message: 'Cannot comment on private trip' });
    }

    const comment = new Comment({
      content,
      user: req.user._id,
      trip: tripId
    });

    await comment.save();
    await comment.populate('user', 'name email');

    // Update trip comments count
    await Trip.findByIdAndUpdate(tripId, { $inc: { commentsCount: 1 } });

    // Create notification for trip owner (if not the same user)
    if (trip.user.toString() !== req.user._id.toString()) {
      const notification = new Notification({
        recipient: trip.user,
        sender: req.user._id,
        type: 'comment',
        trip: tripId,
        comment: comment._id,
        message: `${req.user.name} commented on your trip "${trip.title}"`
      });
      await notification.save();
    }

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Like a comment
router.post('/:commentId/like', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    // Check if user already liked this comment
    if (comment.likes.includes(req.user._id)) {
      return res.status(400).json({ message: 'Comment already liked' });
    }

    comment.likes.push(req.user._id);
    await comment.save();

    res.json({ message: 'Comment liked successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Unlike a comment
router.delete('/:commentId/like', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    comment.likes.pull(req.user._id);
    await comment.save();

    res.json({ message: 'Comment unliked successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete comment (only by comment author or trip owner)
router.delete('/:commentId', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    // Check if user is comment author or trip owner
    const trip = await Trip.findById(comment.trip);
    if (comment.user.toString() !== req.user._id.toString() && 
        trip.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }

    await Comment.findByIdAndDelete(req.params.commentId);
    
    // Update trip comments count
    await Trip.findByIdAndUpdate(comment.trip, { $inc: { commentsCount: -1 } });

    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;



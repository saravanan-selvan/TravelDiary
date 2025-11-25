const express = require('express');
const multer = require('multer');
const auth = require('../middleware/auth');
const { storage } = require('../config/cloudinary');

const router = express.Router();
const upload = multer({ storage });

router.post('/image', auth, upload.single('image'), (req, res) => {
  if (!req.file?.path) {
    return res.status(400).json({ message: 'No image provided' });
  }

  res.status(201).json({
    url: req.file.path,
    publicId: req.file.filename,
  });
});

module.exports = router;


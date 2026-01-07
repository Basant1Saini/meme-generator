const express = require('express');
const router = express.Router();
const Meme = require('../models/Meme');

// Get all memes
router.get('/', async (req, res) => {
  try {
    const memes = await Meme.find().sort({ createdAt: -1 });
    res.json(memes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new meme
router.post('/', async (req, res) => {
  try {
    const meme = new Meme(req.body);
    const savedMeme = await meme.save();
    res.status(201).json(savedMeme);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get meme by ID
router.get('/:id', async (req, res) => {
  try {
    const meme = await Meme.findById(req.params.id);
    if (!meme) {
      return res.status(404).json({ message: 'Meme not found' });
    }
    res.json(meme);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
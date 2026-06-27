const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Outfit = require('../models/Outfit');

// @route   POST api/outfits
// @desc    Create a new outfit
// @access  Private
router.post('/', auth, async (req, res) => {
  const { name, items, harmonyScore, harmonyFeedback } = req.body;

  try {
    const newOutfit = new Outfit({
      userId: req.user.id,
      name,
      items,
      harmonyScore,
      harmonyFeedback
    });

    const outfit = await newOutfit.save();
    res.json(outfit);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/outfits
// @desc    Get all outfits of the logged-in user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const outfits = await Outfit.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(outfits);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/outfits/:id
// @desc    Delete an outfit
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const outfit = await Outfit.findById(req.params.id);

    if (!outfit) {
      return res.status(404).json({ msg: 'Outfit not found' });
    }

    // Make sure user owns outfit
    if (outfit.userId.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    await outfit.deleteOne();

    res.json({ msg: 'Outfit removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Outfit not found' });
    }
    res.status(500).send('Server error');
  }
});

module.exports = router;

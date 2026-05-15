const express = require('express');
const router = express.Router();
const Guide = require('../models/Guide');

// Get all guides with filtering
router.get('/', async (req, res, next) => {
  try {
    const { category, lang = 'en', page = 1, limit = 10 } = req.query;
    const query = {};

    if (category) {
      query.category = category;
    }

    const guides = await Guide.find(query)
      .select(`title.${lang} content.${lang} category icon`)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Guide.countDocuments(query);

    res.json({
      success: true,
      data: guides,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get guide by ID
router.get('/:id', async (req, res, next) => {
  try {
    const { lang = 'en' } = req.query;
    const guide = await Guide.findById(req.params.id)
      .select(`title.${lang} content.${lang} category icon tips.${lang}`);

    if (!guide) {
      return res.status(404).json({
        success: false,
        message: 'Guide not found'
      });
    }

    res.json({
      success: true,
      data: guide
    });
  } catch (error) {
    next(error);
  }
});

// Get guides by category
router.get('/category/:category', async (req, res, next) => {
  try {
    const { lang = 'en' } = req.query;
    const guides = await Guide.find({ category: req.params.category })
      .select(`title.${lang} content.${lang} category icon`);

    res.json({
      success: true,
      count: guides.length,
      data: guides
    });
  } catch (error) {
    next(error);
  }
});

// Create new guide (admin only)
router.post('/', async (req, res, next) => {
  try {
    const guide = new Guide(req.body);
    await guide.save();

    res.status(201).json({
      success: true,
      data: guide
    });
  } catch (error) {
    next(error);
  }
});

// Update guide (admin only)
router.put('/:id', async (req, res, next) => {
  try {
    const guide = await Guide.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!guide) {
      return res.status(404).json({
        success: false,
        message: 'Guide not found'
      });
    }

    res.json({
      success: true,
      data: guide
    });
  } catch (error) {
    next(error);
  }
});

// Delete guide (admin only)
router.delete('/:id', async (req, res, next) => {
  try {
    const guide = await Guide.findByIdAndDelete(req.params.id);

    if (!guide) {
      return res.status(404).json({
        success: false,
        message: 'Guide not found'
      });
    }

    res.json({
      success: true,
      message: 'Guide deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

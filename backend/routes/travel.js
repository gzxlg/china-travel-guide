const express = require('express');
const router = express.Router();
const Travel = require('../models/Travel');

// Get all travel destinations
router.get('/', async (req, res, next) => {
  try {
    const { city, category, lang = 'en', page = 1, limit = 10 } = req.query;
    const query = {};

    if (city) query.city = city;
    if (category) query.category = category;

    const destinations = await Travel.find(query)
      .select(`name.${lang} description.${lang} city category images rating price`)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ rating: -1 });

    const total = await Travel.countDocuments(query);

    res.json({
      success: true,
      data: destinations,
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

// Get destination by ID
router.get('/:id', async (req, res, next) => {
  try {
    const { lang = 'en' } = req.query;
    const destination = await Travel.findById(req.params.id)
      .select(`name.${lang} description.${lang} city category images rating price address.${lang} openingHours tips.${lang}`);

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found'
      });
    }

    res.json({
      success: true,
      data: destination
    });
  } catch (error) {
    next(error);
  }
});

// Search destinations
router.get('/search/:query', async (req, res, next) => {
  try {
    const { lang = 'en' } = req.query;
    const searchQuery = req.params.query;

    const destinations = await Travel.find(
      { $text: { $search: searchQuery } },
      { score: { $meta: 'textScore' } }
    )
      .select(`name.${lang} description.${lang} city category images rating`)
      .sort({ score: { $meta: 'textScore' } })
      .limit(20);

    res.json({
      success: true,
      count: destinations.length,
      data: destinations
    });
  } catch (error) {
    next(error);
  }
});

// Get popular destinations
router.get('/popular/list', async (req, res, next) => {
  try {
    const { lang = 'en', limit = 10 } = req.query;
    const destinations = await Travel.find({ rating: { $gte: 4.5 } })
      .select(`name.${lang} description.${lang} city category images rating`)
      .sort({ rating: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      count: destinations.length,
      data: destinations
    });
  } catch (error) {
    next(error);
  }
});

// Create new destination (admin only)
router.post('/', async (req, res, next) => {
  try {
    const destination = new Travel(req.body);
    await destination.save();

    res.status(201).json({
      success: true,
      data: destination
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

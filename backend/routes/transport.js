const express = require('express');
const router = express.Router();
const Transport = require('../models/Transport');

// Get all transport guides
router.get('/', async (req, res, next) => {
  try {
    const { city, type, lang = 'en' } = req.query;
    const query = {};

    if (city) query.city = city;
    if (type) query.type = type;

    const guides = await Transport.find(query)
      .select(`title.${lang} description.${lang} type city icon`)
      .sort({ order: 1 });

    res.json({
      success: true,
      count: guides.length,
      data: guides
    });
  } catch (error) {
    next(error);
  }
});

// Get transport guide by ID
router.get('/:id', async (req, res, next) => {
  try {
    const { lang = 'en' } = req.query;
    const guide = await Transport.findById(req.params.id)
      .select(`title.${lang} description.${lang} type city icon content.${lang} tips.${lang} routes.${lang}`);

    if (!guide) {
      return res.status(404).json({
        success: false,
        message: 'Transport guide not found'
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

// Get transport by city
router.get('/city/:city', async (req, res, next) => {
  try {
    const { lang = 'en' } = req.query;
    const guides = await Transport.find({ city: req.params.city })
      .select(`title.${lang} description.${lang} type icon`)
      .sort({ order: 1 });

    res.json({
      success: true,
      count: guides.length,
      data: guides
    });
  } catch (error) {
    next(error);
  }
});

// Get transport types (subway, bus, taxi, etc.)
router.get('/types/list', async (req, res, next) => {
  try {
    const types = await Transport.distinct('type');

    res.json({
      success: true,
      data: types
    });
  } catch (error) {
    next(error);
  }
});

// Create transport guide (admin only)
router.post('/', async (req, res, next) => {
  try {
    const guide = new Transport(req.body);
    await guide.save();

    res.status(201).json({
      success: true,
      data: guide
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

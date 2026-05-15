const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');

// Get all payment guides
router.get('/', async (req, res, next) => {
  try {
    const { type, lang = 'en' } = req.query;
    const query = {};

    if (type) query.type = type;

    const guides = await Payment.find(query)
      .select(`title.${lang} content.${lang} type icon steps.${lang}`)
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

// Get payment guide by ID
router.get('/:id', async (req, res, next) => {
  try {
    const { lang = 'en' } = req.query;
    const guide = await Payment.findById(req.params.id)
      .select(`title.${lang} content.${lang} type icon steps.${lang} tips.${lang} warnings.${lang}`);

    if (!guide) {
      return res.status(404).json({
        success: false,
        message: 'Payment guide not found'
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

// Get payment types (WeChat, Alipay, Bank, etc.)
router.get('/types/list', async (req, res, next) => {
  try {
    const types = await Payment.distinct('type');

    res.json({
      success: true,
      data: types
    });
  } catch (error) {
    next(error);
  }
});

// Create payment guide (admin only)
router.post('/', async (req, res, next) => {
  try {
    const guide = new Payment(req.body);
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

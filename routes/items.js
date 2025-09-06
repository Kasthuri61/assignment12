// routes/items.js
const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// POST /items -> add one or multiple items
router.post('/', async (req, res) => {
  try {
    let items = req.body; // can be a single object or an array

    // if it's a single object, convert to array
    if (!Array.isArray(items)) items = [items];

    // validate each item
    for (const item of items) {
      if (!item.name) {
        return res.status(400).json({ error: 'Each item must have a name' });
      }
      // set defaults
      if (!item.quantity) item.quantity = 0;
      if (!item.price) item.price = 0;
    }

    // insert all items at once
    const savedItems = await Item.insertMany(items);
    res.status(201).json(savedItems);
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

// GET /items -> list all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

// GET /items/:id -> get a single item by ID
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

module.exports = router;



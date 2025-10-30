const express = require('express');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// GET /api/orders - Get user's orders
router.get('/', authenticateToken, async (req, res) => {
  try {
    const orders = await Order.getByUserId(req.user.id);
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/orders - Create order from cart
router.post('/', authenticateToken, async (req, res) => {
  try {
    // Get cart items
    const cartItems = await Cart.getByUserId(req.user.id);
    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Calculate total
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Create order
    const order = await Order.create(req.user.id, total, cartItems.map(item => ({
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.price
    })));

    res.status(201).json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

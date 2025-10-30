const express = require('express');
const Cart = require('../models/Cart');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// GET /api/cart - Get user's cart
router.get('/', authenticateToken, async (req, res) => {
  try {
    const cartItems = await Cart.getByUserId(req.user.id);
    res.json(cartItems);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/cart - Add item to cart
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const cartItem = await Cart.addItem(req.user.id, productId, quantity);
    res.status(201).json(cartItem);
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/cart/:productId - Update cart item quantity
router.put('/:productId', authenticateToken, async (req, res) => {
  try {
    const { quantity } = req.body;
    const cartItem = await Cart.updateQuantity(req.user.id, req.params.productId, quantity);
    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }
    res.json(cartItem);
  } catch (error) {
    console.error('Error updating cart item:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/cart/:productId - Remove item from cart
router.delete('/:productId', authenticateToken, async (req, res) => {
  try {
    const cartItem = await Cart.removeItem(req.user.id, req.params.productId);
    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

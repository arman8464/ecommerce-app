import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCartItems = async (req, res, next) => {
  try {
    const cartItems = await Cart.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Product,
          attributes: ['id', 'name', 'price', 'image', 'countInStock']
        }
      ]
    });
    res.json(cartItems);
  } catch (error) {
    next(error);
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res, next) => {
  try {
    const { productId, qty } = req.body;

    const product = await Product.findByPk(productId);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    const itemExists = await Cart.findOne({
      where: { userId: req.user.id, productId }
    });

    if (itemExists) {
      itemExists.qty += qty;
      await itemExists.save();
      res.status(200).json(itemExists);
    } else {
      const cartItem = await Cart.create({
        userId: req.user.id,
        productId,
        qty
      });
      res.status(201).json(cartItem);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update cart item
// @route   PUT /api/cart/:id
// @access  Private
const updateCartItem = async (req, res, next) => {
  try {
    const { qty } = req.body;
    const cartItem = await Cart.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (cartItem) {
      cartItem.qty = qty;
      await cartItem.save();
      res.json(cartItem);
    } else {
      res.status(404);
      throw new Error('Cart item not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
const removeFromCart = async (req, res, next) => {
  try {
    const cartItem = await Cart.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (cartItem) {
      await cartItem.destroy();
      res.json({ message: 'Item removed from cart' });
    } else {
      res.status(404);
      throw new Error('Cart item not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Clear user cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = async (req, res, next) => {
  try {
    await Cart.destroy({
      where: { userId: req.user.id }
    });
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    next(error);
  }
};

export {
  getCartItems,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};

import Order from '../models/Order.js';
import OrderItem from '../models/OrderItem.js';
import User from '../models/User.js';
import Cart from '../models/Cart.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res, next) => {
  try {
    const { orderItems, shippingPrice, taxPrice, totalPrice, paymentMethod } = req.body;

    if (orderItems && orderItems.length === 0) {
      res.status(400);
      throw new Error('No order items');
    } else {
      const order = await Order.create({
        userId: req.user.id,
        paymentMethod,
        taxPrice,
        shippingPrice,
        totalPrice,
      });

      // Insert Order Items
      for (const item of orderItems) {
        await OrderItem.create({
          name: item.name,
          qty: item.qty,
          image: item.image,
          price: item.price,
          productId: item.productId,
          orderId: order.id,
        });
      }

      // Clear the user's cart after creating the order
      await Cart.destroy({ where: { userId: req.user.id } });

      res.status(201).json(order);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        { model: User, attributes: ['name', 'email'] },
        { model: OrderItem }
      ]
    });

    if (order) {
      // Check if user is the orders owner or an admin
      if (order.userId === req.user.id || req.user.isAdmin) {
        res.json(order);
      } else {
        res.status(401);
        throw new Error('Not authorized to view this order');
      }
    } else {
      res.status(404);
      throw new Error('Order not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update order to paid (simulated)
// @route   PUT /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id);

    if (order) {
      order.isPaid = true;
      order.paidAt = new Date();
      // Assume req.body contains fake payment details
      await order.save();
      res.json(order);
    } else {
      res.status(404);
      throw new Error('Order not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update order to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id);

    if (order) {
      order.isDelivered = true;
      order.deliveredAt = new Date();
      await order.save();
      res.json(order);
    } else {
      res.status(404);
      throw new Error('Order not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/mine
// @access  Private
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      include: [{ model: OrderItem }]
    });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      include: [{ model: User, attributes: ['id', 'name'] }]
    });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

export {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  getMyOrders,
  getOrders,
};

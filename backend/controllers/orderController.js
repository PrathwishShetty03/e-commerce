const Order = require("../models/Order");

exports.placeOrder = async (req, res) => {
  const { products, totalAmount } = req.body;

  const order = await Order.create({
    user: req.user,
    products,
    totalAmount
  });

  res.json(order);
};

exports.getOrders = async (req, res) => {
  const orders = await Order.find({
    user: req.user
  });

  res.json(orders);
};
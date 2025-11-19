const { validationResult } = require('express-validator');
const Restaurant = require('../models/Restaurant');
const { deleteCache } = require('../utils/cache');

exports.listRestaurants = async (req, res) => {
  const restaurants = await Restaurant.find({});
  return res.json(restaurants);
};

exports.getRestaurant = async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) {
    return res.status(404).json({ message: 'Restaurant not found' });
  }
  return res.json(restaurant);
};

exports.createRestaurant = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const restaurant = await Restaurant.create({ ...req.body, ownerId: req.user.sub });
  await deleteCache('restaurants:*');
  return res.status(201).json(restaurant);
};

exports.addMenuItem = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) {
    return res.status(404).json({ message: 'Restaurant not found' });
  }
  if (restaurant.ownerId.toString() !== req.user.sub) {
    return res.status(403).json({ message: 'Not authorized to modify this restaurant' });
  }
  restaurant.menu.push(req.body);
  await restaurant.save();
  await deleteCache('restaurants:*');
  return res.status(201).json(restaurant);
};


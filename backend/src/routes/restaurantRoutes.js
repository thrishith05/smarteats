const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const cacheMiddleware = require('../middleware/cache');
const restaurantController = require('../controllers/restaurantController');

const router = express.Router();

router.get('/', cacheMiddleware(() => 'restaurants:list', 120), restaurantController.listRestaurants);
router.get(
  '/:id',
  cacheMiddleware((req) => `restaurants:${req.params.id}`, 120),
  restaurantController.getRestaurant
);
router.post(
  '/',
  auth(['restaurant_owner']),
  [body('name').notEmpty(), body('location').notEmpty()],
  restaurantController.createRestaurant
);
router.post(
  '/:id/menu',
  auth(['restaurant_owner']),
  [body('name').notEmpty(), body('price').isNumeric()],
  restaurantController.addMenuItem
);

module.exports = router;


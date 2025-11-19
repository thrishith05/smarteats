const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/authController');

const router = express.Router();

router.post(
  '/register',
  [
    body('name').notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('role').isIn(['customer', 'restaurant_owner', 'delivery_agent']),
  ],
  authController.register
);

router.post('/login', [body('email').isEmail(), body('password').notEmpty()], authController.login);

module.exports = router;


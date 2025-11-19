const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('../backend/src/models/User');
const Restaurant = require('../backend/src/models/Restaurant');

dotenv.config({ path: '../.env' });

async function seed() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/smarteats');
  await User.deleteMany();
  await Restaurant.deleteMany();

  const owner = await User.create({
    name: 'Demo Owner',
    email: 'owner@smarteats.com',
    passwordHash: await bcrypt.hash('password123', 10),
    role: 'restaurant_owner',
  });

  await Restaurant.create({
    name: 'Smart Burgers',
    location: 'Remote City',
    cuisine: 'Burgers',
    ownerId: owner._id,
    menu: [
      { name: 'Classic Burger', price: 8.99, description: 'Lettuce, tomato, cheese' },
      { name: 'Veggie Burger', price: 9.5, description: 'Plant-based goodness' },
    ],
  });

  // eslint-disable-next-line no-console
  console.log('Seed completed');
  await mongoose.disconnect();
}

seed().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});


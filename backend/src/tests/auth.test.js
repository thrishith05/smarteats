const request = require('supertest');
const bcrypt = require('bcryptjs');
const app = require('../app');
const User = require('../models/User');

describe('Auth API', () => {
  it('registers a user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Jane', email: 'jane@example.com', password: 'secret1', role: 'customer' });
    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
  });

  it('logs in a user', async () => {
    await User.create({
      name: 'John',
      email: 'john@example.com',
      passwordHash: await bcrypt.hash('secret2', 10),
      role: 'customer',
    });
    const res = await request(app).post('/api/auth/login').send({ email: 'john@example.com', password: 'secret2' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});


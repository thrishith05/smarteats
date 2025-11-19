const request = require('supertest');
const app = require('../app');

async function registerOwner() {
  const res = await request(app)
    .post('/api/auth/register')
    .send({ name: 'Owner', email: 'owner@example.com', password: 'secret1', role: 'restaurant_owner' });
  return res.body.token;
}

describe('Restaurant API', () => {
  it('creates and fetches restaurants', async () => {
    const token = await registerOwner();
    const createRes = await request(app)
      .post('/api/restaurants')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Testaurant', location: 'NYC' });
    expect(createRes.status).toBe(201);

    const listRes = await request(app).get('/api/restaurants');
    expect(listRes.status).toBe(200);
    expect(listRes.body).toHaveLength(1);
  });
});


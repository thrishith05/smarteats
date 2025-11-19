const request = require('supertest');
const app = require('../app');

async function setupData() {
  const customerRes = await request(app)
    .post('/api/auth/register')
    .send({ name: 'Customer', email: 'cust@example.com', password: 'secret1', role: 'customer' });
  const ownerRes = await request(app)
    .post('/api/auth/register')
    .send({ name: 'Owner', email: 'owner2@example.com', password: 'secret1', role: 'restaurant_owner' });
  const restaurantRes = await request(app)
    .post('/api/restaurants')
    .set('Authorization', `Bearer ${ownerRes.body.token}`)
    .send({ name: 'Order Place', location: 'SF' });
  const menuRes = await request(app)
    .post(`/api/restaurants/${restaurantRes.body._id}/menu`)
    .set('Authorization', `Bearer ${ownerRes.body.token}`)
    .send({ name: 'Pizza', price: 10 });
  const latestMenuItem = menuRes.body.menu[menuRes.body.menu.length - 1];
  return { customerToken: customerRes.body.token, restaurantId: restaurantRes.body._id, menuItemId: latestMenuItem._id };
}

describe('Order API', () => {
  it('creates an order', async () => {
    const { customerToken, restaurantId, menuItemId } = await setupData();
    const res = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        restaurantId,
        items: [{ menuItemId, qty: 1 }],
        deliveryAddress: '123 Street',
      });
    expect(res.status).toBe(201);
    expect(res.body.total).toBe(10);
  });
});


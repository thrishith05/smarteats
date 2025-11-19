import client from './client';

export const fetchRestaurants = () => client.get('/api/restaurants').then((res) => res.data);
export const fetchRestaurant = (id) => client.get(`/api/restaurants/${id}`).then((res) => res.data);
export const login = (payload) => client.post('/api/auth/login', payload).then((res) => res.data);
export const register = (payload) => client.post('/api/auth/register', payload).then((res) => res.data);
export const createOrder = (payload) => client.post('/api/orders', payload).then((res) => res.data);
export const fetchOrder = (id) => client.get(`/api/orders/${id}`).then((res) => res.data);
export const fetchDeliveryOrders = () => client.get('/api/delivery/available').then((res) => res.data);
export const acceptDeliveryOrder = (id) =>
  client.post(`/api/delivery/${id}/accept`).then((res) => res.data);


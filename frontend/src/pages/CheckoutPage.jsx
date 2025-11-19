import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';
import { createOrder } from '../api';

function CheckoutPage() {
  const { items, clear } = useCartStore();
  const { user } = useAuthStore();
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!items.length) return;
    const payload = {
      restaurantId: items[0].restaurantId,
      items: items.map((item) => ({ menuItemId: item.menuItemId, qty: item.qty })),
      deliveryAddress: address,
    };
    try {
      const order = await createOrder(payload);
      clear();
      setMessage(`Order placed! ID: ${order._id}`);
      navigate(`/orders/${order._id}`);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to place order');
    }
  };

  if (!user) return <p>Please log in to checkout.</p>;

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Delivery Details</h2>
      <label htmlFor="address">Address</label>
      <input id="address" value={address} onChange={(e) => setAddress(e.target.value)} required />
      <button type="submit" disabled={!items.length}>
        Place Order
      </button>
      {message && <p>{message}</p>}
    </form>
  );
}

export default CheckoutPage;


import { useEffect, useState } from 'react';
import { acceptDeliveryOrder, fetchDeliveryOrders } from '../api';

function DeliveryDashboard() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');

  const load = () => fetchDeliveryOrders().then(setOrders);

  useEffect(() => {
    load();
  }, []);

  const accept = async (orderId) => {
    try {
      await acceptDeliveryOrder(orderId);
      setMessage('Order accepted');
      load();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to accept order');
    }
  };

  return (
    <div>
      <h2>Available Orders</h2>
      {orders.map((order) => (
        <div key={order._id} className="card">
          <p>Order #{order._id}</p>
          <p>Status: {order.status}</p>
          <button type="button" onClick={() => accept(order._id)}>
            Accept
          </button>
        </div>
      ))}
      {message && <p>{message}</p>}
    </div>
  );
}

export default DeliveryDashboard;


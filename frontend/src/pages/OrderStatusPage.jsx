import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchOrder } from '../api';

function OrderStatusPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let interval;
    const load = () =>
      fetchOrder(id)
        .then((data) => {
          setOrder(data);
          setError('');
        })
        .catch(() => setError('Unable to fetch order'));
    load();
    interval = setInterval(load, 5000);
    return () => clearInterval(interval);
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!order) return <p>Loading order...</p>;

  return (
    <div>
      <h2>Order #{order._id}</h2>
      <p>Status: {order.status}</p>
      <ul>
        {order.history.map((item) => (
          <li key={item.timestamp}>{item.status}</li>
        ))}
      </ul>
    </div>
  );
}

export default OrderStatusPage;


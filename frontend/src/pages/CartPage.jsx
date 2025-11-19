import { Link } from 'react-router-dom';
import useCartStore from '../store/cartStore';

function CartPage() {
  const { items, removeItem } = useCartStore();
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (!items.length)
    return (
      <div>
        <p>Your cart is empty.</p>
        <Link to="/restaurants">Browse restaurants</Link>
      </div>
    );

  return (
    <div>
      <h2>Your Cart</h2>
      <ul>
        {items.map((item) => (
          <li key={item.menuItemId}>
            {item.name} x {item.qty} - ${item.price * item.qty}
            <button type="button" onClick={() => removeItem(item.menuItemId)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p>Total: ${total.toFixed(2)}</p>
      <Link to="/checkout" className="btn">
        Proceed to checkout
      </Link>
    </div>
  );
}

export default CartPage;


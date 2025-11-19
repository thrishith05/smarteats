import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchRestaurant } from '../api';
import useCartStore from '../store/cartStore';

function RestaurantDetailPage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    fetchRestaurant(id)
      .then(setRestaurant)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!restaurant) return <p>Restaurant not found</p>;

  return (
    <div>
      <h2>{restaurant.name}</h2>
      <p>{restaurant.location}</p>
      <ul>
        {restaurant.menu.map((item) => (
          <li key={item._id} className="menu-item">
            <div>
              <strong>{item.name}</strong> - ${item.price}
            </div>
            <button
              type="button"
              onClick={() =>
                addItem({
                  menuItemId: item._id,
                  name: item.name,
                  price: item.price,
                  restaurantId: restaurant._id,
                })
              }
            >
              Add to cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RestaurantDetailPage;


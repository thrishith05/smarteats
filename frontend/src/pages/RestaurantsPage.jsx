import { useEffect, useState } from 'react';
import RestaurantCard from '../components/RestaurantCard';
import { fetchRestaurants } from '../api';

function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants()
      .then(setRestaurants)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading restaurants...</p>;

  return (
    <div className="grid">
      {restaurants.map((restaurant) => (
        <RestaurantCard key={restaurant._id} restaurant={restaurant} />
      ))}
    </div>
  );
}

export default RestaurantsPage;


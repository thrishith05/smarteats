import { Link } from 'react-router-dom';

function RestaurantCard({ restaurant }) {
  return (
    <div className="card">
      <h3>{restaurant.name}</h3>
      <p>{restaurant.cuisine}</p>
      <p>{restaurant.location}</p>
      <Link to={`/restaurants/${restaurant._id}`}>View menu</Link>
    </div>
  );
}

export default RestaurantCard;


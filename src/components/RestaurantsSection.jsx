import restaurants from '../data/restaurants';
import RestaurantCard from './RestaurantCard';
import '../styles/restaurants.css';

function RestaurantsSection() {
  return (
    <section className="container restaurant-section">
      <div className="section-title">
        <h2>🍽 Popular Restaurants</h2>
        <a href="#">
          View All <i className="bi bi-arrow-right-circle"></i>
        </a>
      </div>

      <div className="restaurants-grid">
        {restaurants.map((restaurant, index) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} index={index} />
        ))}
      </div>
    </section>
  );
}

export default RestaurantsSection;

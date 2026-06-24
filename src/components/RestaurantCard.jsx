function RestaurantCard({ restaurant, onOrder, index = 0 }) {
  return (
    <div className="card restaurant-card" style={{ animationDelay: `${index * 0.15}s` }}>
      <div className="position-relative">
        <img src={restaurant.image} className="card-img-top" alt={restaurant.name} />
        <span className="offer">{restaurant.offer}</span>
        <span className="time">
          <i className="bi bi-clock"></i> {restaurant.time}
        </span>
      </div>

      <div className="card-body">
        <h5>{restaurant.name}</h5>
        <div className="category">{restaurant.category}</div>

        <div className="bottom">
          <strong>{restaurant.price}</strong>
          <div className="rating">★ {restaurant.rating}</div>
        </div>

        <div className="delivery">Free Delivery</div>

        <button className="order-btn" onClick={() => onOrder?.(restaurant)}>
          Order Now
        </button>
      </div>
    </div>
  );
}

export default RestaurantCard;

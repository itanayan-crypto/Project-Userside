import { useRef } from 'react';
import categories from '../data/categories';
import '../styles/categories.css';

const SCROLL_AMOUNT = 300;

function CategorySlider() {
  const sliderRef = useRef(null);

  function scrollByAmount(amount) {
    sliderRef.current?.scrollBy({ left: amount, behavior: 'smooth' });
  }

  return (
    <section className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Top Categories</h3>
        <a href="#" className="text-decoration-none fw-semibold view-all">
          View All <i className="bi bi-arrow-right-circle"></i>
        </a>
      </div>

      <div className="category-wrapper">
        <button className="scroll-btn left" onClick={() => scrollByAmount(-SCROLL_AMOUNT)} aria-label="Scroll left">
          <i className="bi bi-chevron-left"></i>
        </button>

        <div className="category-slider" ref={sliderRef}>
          {categories.map((category) => (
            <div className="category-card" key={category.id}>
              <img src={category.image} alt={category.name} />
              <p>{category.name}</p>
            </div>
          ))}
        </div>

        <button className="scroll-btn right" onClick={() => scrollByAmount(SCROLL_AMOUNT)} aria-label="Scroll right">
          <i className="bi bi-chevron-right"></i>
        </button>
      </div>
    </section>
  );
}

export default CategorySlider;

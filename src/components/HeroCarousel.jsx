import { useState, useEffect, useCallback } from 'react';
import food3 from '../assets/images/food3.jpg';
import '../styles/carousel.css';

const SLIDES = [
  {
    id: 'pizza',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9FcuwJuy4g2FShtBGQXWN3ohhohZbPcf_-gJQ2FFY6sefD9MEuCsI87Xo&s=10',
    title: 'Delicious Pizza',
    subtitle: 'Hot • Fresh • Cheesy',
    buttonText: 'Order Now',
  },
  {
    id: 'burger',
    image:
      'https://img.magnific.com/free-photo/beef-burger-lettuce-tomato-cucumber-olives-french-fries-side-view_141793-12131.jpg?semt=ais_hybrid&w=740&q=80',
    title: 'Spicy Burger',
    subtitle: 'Fresh Ingredients Everyday',
    buttonText: 'Explore Menu',
  },
  {
    id: 'bowl',
    image: food3,
    title: 'Healthy Bowl',
    subtitle: 'Healthy • Fresh • Organic',
    buttonText: 'Shop Now',
  },
];

const AUTO_ADVANCE_MS = 3000;

function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((nextIndex) => {
    setIndex((nextIndex + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="container-fluid p-0">
      <div
        id="foodCarousel"
        className="carousel slide carousel-fade"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="carousel-indicators">
          {SLIDES.map((slide, slideIndex) => (
            <button
              key={slide.id}
              type="button"
              className={slideIndex === index ? 'active' : ''}
              onClick={() => goTo(slideIndex)}
              aria-label={`Go to slide ${slideIndex + 1}`}
            />
          ))}
        </div>

        <div className="carousel-inner">
          {SLIDES.map((slide, slideIndex) => (
            <div key={slide.id} className={`carousel-item ${slideIndex === index ? 'active' : ''}`}>
              <img src={slide.image} className="img-fluid object-fit-fill d-block w-100" alt={slide.title} />
              <div className="carousel-caption">
                <h1>{slide.title}</h1>
                <p>{slide.subtitle}</p>
                <button className="btn btn-warning btn-lg">{slide.buttonText}</button>
              </div>
            </div>
          ))}
        </div>

        <button className="carousel-control-prev" type="button" onClick={() => goTo(index - 1)}>
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button className="carousel-control-next" type="button" onClick={() => goTo(index + 1)}>
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  );
}

export default HeroCarousel;

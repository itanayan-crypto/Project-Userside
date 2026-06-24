import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/navbar.css';

const LOCATIONS = [
  'Nagpur, Maharashtra',
  'Noida, Delhi',
  'Bengaluru, Karnataka',
  'Hyderabad, Telangana',
  'Ahmedabad, Gujarat',
  'Panaji, Goa',
];

function Navbar({ cartCount = 3, onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0]);
  const [searchValue, setSearchValue] = useState('');
  const locationRef = useRef(null);

  // Close the location dropdown when clicking outside of it.
  useEffect(() => {
    function handleClickOutside(event) {
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setLocationOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSearchKeyUp(event) {
    if (event.key === 'Enter') {
      onSearch?.(searchValue);
    }
  }

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container-fluid">
        <Link className="logo" to="/">
          <div className="logo-icon">
            <i className="bi bi-shop"></i>
          </div>
          <div className="logo-text">
            Food<span>Mitra</span>
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse justify-content-between nav-collapse-spacing ${menuOpen ? 'show' : ''}`}>
          <div className="dropdown location-dropdown" ref={locationRef}>
            <button
              id="locationBtn"
              className="location-btn dropdown-toggle"
              type="button"
              onClick={() => setLocationOpen((open) => !open)}
              aria-expanded={locationOpen}
            >
              <i className="bi bi-geo-alt-fill"></i>
              <span>{selectedLocation}</span>
            </button>

            <ul className={`dropdown-menu ${locationOpen ? 'show' : ''}`}>
              {LOCATIONS.map((location) => (
                <li key={location}>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={(event) => {
                      event.preventDefault();
                      setSelectedLocation(location);
                      setLocationOpen(false);
                    }}
                  >
                    {location}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="search-box search-box-spacing">
            <i className="bi bi-search"></i>
            <input
              type="text"
              id="search"
              placeholder="Search food, restaurants, cuisines..."
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              onKeyUp={handleSearchKeyUp}
            />
          </div>
        </div>

        <div className="nav-icons">
          <div className="nav-item-custom">
            <span className="offer-tag">
              <i className="bi bi-ticket-perforated-fill me-2"></i>
              Flat 50% OFF
            </span>
          </div>

          <div className="nav-item-custom">
            <div className="cart-badge">{cartCount}</div>
            <i className="bi bi-cart3"></i>
            <span>Cart</span>
          </div>

          <div className="nav-item-custom">
            <i className="bi bi-bag-check"></i>
            <span>Orders</span>
          </div>

          <div className="nav-item-custom">
            <Link to="/login" className="text-dark text-decoration-none d-flex flex-column align-items-center">
              <i className="bi bi-person-circle fs-4"></i>
              <span>Login</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

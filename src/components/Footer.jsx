import { useEffect, useRef, useState } from 'react';
import '../styles/footer.css';

const QUICK_LINKS = ['Home', 'Restaurants', 'Offers', 'Categories', 'Cart'];
const SUPPORT_LINKS = ['Help Center', 'Track Order', 'Refund Policy', 'Privacy Policy', 'Terms & Conditions'];

function Footer() {
  const [visible, setVisible] = useState(false);
  const footerRef = useRef(null);

  // Fade the footer in once it scrolls into view, mirroring the original site.
  useEffect(() => {
    function handleScroll() {
      if (!footerRef.current) return;
      const footerTop = footerRef.current.getBoundingClientRect().top;
      if (footerTop < window.innerHeight - 100) {
        setVisible(true);
      }
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <footer className={`footer ${visible ? 'footer-visible' : ''}`} ref={footerRef}>
      <div className="container">
        <div className="row gy-5">
          <div className="col-lg-4 col-md-6">
            <a className="logo footer-logo" href="#">
              <div className="logo-icon">
                <i className="bi bi-shop"></i>
              </div>
              <div className="logo-text1">
                Food<span className="text-danger">Mitra</span>
              </div>
            </a>

            <p className="footer-text">
              FoodMitra is your trusted food delivery platform offering delicious meals, groceries, tiffin services,
              catering, and lightning-fast delivery.
            </p>

            <div className="social-icons">
              <a href="#" className="facebook" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="instagram" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="whatsapp" aria-label="WhatsApp">
                <i className="bi bi-whatsapp"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h4>Quick Links</h4>
            <ul>
              {QUICK_LINKS.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h4>Customer Support</h4>
            <ul>
              {SUPPORT_LINKS.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h4>Contact Us</h4>
            <p>
              <i className="bi bi-geo-alt-fill"></i> Nagpur, Maharashtra
            </p>
            <p>
              <i className="bi bi-envelope-fill"></i> support@foodmitra.com
            </p>
            <p>
              <i className="bi bi-telephone-fill"></i> +91 98765 43210
            </p>
            <p>
              <i className="bi bi-clock-fill"></i> 24×7 Support
            </p>
          </div>
        </div>

        <hr />

        <div className="copyright text-center">© 2026 FoodMitra | Made with ❤️ in India</div>
      </div>
    </footer>
  );
}

export default Footer;

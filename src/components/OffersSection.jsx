import offers from '../data/offers';
import '../styles/offers.css';

function OffersSection() {
  return (
    <section className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">🔥 Best Offers For You</h2>
        <a href="#" className="view-all">
          View All <i className="bi bi-arrow-right-circle"></i>
        </a>
      </div>

      <div className="row g-4">
        {offers.map((offer, index) => (
          <div className="col-lg-3 col-md-6" key={offer.id}>
            <div className={`offer-card ${offer.color}`} style={{ animationDelay: `${index * 0.2}s` }}>
              <img src={offer.image} className="img-fluid object-fit-fill offer-img" alt={offer.title} />
              <h3>{offer.title}</h3>
              <p>{offer.subtitle}</p>
              <button className={`btn ${offer.buttonClass} rounded-pill`}>{offer.code}</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OffersSection;

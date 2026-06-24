import services from '../data/services';
import '../styles/services.css';

function ServicesSection() {
  return (
    <section className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">✨ Our Services</h2>
        <a href="#" className="view-all">
          View All <i className="bi bi-arrow-right-circle"></i>
        </a>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div className="card restaurant-card service-card" key={service.id}>
            <img src={service.image} className="card-img-top" alt={service.title} />
            <div className="card-body">
              <div>
                <h5>{service.title}</h5>
                <div className="category">{service.subtitle}</div>
                <p className="service-desc">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
              <button className="order-btn">Learn More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesSection;

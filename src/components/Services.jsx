import "./Services.css";

function Services() {
  const services = [
    { icon: "🔧", title: "Denting & Painting", color: "#dc2626" },
    { icon: "⚙️", title: "Tuning & Maintenance" },
    { icon: "⚡", title: "Electrician" },
    { icon: "✨", title: "Detailing & Polishing" },
    { icon: "🏠", title: "Home Car Inspection" },
    { icon: "💰", title: "Sale & Purchase" },
    { icon: "🚗", title: "Recovery Services" },
  ];

  return (
    <section className="services">
      <div className="container">
        <div className="services-grid">
          <div className="services-list">
            <p className="services-label">OUR SERVICES</p>
            <h2 className="services-title">Explore Our Services</h2>
            <ul className="service-items">
              {services.map((service, index) => (
                <li
                  key={index}
                  className="service-item"
                  style={service.color ? { background: service.color } : {}}
                >
                  <span className="service-icon">{service.icon}</span>
                  <span className="service-name">{service.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="services-content">
            <div className="services-image">
              <img
                src="https://images.pexels.com/photos/4489743/pexels-photo-4489743.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Service"
              />
            </div>
            <div className="services-info">
              <h3 className="info-title">
                15 Years Of Experience In Auto Repair Service
              </h3>
              <p className="info-description">
                Since your car is more than just a car, we believe that it
                deserves quality care. We provide a comprehensive range of
                repair services to help you keep your ride in mint condition.
              </p>
              <button className="btn-read-more">READ MORE</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;

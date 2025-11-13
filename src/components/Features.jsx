import "./Features.css";

function Features() {
  const features = [
    {
      icon: "⚙️",
      title: "Quality Servicing",
      description: "Convenient and quick pickup that works with your schedule",
    },
    {
      icon: "👥",
      title: "Expert Workers",
      description: "We make sure our workers are licensed and certified",
    },
    {
      icon: "🔧",
      title: "Modern Equipment",
      description: "We use the best material that is available in the market",
    },
  ];

  return (
    <section className="features">
      <div className="container">
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <a href="#" className="feature-link">
                Read More
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;

import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">
              WE ARE A TEAM OF TALENTED ENGINEERS AND AUTOMOTIVE
            </p>
            <h1 className="hero-title">
              Car Repair And
              <br />
              Maintenance
            </h1>
            <button className="btn-hero">LEARN MORE</button>
          </div>
        </div>
      </div>
      <button className="hero-arrow hero-arrow-left">‹</button>
      <button className="hero-arrow hero-arrow-right">›</button>
    </section>
  );
}

export default Hero;

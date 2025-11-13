import "./About.css";

function About() {
  return (
    <section className="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image">
            <img
              src="https://images.pexels.com/photos/4489737/pexels-photo-4489737.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Auto Repair"
            />
            <div className="about-badge">
              <div className="badge-number">15</div>
              <div className="badge-text">
                <span>YEARS</span>
                <span>Experience</span>
              </div>
            </div>
          </div>
          <div className="about-content">
            <p className="about-label">ABOUT US</p>
            <h2 className="about-title">
              Auto Repair Garage Is The Best Place For Your Auto Care
            </h2>
            <p className="about-description">
              We are a team of trained mechanics, diesel fitters and technicians
              who are passionate about cars and are dedicated to provide
              outstanding auto care services to the people living in the United
              Arab Emirates. We provide a wide range of car services for the
              people living in the United Arab Emirates.
            </p>
            <ul className="about-features">
              <li>
                <span className="feature-number">01</span>
                <div className="feature-text">
                  <h4>Convenient Service</h4>
                  <p>
                    Lorem ipsum dolor sit adip scing elit sed do eiusm tempor
                  </p>
                </div>
              </li>
              <li>
                <span className="feature-number">02</span>
                <div className="feature-text">
                  <h4>Experienced Expert</h4>
                  <p>
                    Lorem ipsum dolor sit adip scing elit sed do eiusm tempor
                  </p>
                </div>
              </li>
              <li>
                <span className="feature-number">03</span>
                <div className="feature-text">
                  <h4>Reasonable Price</h4>
                  <p>
                    Lorem ipsum dolor sit adip scing elit sed do eiusm tempor
                  </p>
                </div>
              </li>
            </ul>
            <button className="btn-learn-more">LEARN MORE</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

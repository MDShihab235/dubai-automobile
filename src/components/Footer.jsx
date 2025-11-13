import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-column">
              <h3 className="footer-title">Address</h3>
              <ul className="footer-list">
                <li>
                  <span className="icon">📍</span>
                  <span>
                    {" "}
                    Al Qusais Industrial Area - Al Qusais Industrial Area 1 -
                    Dubai - United Arab Emirates
                  </span>
                </li>
                <li>
                  <span className="icon">📞</span>
                  <span>+971501555476</span>
                </li>
                <li>
                  <span className="icon">✉️</span>
                  <span>info@merbehautorepair.ae</span>
                </li>
              </ul>
              <div className="social-links">
                <a href="#" className="social-icon">
                  f
                </a>
                <a href="#" className="social-icon">
                  t
                </a>
                <a href="#" className="social-icon">
                  in
                </a>
                <a href="#" className="social-icon">
                  yt
                </a>
              </div>
            </div>
            <div className="footer-column">
              <h3 className="footer-title">Opening Hours</h3>
              <ul className="footer-list">
                <li>
                  <span>Mon-Fri</span>
                  <span className="hours">08:00 AM - 05:00 PM</span>
                </li>
                <li>
                  <span>Saturday</span>
                  <span className="hours">09:00 AM - 05:00 PM</span>
                </li>
                <li>
                  <span>Sunday</span>
                  <span className="hours">Closed</span>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h3 className="footer-title">Services</h3>
              <ul className="footer-list services-list">
                <li>
                  <a href="#">Performance Upgrade</a>
                </li>
                <li>
                  <a href="#">Transmission Repair</a>
                </li>
                <li>
                  <a href="#">Brake Repair & Service</a>
                </li>
                <li>
                  <a href="#">Engine Service & Repair</a>
                </li>
                <li>
                  <a href="#">Tires & Wheel Balancing</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>© Merbeh Auto Repair Garage. All Right Reserved.</p>
        </div>
      </div>
      <a href="#" className="whatsapp-float">
        <span className="whatsapp-icon">💬</span>
      </a>
    </footer>
  );
}

export default Footer;

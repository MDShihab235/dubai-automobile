import "./ContactSection.css";

function ContactSection() {
  return (
    <section className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="contact-title">
              Certified and Award Winning Car Repair Service Provider
            </h2>
            <p className="contact-description">
              Lorem ipsum dolor sit amet consectetuer adipiscing elit sed diam
              nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam
              erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci
              tation.
            </p>
          </div>
          <div className="contact-form-wrapper">
            <div className="form-header">
              <h3>Contact For A Service</h3>
            </div>
            <form className="contact-form">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Message" rows="4" required></textarea>
              <button type="submit" className="btn-submit">
                CONTACT NOW
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;

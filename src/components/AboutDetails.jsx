import React from "react";
import "./about.css";

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="overlay">
          <h1>About Us</h1>
          <p>Home / Pages / About</p>
        </div>
      </section>

      {/* Quality Section */}
      <section className="qualities">
        <div className="quality-card">
          <i className="fa-solid fa-wrench icon"></i>
          <h3>Quality Servicing</h3>
          <p>Customer satisfaction is our number 1 priority</p>
          <a href="#contact">Reach Us</a>
        </div>

        <div className="quality-card">
          <i className="fa-solid fa-users icon"></i>
          <h3>Expert Workers</h3>
          <p>We make sure our workers are delivering the best</p>
          <a href="#contact">Reach Us</a>
        </div>

        <div className="quality-card">
          <i className="fa-solid fa-screwdriver-wrench icon"></i>
          <h3>Modern Equipment</h3>
          <p>We use the best material that's available out there</p>
          <a href="#contact">Reach Us</a>
        </div>
      </section>

      {/* About Info Section */}
      <section className="about-info">
        <div className="about-image">
          <div className="experience-box">
            <h2>15</h2>
            <p>Years Experience</p>
          </div>
        </div>

        <div className="about-text">
          <h4>About Us</h4>
          <h2>
            <span>Adnan Auto Repair Garage</span> Is The Best Place For Your
            Auto Care
          </h2>
          <p>
            We are a small team of mechanics, electricians, and technicians who
            started our business venture in Pakistan. We are rapidly growing and
            now opening the doors of our services to the people living in the
            United Arab Emirates. We provide:
          </p>
          <ul>
            <li>
              <b>01</b> Professional & Expert — Experienced team members that
              aid you in finding what’s the best for your need
            </li>
            <li>
              <b>02</b> Quality Servicing Center — High-quality services that
              are cost-effective
            </li>
            <li>
              <b>03</b> Customer Comfort — Assistance that you need right at the
              comfort of your home
            </li>
          </ul>
          <button className="learn-btn">Learn More</button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-box">
          <h3>15+</h3>
          <p>Years Experience</p>
        </div>
        <div className="stat-box">
          <h3>10+</h3>
          <p>Expert Technicians</p>
        </div>
        <div className="stat-box">
          <h3>84+</h3>
          <p>Satisfied Clients</p>
        </div>
        <div className="stat-box">
          <h3>98+</h3>
          <p>Completed Projects</p>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <h4>Our Technicians</h4>
        <h2>Our Expert Technicians</h2>
        <div className="team-grid">
          {[
            { name: "Muhammad Shafique", role: "Garage Manager" },
            { name: "Ghyas Ahmed", role: "Denting & Painting" },
            { name: "Sadaat Ahmed", role: "Mechanic" },
            { name: "Abo Ali", role: "Electrician" },
          ].map((tech, index) => (
            <div className="team-member" key={index}>
              <div className="avatar"></div>
              <h3>{tech.name}</h3>
              <p>{tech.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-columns">
          <div>
            <h3>Address</h3>
            <p>Al Quoz, Dubai, UAE</p>
            <p>📞 +971 509483571</p>
            <p>✉️ info@adnanautos.com</p>
          </div>
          <div>
            <h3>Opening Hours</h3>
            <p>Monday - Sunday:</p>
            <p>09:00 AM - 09:00 PM</p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              <li>Denting & Painting</li>
              <li>Tuning & Maintenance</li>
              <li>Detailing & Polishing</li>
              <li>Electrician</li>
              <li>Home Car Inspection</li>
              <li>Sale And Purchase</li>
            </ul>
          </div>
        </div>
        <p className="copyright">
          © Adnan Auto Repair Garage. Designed by HTML Codex | Distributed by
          ThemeWagon
        </p>
      </footer>
    </div>
  );
};

export default About;

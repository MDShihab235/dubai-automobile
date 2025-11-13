import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="header-top-left">
            <span className="header-info">
              <i className="icon-location"></i> Al Qusais Industrial Area - Al
              Qusais Industrial Area 1 - Dubai - United Arab Emirates
            </span>
            <span className="header-info">
              <i className="icon-clock"></i> Open: Mon-Sat: 8:00 am - 5:00 pm
            </span>
          </div>
          <div className="header-top-right">
            <span className="phone">+971501555476</span>
            <div className="social-icons">
              <a href="#">
                <i className="icon-facebook"></i>
              </a>
              <a href="#">
                <i className="icon-twitter"></i>
              </a>
              <a href="#">
                <i className="icon-instagram"></i>
              </a>
              <a href="#">
                <i className="icon-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
      <nav className="header-nav">
        <div className="container">
          <div className="logo">
            <i className="icon-garage"></i>
            <span> Merbeh Auto Repairing Garage</span>
          </div>
          <ul className="nav-menu">
            <li>
              <a href="#home" className="active">
                HOME
              </a>
            </li>
            <li>
              <a href="#about">ABOUT</a>
            </li>
            <li>
              <a href="#services">SERVICES</a>
            </li>
            <li>
              <a href="#contact">CONTACT</a>
            </li>
          </ul>
          <button className="btn-appointment">GET A QUOTE</button>
        </div>
      </nav>
    </header>
  );
}

export default Header;

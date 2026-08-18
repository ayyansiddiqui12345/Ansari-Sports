import "./Footer.css";

function Footer() {
  const whatsappUrl = "https://wa.me/923158171101";

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Main Footer */}
        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">

            <a href="#home" className="footer-logo">

              <span className="footer-logo-mark">
                <span>A</span>
              </span>

              <span className="footer-logo-name">
                <strong>ANSARI</strong>
                <small>SPORTS SHOP</small>
              </span>

            </a>

            <p>
              Quality sports equipment and accessories
              for players who take their game seriously.
            </p>

          </div>


          {/* Navigation */}
          <div className="footer-section">

            <span className="footer-title">
              NAVIGATION
            </span>

            <a href="#about">
              About
            </a>

            <a href="#sports">
              Sports
            </a>

            <a href="#equipment">
              Equipment
            </a>

            <a href="#why-us">
              Why Us
            </a>

            <a href="#contact">
              Contact
            </a>

          </div>


          {/* Contact */}
          <div className="footer-section footer-contact">

            <span className="footer-title">
              CONTACT
            </span>

            <p>
              R-120, Gulshan-e-Millat,
              <br />
              near Bagh-e-Korangi,
              <br />
              adjacent to Caltex Petrol Pump,
              <br />
              Karachi, Pakistan
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-link"
            >
              0315 8171101
              <span>↗</span>
            </a>

          </div>


          {/* Order */}
          <div className="footer-section footer-order">

            <span className="footer-title">
              READY TO PLAY?
            </span>

            <h3>
              GET YOUR
              <br />
              <span>GAME ON.</span>
            </h3>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-order-button"
            >
              <span>ORDER ON WHATSAPP</span>
              <span>↗</span>
            </a>

          </div>

        </div>


        {/* Divider */}
        <div className="footer-divider"></div>


        {/* Bottom */}
        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} ANSARI SPORTS SHOP
          </span>

          <span className="footer-tagline">
            BUILT FOR THE GAME.
          </span>

          <a href="#home">
            BACK TO TOP <span>↑</span>
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
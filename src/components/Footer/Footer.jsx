import "./Footer.css";

function Footer() {
  const whatsappUrl = "https://wa.me/923168937463";

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* =================================
            TOP BRAND STATEMENT
        ================================= */}

        <div className="footer-hero">

          <div className="footer-hero-label">
            <span>PRIME GEAR / 2026</span>
            <span className="footer-hero-line"></span>
            <span>ONLINE SPORTS EQUIPMENT</span>
          </div>

          <h2>
            PLAY AT
            <span> YOUR PRIME.</span>
          </h2>

        </div>


        {/* =================================
            MAIN FOOTER
        ================================= */}

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">

            <a
              href="#home"
              className="footer-logo"
            >

              <span className="footer-logo-mark">
                PG
              </span>

              <span className="footer-logo-name">
                <strong>PRIME</strong>
                <small>GEAR</small>
              </span>

            </a>

            <p>
              Premium sports equipment and accessories
              for athletes, players and everyone who
              takes their game seriously.
            </p>

            <span className="footer-online">
              ● ONLINE ORDERS AVAILABLE
            </span>

          </div>


          {/* Navigation */}
          <div className="footer-section">

            <span className="footer-title">
              EXPLORE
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

            <a href="#order">
              Order
            </a>

          </div>


          {/* Contact */}
          <div className="footer-section">

            <span className="footer-title">
              CONNECT
            </span>

            <span className="footer-detail">
              ONLINE / WHATSAPP
            </span>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-whatsapp"
            >
              0315 8171101
              <span>↗</span>
            </a>

            <span className="footer-detail footer-delivery">
              DELIVERY AVAILABLE
              <br />
              SHARE YOUR LOCATION
              <br />
              FOR ACCURATE DELIVERY
            </span>

          </div>


          {/* Order CTA */}
          <div className="footer-section footer-order">

            <span className="footer-title">
              READY TO PLAY?
            </span>

            <h3>
              GET YOUR
              <br />
              <span>GEAR ON.</span>
            </h3>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-order-button"
            >
              <span>ORDER ON WHATSAPP</span>

              <span className="footer-button-arrow">
                ↗
              </span>
            </a>

          </div>

        </div>


        {/* =================================
            DIVIDER
        ================================= */}

        <div className="footer-divider"></div>


        {/* =================================
            BOTTOM
        ================================= */}

        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} PRIME GEAR
          </span>

          <span className="footer-tagline">
            PLAY AT YOUR PRIME.
          </span>

          <a href="#home">
            BACK TO TOP
            <span>↑</span>
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
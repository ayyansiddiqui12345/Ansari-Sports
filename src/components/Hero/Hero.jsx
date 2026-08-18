import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Background */}
      <div className="hero-background">
        <div className="hero-image"></div>
        <div className="hero-overlay"></div>
      </div>

      {/* Decorative Elements */}
      <div className="hero-glow"></div>
      <div className="hero-grid"></div>


      {/* Main Content */}
      <div className="hero-container">

        <div className="hero-content">

          {/* Eyebrow */}
          <div className="hero-eyebrow">
            <span className="eyebrow-line"></span>

            <span>
              EST. ANSARI SPORTS SHOP
            </span>
          </div>


          {/* Heading */}
          <h1 className="hero-title">
            GEAR UP.
            <br />

            <span>PLAY HARD.</span>
          </h1>


          {/* Description */}
          <p className="hero-description">
            Premium sports equipment and accessories for
            athletes, enthusiasts, and teams. Everything you
            need to stay ready for the game.
          </p>


          {/* Actions */}
          <div className="hero-actions">

            <a
              href="#equipment"
              className="hero-button primary"
            >
              <span>EXPLORE EQUIPMENT</span>
              <span className="button-arrow">↗</span>
            </a>


            <a
              href="#contact"
              className="hero-button secondary"
            >
              <span>VISIT OUR SHOP</span>
              <span className="button-arrow">↗</span>
            </a>

          </div>

        </div>

      </div>


      {/* Bottom Information */}
      <div className="hero-bottom">

        {/* Scroll */}
        <div className="hero-scroll">
          <span className="scroll-line"></span>

          <span>
            SCROLL TO EXPLORE
          </span>
        </div>


        {/* Sports */}
        <div className="hero-sports">

          <span>CRICKET</span>
          <span>FOOTBALL</span>
          <span>BADMINTON</span>
          <span>FITNESS & TRAINING</span>

        </div>


        {/* Page Number */}
        <div className="hero-number">

          <span>01</span>

          <span>/</span>

          <span>06</span>

        </div>

      </div>

    </section>
  );
}

export default Hero;
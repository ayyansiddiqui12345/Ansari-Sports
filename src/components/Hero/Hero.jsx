import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Background */}
      <div className="hero-bg">
        <div className="hero-bg-image"></div>
        <div className="hero-bg-overlay"></div>
      </div>

      {/* Decorative glow */}
      <div className="hero-red-glow"></div>

      {/* Main Content */}
      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <div className="hero-tag">
            <span className="tag-dot"></span>
            PREMIUM SPORTS EQUIPMENT
          </div>

          <h1 className="hero-title">
            PLAY
            <span>AT YOUR</span>
            <strong>PRIME.</strong>
          </h1>

          <p className="hero-description">
            Elevate your game with premium sports equipment
            designed for players who demand more from every
            session, every match, and every moment.
          </p>

          <div className="hero-actions">

            <a
              href="#equipment"
              className="hero-btn hero-btn-primary"
            >
              <span>EXPLORE GEAR</span>
              <span className="hero-btn-icon">↗</span>
            </a>

            <a
              href="#sports"
              className="hero-btn hero-btn-outline"
            >
              <span>OUR SPORTS</span>
              <span className="hero-btn-icon">↓</span>
            </a>

          </div>

          {/* Mini Stats */}
          <div className="hero-stats">

            <div className="hero-stat">
              <strong>05+</strong>
              <span>SPORTS</span>
            </div>

            <div className="hero-stat-divider"></div>

            <div className="hero-stat">
              <strong>100+</strong>
              <span>PRODUCTS</span>
            </div>

            <div className="hero-stat-divider"></div>

            <div className="hero-stat">
              <strong>PRO</strong>
              <span>QUALITY</span>
            </div>

          </div>

        </div>

        {/* Right Visual */}
        <div className="hero-visual">

          <div className="hero-visual-frame">

            <div className="hero-image"></div>

            <div className="hero-image-overlay"></div>

            {/* Vertical Label */}
            <div className="hero-vertical-label">
              PRIME GEAR / PERFORMANCE
            </div>

            {/* PG Mark */}
            <div className="hero-pg-mark">
              <span>P</span>
              <span>G</span>
            </div>

            {/* Floating Badge */}
            <div className="hero-badge">
              <span className="badge-small">
                BUILT FOR
              </span>

              <strong>
                ATHLETES
              </strong>

              <span className="badge-arrow">
                ↗
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="hero-bottom">

        <div className="hero-scroll">
          <span className="scroll-line"></span>
          <span>SCROLL TO EXPLORE</span>
        </div>

        <div className="hero-sports">
          <span>CRICKET</span>
          <span>FOOTBALL</span>
          <span>BADMINTON</span>
          <span>FITNESS</span>
          <span>SWIMMING</span>
        </div>

        <div className="hero-index">
          <span>01</span>
          <span className="index-line"></span>
          <span>06</span>
        </div>

      </div>

    </section>
  );
}

export default Hero;
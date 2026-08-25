import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        {/* Top Bar */}
        <div className="about-header">

          <div className="about-eyebrow">
            <span className="about-number">02</span>
            <span className="about-line"></span>
            <span>THE PRIME GEAR STANDARD</span>
          </div>

          <div className="about-location">
            <span className="location-pulse"></span>
            KARACHI / PAKISTAN
          </div>

        </div>


        {/* Main Content */}
        <div className="about-main">

          {/* Heading */}
          <div className="about-heading">

            <span className="about-small-title">
              WHO WE ARE
            </span>

            <h2>
              MADE
              <span>FOR</span>
              <strong>THE GAME.</strong>
            </h2>

          </div>


          {/* Text */}
          <div className="about-content">

            <p className="about-lead">
              Prime Gear is your destination for quality sports
              equipment, built for players who take their game
              seriously.
            </p>

            <p className="about-description">
              From the first training session to match day,
              we bring together reliable equipment and essential
              sports gear across multiple disciplines. Our goal
              is simple — give every athlete access to gear they
              can trust.
            </p>

            <a
              href="#equipment"
              className="about-button"
            >
              <span>EXPLORE OUR GEAR</span>
              <span>↗</span>
            </a>

          </div>

        </div>


        {/* Maroon Statement */}
        <div className="about-highlight">

          <div className="highlight-mark">
            PG
          </div>

          <div className="highlight-content">

            <span>OUR PHILOSOPHY</span>

            <h3>
              YOUR PERFORMANCE
              <br />
              <strong>STARTS WITH YOUR GEAR.</strong>
            </h3>

          </div>

          <div className="highlight-arrow">
            ↗
          </div>

        </div>


        {/* Values */}
        <div className="about-values">

          <div className="value-card">

            <div className="value-top">
              <span>01</span>
              <span>◆</span>
            </div>

            <h3>QUALITY</h3>

            <p>
              Equipment selected with durability,
              performance, and reliability in mind.
            </p>

          </div>


          <div className="value-card">

            <div className="value-top">
              <span>02</span>
              <span>◆</span>
            </div>

            <h3>VARIETY</h3>

            <p>
              A growing selection of gear for
              different sports, players, and goals.
            </p>

          </div>


          <div className="value-card">

            <div className="value-top">
              <span>03</span>
              <span>◆</span>
            </div>

            <h3>TRUST</h3>

            <p>
              Straightforward service focused on
              helping you find the right equipment.
            </p>

          </div>

        </div>


        {/* Bottom Statement */}
        <div className="about-footer">

          <div className="footer-line"></div>

          <p>
            GEAR UP.
            <span> PLAY HARD.</span>
            <strong> STAY PRIME.</strong>
          </p>

          <div className="footer-line"></div>

        </div>

      </div>

    </section>
  );
}

export default About;
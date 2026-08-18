import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        {/* Section Header */}
        <div className="about-top">

          <div className="about-label">
            <span>01</span>
            <span className="about-label-line"></span>
            <span>ABOUT US</span>
          </div>

          <div className="about-location">
            <span className="location-dot"></span>
            KARACHI, PAKISTAN
          </div>

        </div>


        {/* Main Content */}
        <div className="about-main">

          <div className="about-heading">

            <h2>
              BUILT FOR
              <br />
              <span>THE GAME.</span>
            </h2>

          </div>


          <div className="about-text">

            <p className="about-intro">
              Ansari Sports Shop is dedicated to providing athletes,
              players, and sports enthusiasts with quality equipment
              and accessories they can rely on.
            </p>

            <p>
              From everyday training to competitive matches, we bring
              together a wide range of sports essentials under one
              roof. Our focus is simple — quality products, honest
              service, and helping you find the right gear for your game.
            </p>

            <a href="#equipment" className="about-link">
              <span>DISCOVER OUR EQUIPMENT</span>
              <span className="about-link-arrow">↗</span>
            </a>

          </div>

        </div>


        {/* Divider */}
        <div className="about-divider"></div>


        {/* Stats */}
        <div className="about-stats">

          <div className="about-stat">
            <span className="stat-number">01</span>

            <div>
              <h3>QUALITY</h3>
              <p>
                Sports gear selected with performance and durability
                in mind.
              </p>
            </div>
          </div>


          <div className="about-stat">
            <span className="stat-number">02</span>

            <div>
              <h3>VARIETY</h3>
              <p>
                Equipment and accessories for multiple sports and
                activities.
              </p>
            </div>
          </div>


          <div className="about-stat">
            <span className="stat-number">03</span>

            <div>
              <h3>TRUST</h3>
              <p>
                Personal service focused on helping customers find
                the right gear.
              </p>
            </div>
          </div>

        </div>


        {/* Bottom Statement */}
        <div className="about-statement">

          <span className="statement-mark">“</span>

          <p>
            YOUR GAME.
            <span> YOUR GEAR.</span>
            <br />
            YOUR NEXT MOVE.
          </p>

        </div>

      </div>
    </section>
  );
}

export default About;
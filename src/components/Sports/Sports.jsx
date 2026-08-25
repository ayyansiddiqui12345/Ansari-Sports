import "./Sports.css";

const sports = [
  {
    number: "01",
    name: "CRICKET",
    shortName: "CRICKET",
    description:
      "From bats and balls to protective equipment, get match-ready with dependable cricket gear.",
    image:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&q=90",
    featured: true,
  },
  {
    number: "02",
    name: "FOOTBALL",
    shortName: "FOOTBALL",
    description:
      "Training and match essentials for players who never stop competing.",
    image:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "03",
    name: "BADMINTON",
    shortName: "BADMINTON",
    description:
      "Rackets, shuttlecocks and accessories for every level of play.",
    image:
      "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "04",
    name: "FITNESS",
    shortName: "FITNESS",
    description:
      "Training essentials designed to keep your workouts moving.",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "05",
    name: "SWIMMING",
    shortName: "SWIMMING",
    description:
      "Essential swimming accessories for training and performance.",
    image:
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1200&q=90",
  },
];

function Sports() {
  return (
    <section className="sports" id="sports">

      {/* Background decoration */}
      <div className="sports-bg-number">05</div>
      <div className="sports-red-glow"></div>

      <div className="sports-container">

        {/* Header */}
        <div className="sports-header">

          <div className="sports-heading-left">

            <div className="sports-eyebrow">
              <span>03</span>
              <span className="sports-line"></span>
              <span>SPORTS WE COVER</span>
            </div>

            <h2>
              FIND YOUR
              <span>ARENA.</span>
            </h2>

          </div>

          <div className="sports-header-right">

            <p>
              Whatever you play,
              <strong> play it at your prime.</strong>
            </p>

            <span>
              EXPLORE OUR SPORTS
            </span>

          </div>

        </div>


        {/* Featured Sport */}
        <div className="featured-sport">

          <img
            src={sports[0].image}
            alt={`${sports[0].name} equipment`}
          />

          <div className="featured-overlay"></div>

          <div className="featured-top">

            <span>
              {sports[0].number}
            </span>

            <span>
              PRIME / 01
            </span>

          </div>

          <div className="featured-content">

            <span className="featured-label">
              FEATURED SPORT
            </span>

            <h3>
              {sports[0].name}
            </h3>

            <p>
              {sports[0].description}
            </p>

            <a href="#equipment">
              <span>VIEW CRICKET GEAR</span>
              <span>↗</span>
            </a>

          </div>

        </div>


        {/* Other Sports */}
        <div className="sports-grid">

          {sports.slice(1).map((sport) => (
            <article
              className="sport-card"
              key={sport.number}
            >

              <div className="sport-image">

                <img
                  src={sport.image}
                  alt={`${sport.name} equipment`}
                />

                <div className="sport-image-overlay"></div>

                <span className="sport-number">
                  {sport.number}
                </span>

                <span className="sport-arrow">
                  ↗
                </span>

              </div>

              <div className="sport-content">

                <div className="sport-title-row">
                  <h3>{sport.name}</h3>

                  <span>
                    PRIME
                  </span>
                </div>

                <p>
                  {sport.description}
                </p>

                <div className="sport-bottom">

                  <span>
                    EQUIPMENT AVAILABLE
                  </span>

                  <span className="sport-bottom-arrow">
                    →
                  </span>

                </div>

              </div>

            </article>
          ))}

        </div>


        {/* CTA */}
        <div className="sports-cta">

          <div className="sports-cta-content">

            <span>
              NOT SURE WHAT YOU NEED?
            </span>

            <h3>
              LET'S FIND THE
              <strong> RIGHT GEAR.</strong>
            </h3>

          </div>

          <a
            href="https://wa.me/923168937463"
            target="_blank"
            rel="noopener noreferrer"
            className="sports-cta-button"
          >
            <span>ASK US ON WHATSAPP</span>
            <span>↗</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Sports;
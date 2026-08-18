import "./Sports.css";

const sports = [
  {
    number: "01",
    name: "CRICKET",
    description:
      "Bats, balls, gloves, protective gear and everything you need for the pitch.",
    image:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "02",
    name: "FOOTBALL",
    description:
      "Football equipment and accessories for training, matches and everyday play.",
    image:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "03",
    name: "BADMINTON",
    description:
      "Rackets, shuttlecocks, nets and accessories for players of every level.",
    image:
      "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "04",
    name: "FITNESS",
    description:
      "Training essentials and fitness accessories to support your workouts.",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=85",
  },
];

function Sports() {
  return (
    <section className="sports" id="sports">
      <div className="sports-container">

        <div className="sports-header">
          <div className="sports-label">
            <span>02</span>
            <span className="sports-label-line"></span>
            <span>OUR SPORTS</span>
          </div>

          <p className="sports-header-text">
            EQUIPMENT FOR EVERY
            <br />
            <span>PASSION.</span>
          </p>
        </div>

        <div className="sports-grid">
          {sports.map((sport) => (
            <article className="sport-card" key={sport.number}>

              <div className="sport-image">
                <img
                  src={sport.image}
                  alt={`${sport.name} equipment`}
                />

                <div className="sport-image-overlay"></div>

                <span className="sport-number">
                  {sport.number}
                </span>

                <span className="sport-card-arrow">
                  ↗
                </span>
              </div>

              <div className="sport-content">
                <h3>{sport.name}</h3>

                <p>{sport.description}</p>

                <span className="sport-category-label">
                  EQUIPMENT AVAILABLE IN STORE
                </span>
              </div>

            </article>
          ))}
        </div>

        <div className="sports-cta">

          <div>
            <span className="sports-cta-small">
              VISIT OUR SHOP
            </span>

            <h3>
              FIND YOUR
              <span> GAME.</span>
            </h3>
          </div>

          <a
            href="#contact"
            className="sports-cta-button"
          >
            <span>VISIT US</span>
            <span>↗</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Sports;
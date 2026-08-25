import "./Equipment.css";

const equipment = [
  {
    number: "01",
    category: "CRICKET",
    label: "CRICKET GEAR",
    items: "BATS · BALLS · GLOVES · PADS · HELMETS",
    image:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&q=90",
    featured: true,
  },
  {
    number: "02",
    category: "FOOTBALL",
    label: "FOOTBALL GEAR",
    items: "BALLS · FOOTWEAR · TRAINING · ACCESSORIES",
    image:
      "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "03",
    category: "BADMINTON",
    label: "BADMINTON GEAR",
    items: "RACKETS · SHUTTLES · NETS · GRIPS",
    image:
      "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "04",
    category: "SWIMMING",
    label: "SWIMMING GEAR",
    items: "GOGGLES · CAPS · SWIMWEAR · ACCESSORIES",
    image:
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "05",
    category: "FITNESS",
    label: "FITNESS & TRAINING",
    items: "TRAINING EQUIPMENT · RESISTANCE · ACCESSORIES",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=90",
  },
];

function Equipment() {
  return (
    <section className="equipment" id="equipment">

      <div className="equipment-container">

        {/* Header */}
        <div className="equipment-header">

          <div className="equipment-eyebrow">
            <span>04</span>
            <span className="equipment-line"></span>
            <span>THE PRIME GEAR COLLECTION</span>
          </div>

          <div className="equipment-heading">

            <span>BUILT TO</span>

            <strong>PERFORM.</strong>

          </div>

        </div>


        {/* Intro */}
        <div className="equipment-intro">

          <div className="equipment-intro-left">

            <span className="intro-label">
              EQUIPMENT / 2026
            </span>

            <p>
              The right equipment can change the way you play.
              Explore our selection of sports gear and training
              essentials, available directly from Prime Gear.
            </p>

          </div>

          <div className="equipment-intro-right">

            <span className="intro-dot"></span>

            <span>
              AVAILABLE IN STORE
            </span>

          </div>

        </div>


        {/* Featured Equipment */}
        <article className="equipment-featured">

          <img
            src={equipment[0].image}
            alt={equipment[0].label}
          />

          <div className="equipment-featured-overlay"></div>

          <div className="equipment-featured-top">

            <span>
              {equipment[0].number}
            </span>

            <span>
              PRIME GEAR / COLLECTION
            </span>

          </div>

          <div className="equipment-featured-content">

            <span>
              FEATURED COLLECTION
            </span>

            <h3>
              {equipment[0].category}
            </h3>

            <p>
              {equipment[0].items}
            </p>

            <a href="#order">
              <span>ASK ABOUT CRICKET GEAR</span>
              <span>↗</span>
            </a>

          </div>

        </article>


        {/* Equipment Grid */}
        <div className="equipment-grid">

          {equipment.slice(1).map((item) => (
            <article
              className="equipment-card"
              key={item.number}
            >

              <div className="equipment-image">

                <img
                  src={item.image}
                  alt={item.label}
                />

                <div className="equipment-image-overlay"></div>

                <div className="equipment-card-top">

                  <span>
                    {item.number}
                  </span>

                  <span>
                    ↗
                  </span>

                </div>

                <div className="equipment-card-name">
                  {item.category}
                </div>

              </div>

              <div className="equipment-content">

                <div>
                  <span>
                    {item.label}
                  </span>

                  <p>
                    {item.items}
                  </p>
                </div>

                <a href="#order">
                  →
                </a>

              </div>

            </article>
          ))}

        </div>


        {/* Bottom CTA */}
        <div className="equipment-banner">

          <div className="equipment-banner-mark">
            PG
          </div>

          <div className="equipment-banner-content">

            <span>
              CAN'T FIND WHAT YOU'RE LOOKING FOR?
            </span>

            <h3>
              WE'LL HELP YOU FIND
              <strong> THE RIGHT GEAR.</strong>
            </h3>

          </div>

          <a
            href="https://wa.me/923168937463"
            target="_blank"
            rel="noopener noreferrer"
            className="equipment-banner-button"
          >
            <span>ASK ON WHATSAPP</span>
            <span>↗</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Equipment;
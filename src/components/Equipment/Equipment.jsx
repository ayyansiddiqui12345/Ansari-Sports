import "./Equipment.css";

const equipment = [
  {
    number: "01",
    category: "CRICKET GEAR",
    items: "BATS · BALLS · GLOVES · PADS",
    image:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1400&q=85",
  },
  {
    number: "02",
    category: "FOOTBALL GEAR",
    items: "BALLS · FOOTWEAR · TRAINING · ACCESSORIES",
    image:
      "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=1400&q=85",
  },
  {
    number: "03",
    category: "BADMINTON",
    items: "RACKETS · SHUTTLES · NETS · GRIPS",
    image:
      "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1400&q=85",
  },
  {
    number: "04",
    category: "SWIMMING GEAR",
    items: "GOGGLES · CAPS · SWIMWEAR · ACCESSORIES",
    image:
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1400&q=85",
  },
  {
    number: "05",
    category: "FITNESS & TRAINING",
    items: "TRAINING EQUIPMENT · RESISTANCE · ACCESSORIES",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=85",
  },
];

function Equipment() {
  return (
    <section className="equipment" id="equipment">
      <div className="equipment-container">

        {/* Header */}
        <div className="equipment-header">

          <div className="equipment-label">
            <span>03</span>
            <span className="equipment-label-line"></span>
            <span>EQUIPMENT</span>
          </div>

          <div className="equipment-heading">
            <span>THE RIGHT</span>
            <strong>GEAR.</strong>
          </div>

        </div>


        {/* Introduction */}
        <div className="equipment-intro">

          <p>
            Whatever your sport, having the right equipment makes
            every session better. Explore our range of sports gear
            and accessories available at Ansari Sports Shop.
          </p>

          <span>
            AVAILABLE IN STORE
          </span>

        </div>


        {/* Equipment Cards */}
        <div className="equipment-list">

          {equipment.map((item) => (
            <article
              className="equipment-card"
              key={item.number}
            >

              <div className="equipment-image">

                <img
                  src={item.image}
                  alt={item.category}
                />

                <div className="equipment-image-overlay"></div>

                <span className="equipment-number">
                  {item.number}
                </span>

              </div>


              <div className="equipment-content">

                <div>
                  <h3>{item.category}</h3>

                  <p>{item.items}</p>
                </div>

              </div>

            </article>
          ))}

        </div>


        {/* Bottom Banner */}
        <div className="equipment-banner">

          <div className="equipment-banner-number">
            03 / 06
          </div>

          <div className="equipment-banner-content">

            <span>
              LOOKING FOR SOMETHING SPECIFIC?
            </span>

            <h3>
              VISIT THE SHOP
              <strong> OR CONTACT US.</strong>
            </h3>

          </div>

          <a
            href="#contact"
            className="equipment-banner-button"
          >
            <span>CONTACT US</span>
            <span>↗</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Equipment;
import "./Contact.css";

function Contact() {
  const whatsappUrl = "https://wa.me/923369751777";

  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        {/* Header */}
        <div className="contact-header">

          <div className="contact-label">
            <span>05</span>
            <span className="contact-label-line"></span>
            <span>FIND US</span>
          </div>

          <div className="contact-heading">
            <span>COME VISIT</span>
            <strong>THE SHOP.</strong>
          </div>

        </div>

        {/* Main Contact Area */}
        <div className="contact-main">

          {/* Contact Information */}
          <div className="contact-info">

            <span className="contact-eyebrow">
              ANSARI SPORTS SHOP
            </span>

            <h2>
              LET'S TALK
              <br />
              <span>SPORTS.</span>
            </h2>

            <p>
              Looking for a specific piece of equipment?
              Visit us at our shop or contact us directly
              on WhatsApp to ask about availability and ordering.
            </p>

            {/* Address */}
            <div className="contact-detail">

              <span className="contact-detail-number">
                01
              </span>

              <div>
                <span className="contact-detail-label">
                  SHOP ADDRESS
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
              </div>

            </div>

            {/* WhatsApp */}
            <div className="contact-detail">

              <span className="contact-detail-number">
                02
              </span>

              <div>
                <span className="contact-detail-label">
                  WHATSAPP
                </span>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +92 315 8171101
                </a>
              </div>

            </div>

          </div>

          {/* Map */}
          <div className="contact-map">

            <div className="map-placeholder">

              <div className="map-grid"></div>

              <div className="map-center">

                <div className="map-pin">
                  A
                </div>

                <div className="map-location">
                  <strong>ANSARI SPORTS</strong>
                  <span>GULSHAN-E-MILLAT</span>
                </div>

              </div>

              <div className="map-corner top-left">
                KARACHI
              </div>

              <div className="map-corner bottom-right">
                BAGH-E-KORANGI
              </div>

            </div>

            <a
              href="https://maps.app.goo.gl/evvQixor2ZTucELr5"
              target="_blank"
              rel="noopener noreferrer"
              className="map-button"
            >
              OPEN IN GOOGLE MAPS
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
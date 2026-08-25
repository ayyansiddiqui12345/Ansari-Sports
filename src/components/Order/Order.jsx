import "./Order.css";

function Order() {
  return (
    <section className="order" id="order">

      <div className="order-container">

        {/* Top Label */}
        <div className="order-top">

          <div className="order-eyebrow">
            <span>05</span>
            <span className="order-line"></span>
            <span>GET YOUR GEAR</span>
          </div>

          <span className="order-location">
            KARACHI / PAKISTAN
          </span>

        </div>


        {/* Main */}
        <div className="order-main">

          {/* Left */}
          <div className="order-heading">

            <span>READY TO</span>

            <strong>PLAY?</strong>

            <div className="order-heading-mark">
              PG
            </div>

          </div>


          {/* Right */}
          <div className="order-content">

            <span className="order-small">
              SIMPLE. DIRECT. PERSONAL.
            </span>

            <p>
              Tell us what you're looking for and our team
              will help you find the right equipment for your
              game. Order directly through WhatsApp.
            </p>


            <a
              href="https://wa.me/923158171101"
              target="_blank"
              rel="noopener noreferrer"
              className="order-button"
            >
              <span className="order-button-icon">
                ↗
              </span>

              <span>
                ORDER ON WHATSAPP
              </span>
            </a>


            <div className="order-note">

              <span className="order-note-dot"></span>

              <span>
                WE RESPOND DIRECTLY ON WHATSAPP
              </span>

            </div>

          </div>

        </div>


        {/* Bottom Stats */}
        <div className="order-bottom">

          <div>
            <span>01</span>
            <p>CHOOSE YOUR GEAR</p>
          </div>

          <div>
            <span>02</span>
            <p>SEND US A MESSAGE</p>
          </div>

          <div>
            <span>03</span>
            <p>GET YOUR ORDER</p>
          </div>

          <div className="order-brand">
            <strong>PRIME</strong>
            <span>GEAR</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Order;
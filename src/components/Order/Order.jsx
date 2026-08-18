import "./Order.css";

function Order() {
  return (
    <section className="order" id="order">
      <div className="order-container">

        {/* Section Label */}
        <div className="order-label">
          <span>04</span>
          <span className="order-line"></span>
          <span>ORDER NOW</span>
        </div>

        {/* Main Content */}
        <div className="order-main">

          <div className="order-heading">
            <span>READY TO</span>
            <strong>PLAY?</strong>
          </div>

          <div className="order-content">

            <p>
              Find the equipment you need and order directly
              from Ansari Sports. Contact us on WhatsApp and
              we'll help you get your game ready.
            </p>

            <a
              href="https://wa.me/923158171101"
              target="_blank"
              rel="noopener noreferrer"
              className="order-button"
            >
              <span>ORDER ON WHATSAPP</span>
            </a>

          </div>

        </div>

        {/* Bottom Line */}
        <div className="order-bottom">

          <span>ANSARI SPORTS SHOP</span>

          <span>YOUR GAME. YOUR GEAR.</span>

        </div>

      </div>
    </section>
  );
}

export default Order;
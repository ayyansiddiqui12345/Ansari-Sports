import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`navbar ${scrolled ? "navbar-scrolled" : ""} ${
        menuOpen ? "navbar-menu-open" : ""
      }`}
    >
      <div className="navbar-container">

        {/* Logo */}
        <a
          href="#home"
          className="navbar-logo"
          onClick={closeMenu}
        >
          <div className="navbar-logo-mark">
            <span>A</span>
          </div>

          <div className="navbar-logo-text">
            <span>ANSARI</span>
            <small>SPORTS SHOP</small>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="navbar-links">
          <a href="#about">ABOUT</a>
          <a href="#sports">SPORTS</a>
          <a href="#equipment">EQUIPMENT</a>
          <a href="#order">ORDER</a>
          <a href="#contact">FIND US</a>
        </nav>

        {/* Order Button */}
        <a
          href="https://wa.me/923158171101"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-order"
        >
          <span>ORDER</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          className={`navbar-menu-button ${
            menuOpen ? "active" : ""
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <nav>
          <a href="#about" onClick={closeMenu}>
            <span>01</span>
            ABOUT
          </a>

          <a href="#sports" onClick={closeMenu}>
            <span>02</span>
            SPORTS
          </a>

          <a href="#equipment" onClick={closeMenu}>
            <span>03</span>
            EQUIPMENT
          </a>

          <a href="#order" onClick={closeMenu}>
            <span>04</span>
            Order
          </a>

          <a href="#contact" onClick={closeMenu}>
            <span>05</span>
            FIND US
          </a>
        </nav>

        <a
          href="https://wa.me/923158171101"
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-order"
          onClick={closeMenu}
        >
          <span>ORDER ON WHATSAPP</span>
        </a>
      </div>
    </header>
  );
}

export default Navbar;
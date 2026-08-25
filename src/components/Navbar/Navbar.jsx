import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <header
      className={`navbar ${
        scrolled ? "navbar-scrolled" : ""
      } ${menuOpen ? "navbar-menu-open" : ""}`}
    >
      <div className="navbar-container">

        {/* Brand */}
        <a href="#home" className="navbar-brand" onClick={closeMenu}>
          <div className="brand-mark">
            <span>P</span>
            <span>G</span>
          </div>

          <div className="brand-name">
            <strong>PRIME</strong>
            <span>GEAR</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="navbar-links">
          <a href="#about">About</a>
          <a href="#sports">Sports</a>
          <a href="#equipment">Equipment</a>
          <a href="#order">Order</a>
          <a href="#contact">Find Us</a>
        </nav>

        {/* Desktop CTA */}
        <a
          href="https://wa.me/923158171101"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-cta"
        >
          <span>Order Now</span>
          <span className="cta-arrow">↗</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <div className="mobile-menu-inner">

          <div className="mobile-menu-label">
            <span>MENU</span>
            <span>PRIME GEAR</span>
          </div>

          <nav className="mobile-links">
            <a href="#about" onClick={closeMenu}>
              <span className="link-number">01</span>
              <span>About</span>
              <span className="link-arrow">↗</span>
            </a>

            <a href="#sports" onClick={closeMenu}>
              <span className="link-number">02</span>
              <span>Sports</span>
              <span className="link-arrow">↗</span>
            </a>

            <a href="#equipment" onClick={closeMenu}>
              <span className="link-number">03</span>
              <span>Equipment</span>
              <span className="link-arrow">↗</span>
            </a>

            <a href="#order" onClick={closeMenu}>
              <span className="link-number">04</span>
              <span>Order</span>
              <span className="link-arrow">↗</span>
            </a>

            <a href="#contact" onClick={closeMenu}>
              <span className="link-number">05</span>
              <span>Find Us</span>
              <span className="link-arrow">↗</span>
            </a>
          </nav>

          <a
            href="https://wa.me/923168937463"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-cta"
            onClick={closeMenu}
          >
            <span>ORDER ON WHATSAPP</span>
            <span>↗</span>
          </a>

        </div>
      </div>
    </header>
  );
}

export default Navbar;
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Scroll state for background styling
          setIsScrolled(window.scrollY > 50);

          // Track active section
          const sections = document.querySelectorAll("section[id]");
          let currentSection = "home";

          sections.forEach((sec) => {
            const secTop = (sec as HTMLElement).offsetTop;
            if (window.scrollY >= secTop - 120) {
              currentSection = sec.getAttribute("id") || "home";
            }
          });

          setActiveSection(currentSection);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on load
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = "";
  };

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "Services", href: "#services", id: "services" },
    { name: "Pricing", href: "#pricing", id: "pricing" },
    { name: "Portfolio", href: "#portfolio", id: "portfolio" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <nav
      id="navbar"
      className={`navbar ${isScrolled ? "scrolled" : ""}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="nav-container">
        <a href="#home" className="nav-logo" aria-label="Arvind Jaisal Web Solutions Home" onClick={closeMenu}>
          <div className="logo-icon" aria-hidden="true">
            <span className="logo-letter">AJ</span>
          </div>
          <div className="logo-text">
            <span className="logo-primary">Arvind Jaisal</span>
            <span className="logo-secondary">Web Solutions</span>
          </div>
        </a>

        <ul className="nav-links" role="list">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className={`nav-link ${activeSection === link.id ? "active" : ""}`}
                aria-current={activeSection === link.id ? "page" : undefined}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="nav-cta btn-gold" aria-label="Get Free Consultation">
          <i className="fas fa-rocket" aria-hidden="true" /> Free Consultation
        </a>

        <button
          className={`hamburger ${isMenuOpen ? "active" : ""}`}
          id="hamburger"
          onClick={toggleMenu}
          aria-label="Toggle mobile menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>

      <div
        className={`mobile-menu ${isMenuOpen ? "active" : ""}`}
        id="mobile-menu"
        role="menu"
        aria-hidden={!isMenuOpen}
      >
        <ul role="list">
          <li>
            <a href="#home" className="mobile-link" role="menuitem" onClick={closeMenu}>
              🏠 Home
            </a>
          </li>
          <li>
            <a href="#services" className="mobile-link" role="menuitem" onClick={closeMenu}>
              ⚡ Services
            </a>
          </li>
          <li>
            <a href="#pricing" className="mobile-link" role="menuitem" onClick={closeMenu}>
              💎 Pricing
            </a>
          </li>
          <li>
            <a href="#portfolio" className="mobile-link" role="menuitem" onClick={closeMenu}>
              🎨 Portfolio
            </a>
          </li>
          <li>
            <a href="#contact" className="mobile-link" role="menuitem" onClick={closeMenu}>
              📞 Contact
            </a>
          </li>
        </ul>
        <a href="#contact" className="btn-gold mobile-cta" onClick={closeMenu}>
          Get Free Consultation →
        </a>
      </div>
    </nav>
  );
}

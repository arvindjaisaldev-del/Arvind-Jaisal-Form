export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Pricing", href: "#pricing" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    "Business Website",
    "Restaurant Website",
    "Gym Website",
    "Hotel Website",
    "Custom Website",
  ];

  const socialLinks = [
    { icon: "fa-instagram", url: "https://www.instagram.com/arvindjaisal?igsh=bzB3c2tzMDgzOHRx" },
    { icon: "fa-facebook-f", url: "https://www.facebook.com/share/1GD11MMg1v/" },
    { icon: "fa-linkedin-in", url: "https://www.linkedin.com/in/arvind-jaisal" },
    { icon: "fa-x-twitter", url: "https://twitter.com/arvindjaisal" },
    { icon: "fa-threads", url: "https://www.threads.com/@arvindjaisal" },
  ];

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#home" className="footer-logo">
                <div className="logo-icon">
                  <span className="logo-letter">AJ</span>
                </div>
                <div className="logo-text">
                  <span className="logo-primary">Arvind Jaisal</span>
                  <span className="logo-secondary">Web Solutions</span>
                </div>
              </a>
              <p className="footer-desc">
                Premium website development agency in Varanasi. We build fast, responsive and
                conversion-focused websites that grow your business.
              </p>
              <div className="footer-socials" role="list">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-link"
                    role="listitem"
                  >
                    <i className={`fab ${social.icon}`} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-col">
              <h3 className="footer-col-title">Quick Links</h3>
              <ul className="footer-links">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="footer-link">
                      <i className="fas fa-chevron-right" aria-hidden="true" /> {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-col-title">Our Services</h3>
              <ul className="footer-links">
                {services.map((service, index) => (
                  <li key={index}>
                    <a href="#contact" className="footer-link">
                      <i className="fas fa-chevron-right" aria-hidden="true" /> {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-col-title">Contact Info</h3>
              <ul className="footer-contact-list">
                <li>
                  <i className="fas fa-phone-alt" aria-hidden="true" />
                  <a href="tel:+918573074117">+91 8573074117</a>
                </li>
                <li>
                  <i className="fas fa-envelope" aria-hidden="true" />
                  <a href="mailto:arvindjaisal.dev@gmail.com">arvindjaisal.dev@gmail.com</a>
                </li>
                <li>
                  <i className="fas fa-map-marker-alt" aria-hidden="true" />
                  <span>Varanasi, Uttar Pradesh, India</span>
                </li>
              </ul>
              <a
                href="https://wa.me/918573074117"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold footer-wa-btn"
              >
                <i className="fab fa-whatsapp" aria-hidden="true" /> WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p>
              &copy; <span>{currentYear}</span> <strong>Arvind Jaisal Web Solutions</strong>. All Rights
              Reserved.
            </p>
            <p className="footer-made">
              Made with <i className="fas fa-heart" style={{ color: "#e63946" }} aria-hidden="true" /> in
              Varanasi, India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

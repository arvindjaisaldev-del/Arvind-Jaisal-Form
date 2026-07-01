export default function ContactInfo() {
  const socials = [
    { icon: "fa-instagram", className: "instagram", url: "https://www.instagram.com/arvindjaisal?igsh=bzB3c2tzMDgzOHRx", label: "Instagram" },
    { icon: "fa-facebook-f", className: "facebook", url: "https://www.facebook.com/share/1GD11MMg1v/", label: "Facebook" },
    { icon: "fa-linkedin-in", className: "linkedin", url: "https://www.linkedin.com/in/arvind-jaisal", label: "LinkedIn" },
    { icon: "fa-x-twitter", className: "twitter", url: "https://twitter.com/arvindjaisal", label: "Twitter" },
    { icon: "fa-threads", className: "threads", url: "https://www.threads.com/@arvindjaisal", label: "Threads" },
  ];

  return (
    <section className="section contact-info-section" aria-labelledby="contact-info-title">
      <style>{`
        /* Varanasi Local Trust Banner Styling */
        .local-trust-banner {
          display: flex;
          align-items: flex-start;
          gap: 1.25rem;
          background: rgba(212, 168, 67, 0.05);
          border: 1px solid var(--glass-border-gold);
          border-radius: var(--radius-lg);
          padding: 1.5rem 2rem;
          margin-bottom: 3rem;
          box-shadow: 0 4px 20px rgba(212, 168, 67, 0.05);
          max-width: 880px;
          margin-left: auto;
          margin-right: auto;
        }
        .local-banner-icon {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(212, 168, 67, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--gold);
          font-size: 1.2rem;
          border: 1px solid rgba(212, 168, 67, 0.2);
        }
        .local-banner-text strong {
          color: var(--gold);
          font-size: 1rem;
          display: block;
          margin-bottom: 0.35rem;
        }
        .local-banner-text p {
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.7;
        }
        @media (max-width: 480px) {
          .local-trust-banner {
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 1.25rem;
          }
        }
      `}</style>

      <div className="container">
        <div className="section-header" style={{ marginBottom: "2rem" }}>
          <span className="section-tag animate-fade-up">Get In Touch</span>
          <h2 className="section-title animate-fade-up" id="contact-info-title">
            Let's <span className="gold-text">Connect</span>
          </h2>
        </div>

        {/* Local Varanasi trust banner */}
        <div className="local-trust-banner animate-fade-up">
          <div className="local-banner-icon">
            <i className="fas fa-map-marker-alt" aria-hidden="true" />
          </div>
          <div className="local-banner-text">
            <strong>Varanasi Local Benefit 📍</strong>
            <p>
              Local businesses in Varanasi can request physical, in-person meetings. Let's meet at your
              office or a local cafe to discuss your project requirements over coffee!
            </p>
          </div>
        </div>

        <div className="contact-grid">
          <div className="contact-cards animate-fade-left">
            <a href="tel:+918573074117" className="contact-card">
              <div className="contact-card-icon">
                <i className="fas fa-phone-alt" aria-hidden="true" />
              </div>
              <div className="contact-card-info">
                <span className="contact-label">Phone</span>
                <span className="contact-value">+91 8573074117</span>
              </div>
            </a>

            <a href="https://wa.me/918573074117" target="_blank" rel="noopener noreferrer" className="contact-card">
              <div className="contact-card-icon whatsapp-icon">
                <i className="fab fa-whatsapp" aria-hidden="true" />
              </div>
              <div className="contact-card-info">
                <span className="contact-label">WhatsApp</span>
                <span className="contact-value">+91 8573074117</span>
              </div>
            </a>

            <a href="mailto:arvindjaisal.dev@gmail.com" className="contact-card">
              <div className="contact-card-icon">
                <i className="fas fa-envelope" aria-hidden="true" />
              </div>
              <div className="contact-card-info">
                <span className="contact-label">Email</span>
                <span className="contact-value">arvindjaisal.dev@gmail.com</span>
              </div>
            </a>

            <div className="contact-card">
              <div className="contact-card-icon">
                <i className="fas fa-map-marker-alt" aria-hidden="true" />
              </div>
              <div className="contact-card-info">
                <span className="contact-label">Location</span>
                <span className="contact-value">Varanasi, Uttar Pradesh, India</span>
              </div>
            </div>

            <div className="contact-socials" role="list">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`social-btn ${social.className}`}
                  role="listitem"
                  aria-label={social.label}
                >
                  <i className={`fab ${social.icon}`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="contact-map animate-fade-right">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d229947.7286680965!2d82.74285!3d25.317645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e2db76febcf4d%3A0x68a2f8836a0d5a97!2sVaranasi%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: "1rem" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Arvind Jaisal Web Solutions - Varanasi, UP"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

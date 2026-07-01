export default function WhyChooseMe() {
  const benefits = [
    {
      icon: "fa-code",
      title: "Clean Code",
      desc: "Well-structured, semantic HTML/CSS that search engines and browsers love.",
    },
    {
      icon: "fa-mobile-alt",
      title: "Mobile First",
      desc: "Designed for mobile users first — 70%+ of web traffic is mobile.",
    },
    {
      icon: "fa-search",
      title: "SEO Friendly",
      desc: "Built with Google-approved SEO practices to rank and drive organic traffic.",
    },
    {
      icon: "fa-tachometer-alt",
      title: "Fast Loading",
      desc: "Optimized assets and clean code for lightning-fast page load speeds.",
    },
    {
      icon: "fa-shield-alt",
      title: "Secure Website",
      desc: "HTTPS-ready, secure coding standards to protect your business and users.",
    },
    {
      icon: "fa-headset",
      title: "Pro Support",
      desc: "Dedicated post-launch support to keep your website running smoothly.",
    },
    {
      icon: "fa-clock",
      title: "On-Time Delivery",
      desc: "Every project delivered on schedule. Your time and trust matter most.",
    },
    {
      icon: "fa-handshake",
      title: "100% Transparent",
      desc: "Clear communication, no hidden charges and honest pricing always.",
    },
  ];

  return (
    <section className="section why-section" aria-labelledby="why-title">
      <div className="container">
        <div className="why-grid">
          <div className="why-left animate-fade-left">
            <span className="section-tag">Why Work With Me</span>
            <h2 className="section-title" id="why-title">
              Build Your Business Website
              <br />
              <span className="gold-text">That Actually Converts</span>
            </h2>
            <p className="why-desc">
              I'm Arvind Jaisal, a passionate web developer from Varanasi with 3+ years of experience
              building premium, high-converting websites. Every website I build is crafted with
              purpose — to attract, engage and convert your visitors into loyal customers.
            </p>
            <div className="why-avatar-wrap">
              <img
                src="/avatar.jpg"
                alt="Arvind Jaisal - Professional Web Developer from Varanasi"
                className="why-avatar"
                loading="lazy"
              />
              <div className="why-avatar-info">
                <strong>Arvind Jaisal</strong>
                <span>Premium Web Developer</span>
                <span className="why-location">
                  <i className="fas fa-map-marker-alt" aria-hidden="true" /> Varanasi, UP
                </span>
              </div>
            </div>
            <a
              href="https://wa.me/918573074117?text=Hi%20Arvind!%20I%20want%20to%20discuss%20a%20website%20project."
              className="btn-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-whatsapp" aria-hidden="true" /> Chat on WhatsApp
            </a>
          </div>

          <div className="why-right">
            <div className="why-benefits-grid" role="list">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="benefit-card animate-fade-up"
                  role="listitem"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="benefit-icon">
                    <i className={`fas ${benefit.icon}`} aria-hidden="true" />
                  </div>
                  <h4>{benefit.title}</h4>
                  <p>{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

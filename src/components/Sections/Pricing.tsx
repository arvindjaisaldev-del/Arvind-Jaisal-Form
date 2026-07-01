interface PricingProps {
  onSelectPackage: (plan: string) => void;
}

export default function Pricing({ onSelectPackage }: PricingProps) {
  const plans = [
    {
      id: "starter",
      name: "Starter",
      price: "1,999",
      tagline: "Perfect for small businesses & startups",
      icon: "fa-seedling",
      included: [
        "1 Page Website",
        "Mobile Responsive",
        "Contact Button",
        "WhatsApp Button",
        "Modern Design",
        "Basic SEO Setup",
        "Fast Loading",
        "15 Days Free Support",
      ],
      excluded: ["Multiple Pages", "Contact Form"],
      delay: "0.05s",
    },
    {
      id: "business",
      name: "Business",
      price: "4,999",
      tagline: "Ideal for growing businesses",
      icon: "fa-briefcase",
      included: [
        "Up To 5 Pages",
        "Services Section",
        "Gallery",
        "Contact Form",
        "Google Map",
        "WhatsApp Integration",
        "SEO Setup",
        "Fast Loading",
        "30 Days Free Support",
      ],
      excluded: ["Booking Form"],
      popular: true,
      delay: "0.1s",
    },
    {
      id: "premium",
      name: "Premium",
      price: "9,999",
      tagline: "For businesses that demand the best",
      icon: "fa-crown",
      included: [
        "Up To 10 Pages",
        "Advanced UI/UX",
        "Booking Form",
        "Social Integration",
        "Advanced SEO",
        "Performance Optimization",
        "Website Management Training",
        "60 Days Support",
        "Priority Support",
        "Everything in Business",
      ],
      excluded: [],
      delay: "0.15s",
    },
  ];

  return (
    <section id="pricing" className="section pricing-section" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-header">
          <span className="section-tag animate-fade-up">Transparent Pricing</span>
          <h2 className="section-title animate-fade-up" id="pricing-title">
            Simple, Honest <span className="gold-text">Pricing</span>
          </h2>
          <p className="section-subtitle animate-fade-up">
            No hidden fees. No surprises. Choose the plan that fits your business needs and budget.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`pricing-card ${plan.popular ? "pricing-featured" : ""} animate-fade-up`}
              style={{ animationDelay: plan.delay }}
            >
              {plan.popular && <div className="popular-badge">⭐ Most Popular</div>}
              
              <div className="pricing-header">
                <div className="plan-icon">
                  <i className={`fas ${plan.icon}`} aria-hidden="true" />
                </div>
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="price-currency">₹</span>
                  <span className="price-amount">{plan.price}</span>
                </div>
                <p className="plan-tagline">{plan.tagline}</p>
              </div>

              <ul className="plan-features">
                {plan.included.map((feature, idx) => (
                  <li key={idx} className="included">
                    <i className="fas fa-check-circle" aria-hidden="true" /> {feature}
                  </li>
                ))}
                {plan.excluded.map((feature, idx) => (
                  <li key={idx} className="excluded">
                    <i className="fas fa-times-circle" aria-hidden="true" /> {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={plan.popular ? "btn-gold plan-btn" : "btn-outline plan-btn"}
                onClick={() => onSelectPackage(plan.id)}
              >
                {plan.popular ? "Choose Business →" : `Get Started →`}
              </a>
            </article>
          ))}
        </div>

        <div className="pricing-note animate-fade-up">
          <div className="note-icon">
            <i className="fas fa-info-circle" aria-hidden="true" />
          </div>
          <div className="note-content">
            <h4>Important Note</h4>
            <p>The following are <strong>NOT included</strong> in the above plans and are charged separately:</p>
            <div className="note-tags">
              <span className="note-tag"><i className="fas fa-globe" aria-hidden="true" /> Domain Name</span>
              <span className="note-tag"><i className="fas fa-server" aria-hidden="true" /> Hosting</span>
              <span className="note-tag"><i className="fas fa-plug" aria-hidden="true" /> Paid Plugins</span>
              <span className="note-tag"><i className="fas fa-credit-card" aria-hidden="true" /> Payment Gateway</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

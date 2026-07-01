import { useState } from "react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const faqs = [
    {
      icon: "fa-clock",
      q: "How long does it take to build a website?",
      a: "Typical delivery times: <strong>Starter Plan</strong> — 3-5 days, <strong>Business Plan</strong> — 7-10 days, <strong>Premium Plan</strong> — 14-21 days. Timeline depends on content readiness and revision rounds. Rush delivery is available for an additional charge.",
    },
    {
      icon: "fa-headset",
      q: "What kind of support do you provide?",
      a: "Every plan includes free post-launch support (15 to 60 days depending on the plan) via WhatsApp and email. This covers bug fixes, minor content updates and basic technical assistance. Extended support plans are available after the free period.",
    },
    {
      icon: "fa-globe",
      q: "What about Domain and Hosting?",
      a: "Domain and hosting are <strong>not included</strong> in the website development price. However, I can guide you through the entire process of purchasing the right domain and hosting for your business at the best price. Typical cost is ₹500–₹1500/year for domain and ₹1500–₹5000/year for hosting.",
    },
    {
      icon: "fa-search",
      q: "Is SEO included in the website?",
      a: "Yes! All plans include on-page SEO setup — meta tags, title optimization, image alt attributes, mobile-friendliness, and page speed optimization. Business and Premium plans include advanced SEO with schema markup, Google Search Console setup and sitemap submission.",
    },
    {
      icon: "fa-edit",
      q: "Can I update the website myself after delivery?",
      a: "Absolutely! Premium Plan includes a full Website Management Training session. For other plans, I offer a separate training session, or you can simply send me update requests during the support period.",
    },
    {
      icon: "fa-mobile-alt",
      q: "Will my website work on mobile phones?",
      a: "100% Yes! All websites I build are mobile-first and fully responsive. They are thoroughly tested across all major devices — smartphones, tablets, laptops and desktops — before delivery.",
    },
    {
      icon: "fa-rupee-sign",
      q: "Do you offer EMI or partial payment?",
      a: "Yes! I offer a flexible payment structure: <strong>50% advance</strong> to start the project and <strong>50% on delivery</strong>. For Premium Plan projects, a 3-part payment plan is also available.",
    },
    {
      icon: "fa-paint-brush",
      q: "How many design revisions do I get?",
      a: "<strong>Starter</strong>: 2 design revisions. <strong>Business</strong>: 3 design revisions. <strong>Premium</strong>: Unlimited revisions until you're 100% satisfied.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="section faq-section" aria-labelledby="faq-title">
      <style>{`
        /* FAQ Search Styling */
        .faq-search-wrap {
          position: relative;
          max-width: 600px;
          margin: 0 auto 2.5rem;
        }
        .faq-search-input {
          padding-left: 2.75rem !important;
          background-color: var(--dark-navy-4) !important;
          border-color: var(--glass-border) !important;
        }
        .faq-search-input:focus {
          border-color: var(--gold) !important;
        }
        .faq-search-wrap .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--gold);
          font-size: 0.95rem;
          pointer-events: none;
        }
        
        .faq-no-results {
          text-align: center;
          background: var(--dark-card);
          border: 1px dashed var(--glass-border-gold);
          border-radius: var(--radius-md);
          padding: 3rem 2rem;
          max-width: 600px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
        }
        .faq-no-results i {
          font-size: 3rem;
          color: var(--text-muted);
        }
        .faq-no-results p {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }
      `}</style>

      <div className="container">
        <div className="section-header">
          <span className="section-tag animate-fade-up">Got Questions?</span>
          <h2 className="section-title animate-fade-up" id="faq-title">
            Frequently Asked <span className="gold-text">Questions</span>
          </h2>
          <p className="section-subtitle animate-fade-up">
            Everything you need to know before getting started. Still have questions? Just WhatsApp me!
          </p>
        </div>

        {/* Search bar */}
        <div className="faq-search-wrap animate-fade-up">
          <i className="fas fa-search search-icon" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search questions (e.g. support, timeline, price)..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setActiveIndex(null);
            }}
            className="form-control faq-search-input"
          />
        </div>

        {filteredFaqs.length > 0 ? (
          <div className="faq-grid">
            {filteredFaqs.map((faq, i) => (
              <div
                key={i}
                className={`faq-item ${activeIndex === i ? "active" : ""} animate-fade-up`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleAccordion(i)}
                  aria-expanded={activeIndex === i}
                  aria-controls={`faq${i + 1}`}
                >
                  <span>
                    <i className={`fas ${faq.icon}`} aria-hidden="true" /> {faq.q}
                  </span>
                  <span className="faq-icon">
                    <i className="fas fa-chevron-down" aria-hidden="true" />
                  </span>
                </button>
                <div
                  className="faq-answer"
                  id={`faq${i + 1}`}
                  aria-hidden={activeIndex !== i}
                  style={{
                    maxHeight: activeIndex === i ? "500px" : "0",
                    transition: "max-height 0.4s ease, padding 0.3s ease",
                  }}
                >
                  <p dangerouslySetInnerHTML={{ __html: faq.a }} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="faq-no-results animate-fade-up">
            <i className="fas fa-question-circle" aria-hidden="true" />
            <p>No questions found matching "{searchQuery}".</p>
            <a
              href="https://wa.me/918573074117?text=Hi%20Arvind!%20I%20have%20a%20question%20not%20listed%20in%20FAQs."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <i className="fab fa-whatsapp" aria-hidden="true" /> Ask on WhatsApp
            </a>
          </div>
        )}

        <div className="faq-cta animate-fade-up" style={{ marginTop: "3rem" }}>
          <p>Still have questions?</p>
          <a
            href="https://wa.me/918573074117?text=Hi%20Arvind!%20I%20have%20a%20question%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            <i className="fab fa-whatsapp" aria-hidden="true" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

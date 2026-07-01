export default function Process() {
  const steps = [
    {
      num: "01",
      icon: "fa-clipboard-list",
      title: "Requirement Collection",
      desc: "We understand your business goals, target audience and design preferences through a detailed discovery call.",
    },
    {
      num: "02",
      icon: "fa-pencil-ruler",
      title: "Planning & Design",
      desc: "We create wireframes and visual design mockups aligned with your brand identity and conversion goals.",
    },
    {
      num: "03",
      icon: "fa-laptop-code",
      title: "Development",
      desc: "Clean, semantic, performance-optimized code is written with mobile-first responsiveness built in from day one.",
    },
    {
      num: "04",
      icon: "fa-vial",
      title: "Testing & Optimization",
      desc: "Rigorous cross-device testing, performance tuning and SEO optimization before any site goes live.",
    },
    {
      num: "05",
      icon: "fa-rocket",
      title: "Delivery",
      desc: "Your website goes live with full handover, training and ongoing support to ensure continued success.",
    },
  ];

  return (
    <section className="section process-section" aria-labelledby="process-title">
      <div className="container">
        <div className="section-header">
          <span className="section-tag animate-fade-up">Simple &amp; Transparent</span>
          <h2 className="section-title animate-fade-up" id="process-title">
            How We <span className="gold-text">Build Your Website</span>
          </h2>
          <p className="section-subtitle animate-fade-up">
            Our proven 5-step process ensures your website is delivered on time, within budget and exceeds expectations.
          </p>
        </div>

        <div className="process-timeline" role="list">
          {steps.map((step, index) => (
            <div
              key={index}
              className="process-step animate-fade-up"
              style={{ animationDelay: `${index * 0.08}s` }}
              role="listitem"
            >
              <div className="step-number">{step.num}</div>
              <div className="step-content">
                <div className="step-icon">
                  <i className={`fas ${step.icon}`} aria-hidden="true" />
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

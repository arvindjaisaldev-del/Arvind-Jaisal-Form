export default function Services() {
  const servicesData = [
    {
      icon: "fa-building",
      title: "Business Website",
      desc: "Professional corporate websites that establish authority and generate quality leads for your business 24/7.",
      features: ["Lead Generation Ready", "Brand Authority", "CTA Optimized"],
    },
    {
      icon: "fa-briefcase",
      title: "Portfolio Website",
      desc: "Showcase your skills and work with an impressive portfolio site that lands you more clients and opportunities.",
      features: ["Project Showcase", "Resume Integration", "Contact Forms"],
    },
    {
      icon: "fa-utensils",
      title: "Restaurant Website",
      desc: "Mouth-watering restaurant websites with menu showcase, online booking and Google Maps integration.",
      features: ["Digital Menu", "Table Booking", "Location & Hours"],
    },
    {
      icon: "fa-dumbbell",
      title: "Gym Website",
      desc: "High-energy fitness websites with membership plans, class schedules and trainer profiles that drive sign-ups.",
      features: ["Membership Plans", "Class Schedule", "Trainer Profiles"],
    },
    {
      icon: "fa-graduation-cap",
      title: "Coaching Website",
      desc: "Authority-building coaching websites with course listings, testimonials and booking systems to grow your practice.",
      features: ["Course Listing", "Booking System", "Testimonials"],
    },
    {
      icon: "fa-hotel",
      title: "Hotel Website",
      desc: "Luxury hotel websites with room galleries, amenities, booking forms and seasonal offer promotions.",
      features: ["Room Gallery", "Booking Form", "Amenities List"],
    },
    {
      icon: "fa-cut",
      title: "Salon Website",
      desc: "Elegant beauty salon websites with service menus, appointment booking and before/after gallery sections.",
      features: ["Service Menu", "Appointment Booking", "Gallery Section"],
    },
    {
      icon: "fa-code",
      title: "Custom Website",
      desc: "Fully bespoke website solutions built from scratch to match your unique vision, brand identity and business goals.",
      features: ["100% Custom Design", "Advanced Features", "Scalable Solution"],
      featured: true,
    },
  ];

  return (
    <section id="services" className="section services-section" aria-labelledby="services-title">
      <div className="container">
        <div className="section-header">
          <span className="section-tag animate-fade-up">What We Build</span>
          <h2 className="section-title animate-fade-up" id="services-title">
            Premium Website <span className="gold-text">Services</span>
          </h2>
          <p className="section-subtitle animate-fade-up">
            We craft high-converting, visually stunning websites tailored for every industry. Turn
            Visitors Into Customers With A High-Converting Website.
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service, index) => {
            const waMessage = `Hi Arvind! I saw your services and want to inquire about a ${service.title} website.`;
            return (
              <article
                key={index}
                className={`service-card ${service.featured ? "service-card-featured" : ""} animate-fade-up`}
                style={{ animationDelay: `${index * 0.05}s` }}
                aria-label={`${service.title} Service`}
              >
                <div className="service-icon" aria-hidden="true">
                  <i className={`fas ${service.icon}`} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <i className="fas fa-check" aria-hidden="true" /> {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/918573074117?text=${encodeURIComponent(waMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-link"
                >
                  Get Quote →
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

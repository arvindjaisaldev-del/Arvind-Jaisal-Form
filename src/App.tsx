import { useEffect } from "react";

// ============================================================
// ARVIND JAISAL WEB SOLUTIONS — React App Entry
// This component injects the full HTML, CSS, and JS
// ============================================================

export default function App() {
  useEffect(() => {
    // Inject CSS
    const styleEl = document.createElement("style");
    styleEl.id = "ajws-styles";
    styleEl.textContent = getStyles();
    document.head.appendChild(styleEl);

    // Initialize EmailJS config
    const ejsConfig = document.createElement("script");
    ejsConfig.textContent = getEmailJSConfig();
    document.head.appendChild(ejsConfig);

    // Initialize main script after DOM is ready
    const mainScript = document.createElement("script");
    mainScript.textContent = getMainScript();
    document.body.appendChild(mainScript);

    return () => {
      document.getElementById("ajws-styles")?.remove();
    };
  }, []);

  return (
    <div dangerouslySetInnerHTML={{ __html: getHTML() }} />
  );
}

// ===================== HTML CONTENT =====================
function getHTML() {
  return `
  <!-- SCROLL PROGRESS BAR -->
  <div id="scroll-progress" aria-hidden="true"></div>

  <!-- STICKY NAVBAR -->
  <nav id="navbar" class="navbar" role="navigation" aria-label="Main navigation">
    <div class="nav-container">
      <a href="#home" class="nav-logo" aria-label="Arvind Jaisal Web Solutions Home">
        <div class="logo-icon" aria-hidden="true"><span class="logo-letter">AJ</span></div>
        <div class="logo-text">
          <span class="logo-primary">Arvind Jaisal</span>
          <span class="logo-secondary">Web Solutions</span>
        </div>
      </a>
      <ul class="nav-links" role="list">
        <li><a href="#home" class="nav-link active" aria-current="page">Home</a></li>
        <li><a href="#services" class="nav-link">Services</a></li>
        <li><a href="#pricing" class="nav-link">Pricing</a></li>
        <li><a href="#portfolio" class="nav-link">Portfolio</a></li>
        <li><a href="#contact" class="nav-link">Contact</a></li>
      </ul>
      <a href="#contact" class="nav-cta btn-gold" aria-label="Get Free Consultation">
        <i class="fas fa-rocket" aria-hidden="true"></i> Free Consultation
      </a>
      <button class="hamburger" id="hamburger" aria-label="Toggle mobile menu" aria-expanded="false" aria-controls="mobile-menu">
        <span class="bar"></span><span class="bar"></span><span class="bar"></span>
      </button>
    </div>
    <div class="mobile-menu" id="mobile-menu" role="menu" aria-hidden="true">
      <ul role="list">
        <li><a href="#home" class="mobile-link" role="menuitem">🏠 Home</a></li>
        <li><a href="#services" class="mobile-link" role="menuitem">⚡ Services</a></li>
        <li><a href="#pricing" class="mobile-link" role="menuitem">💎 Pricing</a></li>
        <li><a href="#portfolio" class="mobile-link" role="menuitem">🎨 Portfolio</a></li>
        <li><a href="#contact" class="mobile-link" role="menuitem">📞 Contact</a></li>
      </ul>
      <a href="#contact" class="btn-gold mobile-cta">Get Free Consultation →</a>
    </div>
  </nav>

  <!-- HERO SECTION -->
  <section id="home" class="hero" aria-label="Hero Section">
    <div class="hero-bg" aria-hidden="true">
      <img src="/hero-bg.jpg" alt="" class="hero-bg-img" loading="eager" />
      <div class="hero-overlay"></div>
      <div class="particles" aria-hidden="true">
        <div class="particle p1"></div><div class="particle p2"></div>
        <div class="particle p3"></div><div class="particle p4"></div>
        <div class="particle p5"></div><div class="particle p6"></div>
        <div class="particle p7"></div><div class="particle p8"></div>
      </div>
      <div class="hero-grid" aria-hidden="true"></div>
    </div>
    <div class="hero-content container">
      <div class="hero-badge animate-fade-up">
        <i class="fas fa-star" aria-hidden="true"></i>
        <span>Premium Web Development Agency · Varanasi, UP</span>
        <i class="fas fa-star" aria-hidden="true"></i>
      </div>
      <h1 class="hero-title animate-fade-up" style="animation-delay:0.1s">
        Premium Website Development
        <span class="title-gradient">For Modern Businesses</span>
      </h1>
      <p class="hero-subtitle animate-fade-up" style="animation-delay:0.2s">
        Fast, Responsive &amp; Conversion-Focused Websites Designed To <strong>Grow Your Business</strong>.<br/>
        Your Business Deserves More Than A Facebook Page.
      </p>
      <div class="hero-btns animate-fade-up" style="animation-delay:0.3s">
        <a href="#contact" class="btn-gold btn-lg"><i class="fas fa-comments" aria-hidden="true"></i> Get Free Consultation</a>
        <a href="#pricing" class="btn-outline btn-lg"><i class="fas fa-tags" aria-hidden="true"></i> View Pricing</a>
      </div>
      <div class="hero-stats animate-fade-up" style="animation-delay:0.4s">
        <div class="hero-stat"><span class="stat-num" data-count="50">0</span><span class="stat-plus">+</span><span class="stat-label">Projects Done</span></div>
        <div class="stat-divider" aria-hidden="true"></div>
        <div class="hero-stat"><span class="stat-num" data-count="40">0</span><span class="stat-plus">+</span><span class="stat-label">Happy Clients</span></div>
        <div class="stat-divider" aria-hidden="true"></div>
        <div class="hero-stat"><span class="stat-num" data-count="3">0</span><span class="stat-plus">+</span><span class="stat-label">Years Exp.</span></div>
        <div class="stat-divider" aria-hidden="true"></div>
        <div class="hero-stat"><span class="stat-num" data-count="100">0</span><span class="stat-plus">%</span><span class="stat-label">Satisfaction</span></div>
      </div>
    </div>
    <div class="scroll-indicator" aria-label="Scroll down">
      <div class="scroll-mouse"><div class="scroll-wheel"></div></div>
      <span>Scroll Down</span>
    </div>
  </section>

  <!-- TRUST STRIP -->
  <section class="trust-strip" aria-label="Key features">
    <div class="container">
      <div class="trust-grid" role="list">
        <div class="trust-item" role="listitem"><i class="fas fa-bolt" aria-hidden="true"></i><span>Fast Delivery</span></div>
        <div class="trust-item" role="listitem"><i class="fas fa-mobile-alt" aria-hidden="true"></i><span>Mobile Friendly</span></div>
        <div class="trust-item" role="listitem"><i class="fas fa-search" aria-hidden="true"></i><span>SEO Optimized</span></div>
        <div class="trust-item" role="listitem"><i class="fas fa-shield-alt" aria-hidden="true"></i><span>Secure Website</span></div>
        <div class="trust-item" role="listitem"><i class="fas fa-palette" aria-hidden="true"></i><span>Modern UI</span></div>
        <div class="trust-item" role="listitem"><i class="fas fa-tachometer-alt" aria-hidden="true"></i><span>High Performance</span></div>
      </div>
    </div>
  </section>

  <!-- SERVICES SECTION -->
  <section id="services" class="section services-section" aria-labelledby="services-title">
    <div class="container">
      <div class="section-header">
        <span class="section-tag animate-fade-up">What We Build</span>
        <h2 class="section-title animate-fade-up" id="services-title">Premium Website <span class="gold-text">Services</span></h2>
        <p class="section-subtitle animate-fade-up">We craft high-converting, visually stunning websites tailored for every industry. Turn Visitors Into Customers With A High-Converting Website.</p>
      </div>
      <div class="services-grid">
        ${[
          { icon: 'fa-building', title: 'Business Website', desc: 'Professional corporate websites that establish authority and generate quality leads for your business 24/7.', features: ['Lead Generation Ready', 'Brand Authority', 'CTA Optimized'] },
          { icon: 'fa-briefcase', title: 'Portfolio Website', desc: 'Showcase your skills and work with an impressive portfolio site that lands you more clients and opportunities.', features: ['Project Showcase', 'Resume Integration', 'Contact Forms'] },
          { icon: 'fa-utensils', title: 'Restaurant Website', desc: 'Mouth-watering restaurant websites with menu showcase, online booking and Google Maps integration.', features: ['Digital Menu', 'Table Booking', 'Location & Hours'] },
          { icon: 'fa-dumbbell', title: 'Gym Website', desc: 'High-energy fitness websites with membership plans, class schedules and trainer profiles that drive sign-ups.', features: ['Membership Plans', 'Class Schedule', 'Trainer Profiles'] },
          { icon: 'fa-graduation-cap', title: 'Coaching Website', desc: 'Authority-building coaching websites with course listings, testimonials and booking systems to grow your practice.', features: ['Course Listing', 'Booking System', 'Testimonials'] },
          { icon: 'fa-hotel', title: 'Hotel Website', desc: 'Luxury hotel websites with room galleries, amenities, booking forms and seasonal offer promotions.', features: ['Room Gallery', 'Booking Form', 'Amenities List'] },
          { icon: 'fa-cut', title: 'Salon Website', desc: 'Elegant beauty salon websites with service menus, appointment booking and before/after gallery sections.', features: ['Service Menu', 'Appointment Booking', 'Gallery Section'] },
          { icon: 'fa-code', title: 'Custom Website', desc: 'Fully bespoke website solutions built from scratch to match your unique vision, brand identity and business goals.', features: ['100% Custom Design', 'Advanced Features', 'Scalable Solution'], featured: true },
        ].map((s, i) => `
          <article class="service-card${s.featured ? ' service-card-featured' : ''} animate-fade-up" style="animation-delay:${i * 0.05}s" aria-label="${s.title} Service">
            <div class="service-icon" aria-hidden="true"><i class="fas ${s.icon}"></i></div>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
            <ul class="service-features">
              ${s.features.map(f => `<li><i class="fas fa-check" aria-hidden="true"></i> ${f}</li>`).join('')}
            </ul>
            <a href="#contact" class="service-link">Get Quote →</a>
          </article>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- PROCESS SECTION -->
  <section class="section process-section" aria-labelledby="process-title">
    <div class="container">
      <div class="section-header">
        <span class="section-tag animate-fade-up">Simple &amp; Transparent</span>
        <h2 class="section-title animate-fade-up" id="process-title">How We <span class="gold-text">Build Your Website</span></h2>
        <p class="section-subtitle animate-fade-up">Our proven 5-step process ensures your website is delivered on time, within budget and exceeds expectations.</p>
      </div>
      <div class="process-timeline" role="list">
        ${[
          { num: '01', icon: 'fa-clipboard-list', title: 'Requirement Collection', desc: 'We understand your business goals, target audience and design preferences through a detailed discovery call.' },
          { num: '02', icon: 'fa-pencil-ruler', title: 'Planning & Design', desc: 'We create wireframes and visual design mockups aligned with your brand identity and conversion goals.' },
          { num: '03', icon: 'fa-laptop-code', title: 'Development', desc: 'Clean, semantic, performance-optimized code is written with mobile-first responsiveness built in from day one.' },
          { num: '04', icon: 'fa-vial', title: 'Testing & Optimization', desc: 'Rigorous cross-device testing, performance tuning and SEO optimization before any site goes live.' },
          { num: '05', icon: 'fa-rocket', title: 'Delivery', desc: 'Your website goes live with full handover, training and ongoing support to ensure continued success.' },
        ].map((step, i) => `
          <div class="process-step animate-fade-up" style="animation-delay:${i * 0.08}s" role="listitem">
            <div class="step-number">${step.num}</div>
            <div class="step-content">
              <div class="step-icon"><i class="fas ${step.icon}"></i></div>
              <h3>${step.title}</h3>
              <p>${step.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- PRICING SECTION -->
  <section id="pricing" class="section pricing-section" aria-labelledby="pricing-title">
    <div class="container">
      <div class="section-header">
        <span class="section-tag animate-fade-up">Transparent Pricing</span>
        <h2 class="section-title animate-fade-up" id="pricing-title">Simple, Honest <span class="gold-text">Pricing</span></h2>
        <p class="section-subtitle animate-fade-up">No hidden fees. No surprises. Choose the plan that fits your business needs and budget.</p>
      </div>
      <div class="pricing-grid">
        <!-- Starter -->
        <article class="pricing-card animate-fade-up" style="animation-delay:0.05s">
          <div class="pricing-header">
            <div class="plan-icon"><i class="fas fa-seedling"></i></div>
            <h3 class="plan-name">Starter</h3>
            <div class="plan-price"><span class="price-currency">₹</span><span class="price-amount">1,999</span></div>
            <p class="plan-tagline">Perfect for small businesses &amp; startups</p>
          </div>
          <ul class="plan-features">
            ${['1 Page Website','Mobile Responsive','Contact Button','WhatsApp Button','Modern Design','Basic SEO Setup','Fast Loading','15 Days Free Support'].map(f=>`<li class="included"><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
            ${['Multiple Pages','Contact Form'].map(f=>`<li class="excluded"><i class="fas fa-times-circle"></i> ${f}</li>`).join('')}
          </ul>
          <a href="#contact" class="btn-outline plan-btn" data-plan="starter">Get Started →</a>
        </article>
        <!-- Business (Featured) -->
        <article class="pricing-card pricing-featured animate-fade-up" style="animation-delay:0.1s">
          <div class="popular-badge">⭐ Most Popular</div>
          <div class="pricing-header">
            <div class="plan-icon"><i class="fas fa-briefcase"></i></div>
            <h3 class="plan-name">Business</h3>
            <div class="plan-price"><span class="price-currency">₹</span><span class="price-amount">4,999</span></div>
            <p class="plan-tagline">Ideal for growing businesses</p>
          </div>
          <ul class="plan-features">
            ${['Up To 5 Pages','Services Section','Gallery','Contact Form','Google Map','WhatsApp Integration','SEO Setup','Fast Loading','30 Days Free Support'].map(f=>`<li class="included"><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
            <li class="excluded"><i class="fas fa-times-circle"></i> Booking Form</li>
          </ul>
          <a href="#contact" class="btn-gold plan-btn" data-plan="business">Choose Business →</a>
        </article>
        <!-- Premium -->
        <article class="pricing-card animate-fade-up" style="animation-delay:0.15s">
          <div class="pricing-header">
            <div class="plan-icon"><i class="fas fa-crown"></i></div>
            <h3 class="plan-name">Premium</h3>
            <div class="plan-price"><span class="price-currency">₹</span><span class="price-amount">9,999</span></div>
            <p class="plan-tagline">For businesses that demand the best</p>
          </div>
          <ul class="plan-features">
            ${['Up To 10 Pages','Advanced UI/UX','Booking Form','Social Integration','Advanced SEO','Performance Optimization','Website Management Training','60 Days Support','Priority Support','Everything in Business'].map(f=>`<li class="included"><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
          </ul>
          <a href="#contact" class="btn-outline plan-btn" data-plan="premium">Go Premium →</a>
        </article>
      </div>
      <div class="pricing-note animate-fade-up">
        <div class="note-icon"><i class="fas fa-info-circle"></i></div>
        <div class="note-content">
          <h4>Important Note</h4>
          <p>The following are <strong>NOT included</strong> in the above plans and are charged separately:</p>
          <div class="note-tags">
            <span class="note-tag"><i class="fas fa-globe"></i> Domain Name</span>
            <span class="note-tag"><i class="fas fa-server"></i> Hosting</span>
            <span class="note-tag"><i class="fas fa-plug"></i> Paid Plugins</span>
            <span class="note-tag"><i class="fas fa-credit-card"></i> Payment Gateway</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- PORTFOLIO SECTION -->
  <section id="portfolio" class="section portfolio-section" aria-labelledby="portfolio-title">
    <div class="container">
      <div class="section-header">
        <span class="section-tag animate-fade-up">Our Work</span>
        <h2 class="section-title animate-fade-up" id="portfolio-title">Premium <span class="gold-text">Portfolio</span></h2>
        <p class="section-subtitle animate-fade-up">Real websites built for real businesses. Each project crafted with precision and purpose.</p>
      </div>
      <div class="portfolio-filters animate-fade-up" role="group" aria-label="Portfolio category filters">
        <button class="filter-btn active" data-filter="all" aria-pressed="true">All Projects</button>
        <button class="filter-btn" data-filter="business" aria-pressed="false">Business</button>
        <button class="filter-btn" data-filter="hospitality" aria-pressed="false">Hospitality</button>
        <button class="filter-btn" data-filter="fitness" aria-pressed="false">Fitness</button>
      </div>
      <div class="portfolio-grid">
        ${[
          { img: '/portfolio-1.jpg', alt: 'Corporate Business Website', category: 'business', cat: 'Business Website', title: 'Corporate Business Website', desc: 'Lead-generating corporate website with modern dark UI and gold accents.', tags: ['SEO Optimized','Mobile First','Fast Loading'] },
          { img: '/portfolio-2.jpg', alt: 'Restaurant Website', category: 'hospitality', cat: 'Restaurant Website', title: 'Fine Dining Restaurant', desc: 'Elegant restaurant website with digital menu, table booking and Google Map.', tags: ['Table Booking','Digital Menu','Google Map'] },
          { img: '/portfolio-3.jpg', alt: 'Gym Fitness Website', category: 'fitness', cat: 'Gym Website', title: 'Premium Fitness Center', desc: 'High-energy gym website with membership plans, schedules and trainer profiles.', tags: ['Membership Plans','Schedules','Trainers'] },
          { img: '/portfolio-4.jpg', alt: 'Luxury Hotel Website', category: 'hospitality', cat: 'Hotel Website', title: 'Luxury Resort Hotel', desc: 'Premium hotel website with room gallery, booking form and amenities showcase.', tags: ['Room Gallery','Booking Form','Amenities'] },
          { img: '/portfolio-5.jpg', alt: 'Salon Website', category: 'business', cat: 'Salon Website', title: 'Luxury Beauty Salon', desc: 'Elegant salon website with service menu, appointment booking and gallery.', tags: ['Appointments','Gallery','Service Menu'] },
          { img: '/portfolio-6.jpg', alt: 'Coaching Website', category: 'business', cat: 'Coaching Website', title: 'Business Coaching Brand', desc: 'Authority-building coaching website with courses, testimonials and booking system.', tags: ['Courses','Testimonials','Booking'] },
        ].map((p, i) => `
          <article class="portfolio-card animate-fade-up" data-category="${p.category}" style="animation-delay:${i * 0.05}s" aria-label="${p.title} project">
            <div class="portfolio-img-wrap">
              <img src="${p.img}" alt="${p.alt}" loading="lazy" />
              <div class="portfolio-overlay">
                <div class="portfolio-overlay-content">
                  <span class="portfolio-category">${p.cat}</span>
                  <h3>${p.title}</h3>
                  <p>${p.desc}</p>
                  <div class="portfolio-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>
                  <a href="#contact" class="btn-gold portfolio-cta">Build Similar →</a>
                </div>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
      <div class="portfolio-cta-wrap animate-fade-up">
        <p>Want a website like these? Let's build yours today.</p>
        <a href="#contact" class="btn-gold btn-lg">Start Your Project →</a>
      </div>
    </div>
  </section>

  <!-- WHY CHOOSE ME -->
  <section class="section why-section" aria-labelledby="why-title">
    <div class="container">
      <div class="why-grid">
        <div class="why-left animate-fade-left">
          <span class="section-tag">Why Work With Me</span>
          <h2 class="section-title" id="why-title">Build Your Business Website<br/><span class="gold-text">That Actually Converts</span></h2>
          <p class="why-desc">I'm Arvind Jaisal, a passionate web developer from Varanasi with 3+ years of experience building premium, high-converting websites. Every website I build is crafted with purpose — to attract, engage and convert your visitors into loyal customers.</p>
          <div class="why-avatar-wrap">
            <img src="/avatar.jpg" alt="Arvind Jaisal - Professional Web Developer from Varanasi" class="why-avatar" loading="lazy" />
            <div class="why-avatar-info">
              <strong>Arvind Jaisal</strong>
              <span>Premium Web Developer</span>
              <span class="why-location"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> Varanasi, UP</span>
            </div>
          </div>
          <a href="https://wa.me/918573074117?text=Hi%20Arvind!%20I%20want%20to%20discuss%20a%20website%20project." class="btn-gold" target="_blank" rel="noopener noreferrer">
            <i class="fab fa-whatsapp"></i> Chat on WhatsApp
          </a>
        </div>
        <div class="why-right">
          <div class="why-benefits-grid" role="list">
            ${[
              { icon: 'fa-code', title: 'Clean Code', desc: 'Well-structured, semantic HTML/CSS that search engines and browsers love.' },
              { icon: 'fa-mobile-alt', title: 'Mobile First', desc: 'Designed for mobile users first — 70%+ of web traffic is mobile.' },
              { icon: 'fa-search', title: 'SEO Friendly', desc: 'Built with Google-approved SEO practices to rank and drive organic traffic.' },
              { icon: 'fa-tachometer-alt', title: 'Fast Loading', desc: 'Optimized assets and clean code for lightning-fast page load speeds.' },
              { icon: 'fa-shield-alt', title: 'Secure Website', desc: 'HTTPS-ready, secure coding standards to protect your business and users.' },
              { icon: 'fa-headset', title: 'Pro Support', desc: 'Dedicated post-launch support to keep your website running smoothly.' },
              { icon: 'fa-clock', title: 'On-Time Delivery', desc: 'Every project delivered on schedule. Your time and trust matter most.' },
              { icon: 'fa-handshake', title: '100% Transparent', desc: 'Clear communication, no hidden charges and honest pricing always.' },
            ].map((b, i) => `
              <div class="benefit-card animate-fade-up" role="listitem" style="animation-delay:${i * 0.05}s">
                <div class="benefit-icon"><i class="fas ${b.icon}"></i></div>
                <h4>${b.title}</h4>
                <p>${b.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="section testimonials-section" aria-labelledby="testimonials-title">
    <div class="container">
      <div class="section-header">
        <span class="section-tag animate-fade-up">Client Love</span>
        <h2 class="section-title animate-fade-up" id="testimonials-title">What Our <span class="gold-text">Clients Say</span></h2>
        <p class="section-subtitle animate-fade-up">Real feedback from real clients who trusted us with their digital presence.</p>
      </div>
      <div class="testimonials-grid">
        ${[
          { initials: 'RK', name: 'Rajesh Kumar', role: 'Owner, Spice Garden Restaurant, Varanasi', text: '"Arvind delivered my restaurant website in just 7 days! The design is absolutely stunning and my customers love it. Our online inquiries have tripled since launch. Best investment for my business!"' },
          { initials: 'PS', name: 'Priya Sharma', role: 'Life Coach & Mentor, Lucknow', text: '"I was skeptical at first but Arvind completely transformed my coaching business with a world-class website. My booking rate jumped 200% in the first month! Highly professional and responsive."' },
          { initials: 'MA', name: 'Mohd. Aamir', role: 'Director, PowerZone Fitness, Agra', text: '"Outstanding work! Arvind built our gym website with all the features we needed — membership plans, class schedules, trainer profiles. The mobile experience is flawless. Worth every rupee!"' },
          { initials: 'SG', name: 'Sunita Gupta', role: 'Owner, Glow Beauty Salon, Varanasi', text: '"My salon website looks absolutely gorgeous! Arvind understood exactly what I wanted and delivered beyond expectations. The appointment booking feature has been a game-changer for us."' },
          { initials: 'VP', name: 'Vivek Pandey', role: 'Manager, Heritage Palace Hotel, Varanasi', text: '"Arvind is not just a developer — he\'s a digital marketing partner. The hotel website he built for us ranks on Google and gets us direct bookings daily. Tremendous ROI from day one!"' },
          { initials: 'AS', name: 'Anita Singh', role: 'Founder, AgroFresh Organics, Varanasi', text: '"Affordable pricing, premium quality! I got a 5-page business website at ₹4999 that looks like it cost ₹50,000. Arvind is honest, hardworking and truly cares about his clients\' success."' },
        ].map((t, i) => `
          <article class="testimonial-card animate-fade-up" style="animation-delay:${i * 0.05}s">
            <div class="testimonial-quote"><i class="fas fa-quote-left"></i></div>
            <div class="stars">${'<i class="fas fa-star"></i>'.repeat(5)}</div>
            <p class="testimonial-text">${t.text}</p>
            <div class="testimonial-author">
              <div class="author-avatar">${t.initials}</div>
              <div class="author-info"><strong>${t.name}</strong><span>${t.role}</span></div>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- DYNAMIC PROJECT FORM -->
  <section id="contact" class="section form-section" aria-labelledby="form-title">
    <div class="container">
      <div class="section-header">
        <span class="section-tag animate-fade-up">Start Your Project</span>
        <h2 class="section-title animate-fade-up" id="form-title">Request Your <span class="gold-text">Free Consultation</span></h2>
        <p class="section-subtitle animate-fade-up">Fill in the form below and we'll get back to you within 2 hours with a custom quote.</p>
      </div>
      <div class="form-wrapper animate-fade-up">
        <form id="projectForm" class="project-form" novalidate aria-label="Project request form">
          <div class="hp-field" aria-hidden="true"><input type="text" name="_honey" tabindex="-1" autocomplete="off" /></div>

          <div class="form-section-title">
            <div class="form-step-badge">Step 1</div>
            <h3>Select Your Package &amp; Website Type</h3>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="package" class="form-label"><i class="fas fa-tags"></i> Choose Package <span class="required">*</span></label>
              <select id="package" name="package" class="form-control" required aria-required="true">
                <option value="" disabled selected>— Select a Package —</option>
                <option value="starter">🌱 Starter — ₹1,999</option>
                <option value="business">💼 Business — ₹4,999</option>
                <option value="premium">👑 Premium — ₹9,999</option>
              </select>
              <span class="form-error" role="alert" aria-live="polite"></span>
            </div>
            <div class="form-group">
              <label for="websiteType" class="form-label"><i class="fas fa-globe"></i> Website Type <span class="required">*</span></label>
              <select id="websiteType" name="websiteType" class="form-control" required aria-required="true">
                <option value="" disabled selected>— Select Website Type —</option>
                <option value="portfolio">🎨 Portfolio</option>
                <option value="business">🏢 Business</option>
                <option value="gym">💪 Gym</option>
                <option value="restaurant">🍽️ Restaurant</option>
                <option value="coaching">🎓 Coaching</option>
                <option value="hotel">🏨 Hotel</option>
                <option value="salon">✂️ Salon</option>
                <option value="other">⚡ Other (Custom)</option>
              </select>
              <span class="form-error" role="alert" aria-live="polite"></span>
            </div>
          </div>

          <div id="dynamicFields" class="dynamic-fields-container" aria-live="polite"></div>

          <div class="form-section-title" style="margin-top:2rem;">
            <div class="form-step-badge">Step 2</div>
            <h3>Your Personal &amp; Business Information</h3>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="fullName" class="form-label"><i class="fas fa-user"></i> Full Name <span class="required">*</span></label>
              <input type="text" id="fullName" name="fullName" class="form-control" placeholder="Your full name" required aria-required="true" autocomplete="name" />
              <span class="form-error" role="alert" aria-live="polite"></span>
            </div>
            <div class="form-group">
              <label for="businessName" class="form-label"><i class="fas fa-building"></i> Business Name</label>
              <input type="text" id="businessName" name="businessName" class="form-control" placeholder="Your business name" autocomplete="organization" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="mobile" class="form-label"><i class="fas fa-phone"></i> Mobile Number <span class="required">*</span></label>
              <input type="tel" id="mobile" name="mobile" class="form-control" placeholder="+91 98765 43210" required aria-required="true" autocomplete="tel" />
              <span class="form-error" role="alert" aria-live="polite"></span>
            </div>
            <div class="form-group">
              <label for="whatsapp" class="form-label"><i class="fab fa-whatsapp"></i> WhatsApp Number <span class="required">*</span></label>
              <input type="tel" id="whatsapp" name="whatsapp" class="form-control" placeholder="+91 98765 43210" required aria-required="true" />
              <span class="form-error" role="alert" aria-live="polite"></span>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="email" class="form-label"><i class="fas fa-envelope"></i> Email Address <span class="required">*</span></label>
              <input type="email" id="email" name="email" class="form-control" placeholder="your@email.com" required aria-required="true" autocomplete="email" />
              <span class="form-error" role="alert" aria-live="polite"></span>
            </div>
            <div class="form-group">
              <label for="city" class="form-label"><i class="fas fa-map-marker-alt"></i> City <span class="required">*</span></label>
              <input type="text" id="city" name="city" class="form-control" placeholder="Your city" required aria-required="true" autocomplete="address-level2" />
              <span class="form-error" role="alert" aria-live="polite"></span>
            </div>
          </div>
          <div class="form-group full-width">
            <label for="description" class="form-label"><i class="fas fa-align-left"></i> Project Description <span class="required">*</span></label>
            <textarea id="description" name="description" class="form-control" rows="5" placeholder="Tell us about your project, goals and any specific requirements..." required aria-required="true"></textarea>
            <span class="form-error" role="alert" aria-live="polite"></span>
          </div>

          <div class="form-section-title" style="margin-top:1.5rem;">
            <div class="form-step-badge">Step 3</div>
            <h3>References &amp; Assets</h3>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="driveLink" class="form-label"><i class="fab fa-google-drive"></i> Google Drive Link</label>
              <input type="url" id="driveLink" name="driveLink" class="form-control" placeholder="https://drive.google.com/..." />
              <small class="form-hint">Share logos, photos or content via Google Drive</small>
            </div>
            <div class="form-group">
              <label class="form-label"><i class="fab fa-whatsapp"></i> WhatsApp Upload</label>
              <div class="whatsapp-upload-box">
                <i class="fab fa-whatsapp"></i>
                <p>Send your files directly on WhatsApp</p>
                <a href="https://wa.me/918573074117?text=Hi%20Arvind!%20I%20want%20to%20share%20my%20project%20files." target="_blank" rel="noopener noreferrer" class="btn-gold" style="margin-top:0.5rem;font-size:0.8rem;padding:0.4rem 1rem;">Send on WhatsApp</a>
              </div>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="timeline" class="form-label"><i class="fas fa-calendar-alt"></i> Desired Timeline</label>
              <select id="timeline" name="timeline" class="form-control">
                <option value="" disabled selected>— Select Timeline —</option>
                <option value="asap">🚀 ASAP (Rush Delivery)</option>
                <option value="1week">1 Week</option>
                <option value="2weeks">2 Weeks</option>
                <option value="1month">1 Month</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>
            <div class="form-group">
              <label for="referenceUrl" class="form-label"><i class="fas fa-link"></i> Reference Website</label>
              <input type="url" id="referenceUrl" name="referenceUrl" class="form-control" placeholder="https://example.com (website you like)" />
            </div>
          </div>

          <div class="form-submit-wrap">
            <button type="submit" id="submitBtn" class="btn-gold btn-lg submit-btn">
              <span class="btn-text"><i class="fas fa-paper-plane"></i> Send My Project Request</span>
              <span class="btn-loading" style="display:none;"><i class="fas fa-spinner fa-spin"></i> Sending...</span>
            </button>
            <p class="form-privacy"><i class="fas fa-lock"></i> Your information is 100% secure and will never be shared.</p>
          </div>

          <div id="form-success" class="form-message success" role="alert" aria-live="polite" style="display:none;">
            <i class="fas fa-check-circle"></i>
            <div><strong>Message Sent Successfully! 🎉</strong><p>Thank you! I'll contact you within 2 hours with a custom quote. Check your WhatsApp too!</p></div>
          </div>
          <div id="form-error" class="form-message error" role="alert" aria-live="polite" style="display:none;">
            <i class="fas fa-exclamation-circle"></i>
            <div><strong>Oops! Something went wrong.</strong><p>Please try again or contact directly at <a href="mailto:arvindjaisal.dev@gmail.com">arvindjaisal.dev@gmail.com</a></p></div>
          </div>
        </form>
      </div>
    </div>
  </section>

  <!-- FAQ SECTION -->
  <section class="section faq-section" aria-labelledby="faq-title">
    <div class="container">
      <div class="section-header">
        <span class="section-tag animate-fade-up">Got Questions?</span>
        <h2 class="section-title animate-fade-up" id="faq-title">Frequently Asked <span class="gold-text">Questions</span></h2>
        <p class="section-subtitle animate-fade-up">Everything you need to know before getting started. Still have questions? Just WhatsApp me!</p>
      </div>
      <div class="faq-grid">
        ${[
          { icon: 'fa-clock', q: 'How long does it take to build a website?', a: 'Typical delivery times: <strong>Starter Plan</strong> — 3-5 days, <strong>Business Plan</strong> — 7-10 days, <strong>Premium Plan</strong> — 14-21 days. Timeline depends on content readiness and revision rounds. Rush delivery is available for an additional charge.' },
          { icon: 'fa-headset', q: 'What kind of support do you provide?', a: 'Every plan includes free post-launch support (15 to 60 days depending on the plan) via WhatsApp and email. This covers bug fixes, minor content updates and basic technical assistance. Extended support plans are available after the free period.' },
          { icon: 'fa-globe', q: 'What about Domain and Hosting?', a: 'Domain and hosting are <strong>not included</strong> in the website development price. However, I can guide you through the entire process of purchasing the right domain and hosting for your business at the best price. Typical cost is ₹500–₹1500/year for domain and ₹1500–₹5000/year for hosting.' },
          { icon: 'fa-search', q: 'Is SEO included in the website?', a: 'Yes! All plans include on-page SEO setup — meta tags, title optimization, image alt attributes, mobile-friendliness, and page speed optimization. Business and Premium plans include advanced SEO with schema markup, Google Search Console setup and sitemap submission.' },
          { icon: 'fa-edit', q: 'Can I update the website myself after delivery?', a: 'Absolutely! Premium Plan includes a full Website Management Training session. For other plans, I offer a separate training session, or you can simply send me update requests during the support period.' },
          { icon: 'fa-mobile-alt', q: 'Will my website work on mobile phones?', a: '100% Yes! All websites I build are mobile-first and fully responsive. They are thoroughly tested across all major devices — smartphones, tablets, laptops and desktops — before delivery.' },
          { icon: 'fa-rupee-sign', q: 'Do you offer EMI or partial payment?', a: 'Yes! I offer a flexible payment structure: <strong>50% advance</strong> to start the project and <strong>50% on delivery</strong>. For Premium Plan projects, a 3-part payment plan is also available.' },
          { icon: 'fa-paint-brush', q: 'How many design revisions do I get?', a: '<strong>Starter</strong>: 2 design revisions. <strong>Business</strong>: 3 design revisions. <strong>Premium</strong>: Unlimited revisions until you\'re 100% satisfied.' },
        ].map((faq, i) => `
          <div class="faq-item animate-fade-up" style="animation-delay:${i * 0.05}s">
            <button class="faq-question" aria-expanded="false" aria-controls="faq${i+1}">
              <span><i class="fas ${faq.icon}"></i> ${faq.q}</span>
              <span class="faq-icon"><i class="fas fa-chevron-down"></i></span>
            </button>
            <div class="faq-answer" id="faq${i+1}" aria-hidden="true"><p>${faq.a}</p></div>
          </div>
        `).join('')}
      </div>
      <div class="faq-cta animate-fade-up">
        <p>Still have questions?</p>
        <a href="https://wa.me/918573074117?text=Hi%20Arvind!%20I%20have%20a%20question%20about%20your%20services." target="_blank" rel="noopener noreferrer" class="btn-gold">
          <i class="fab fa-whatsapp"></i> Ask on WhatsApp
        </a>
      </div>
    </div>
  </section>

  <!-- CONTACT INFO SECTION -->
  <section class="section contact-info-section" aria-labelledby="contact-info-title">
    <div class="container">
      <div class="section-header">
        <span class="section-tag animate-fade-up">Get In Touch</span>
        <h2 class="section-title animate-fade-up" id="contact-info-title">Let's <span class="gold-text">Connect</span></h2>
      </div>
      <div class="contact-grid">
        <div class="contact-cards animate-fade-left">
          <a href="tel:+918573074117" class="contact-card">
            <div class="contact-card-icon"><i class="fas fa-phone-alt"></i></div>
            <div class="contact-card-info"><span class="contact-label">Phone</span><span class="contact-value">+91 8573074117</span></div>
          </a>
          <a href="https://wa.me/918573074117" target="_blank" rel="noopener noreferrer" class="contact-card">
            <div class="contact-card-icon whatsapp-icon"><i class="fab fa-whatsapp"></i></div>
            <div class="contact-card-info"><span class="contact-label">WhatsApp</span><span class="contact-value">+91 8573074117</span></div>
          </a>
          <a href="mailto:arvindjaisal.dev@gmail.com" class="contact-card">
            <div class="contact-card-icon"><i class="fas fa-envelope"></i></div>
            <div class="contact-card-info"><span class="contact-label">Email</span><span class="contact-value">arvindjaisal.dev@gmail.com</span></div>
          </a>
          <div class="contact-card">
            <div class="contact-card-icon"><i class="fas fa-map-marker-alt"></i></div>
            <div class="contact-card-info"><span class="contact-label">Location</span><span class="contact-value">Varanasi, Uttar Pradesh, India</span></div>
          </div>
          <div class="contact-socials" role="list">
            <a href="https://www.instagram.com/arvindjaisal?igsh=bzB3c2tzMDgzOHRx" target="_blank" rel="noopener noreferrer" class="social-btn instagram" role="listitem" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="https://www.facebook.com/share/1GD11MMg1v/" target="_blank" rel="noopener noreferrer" class="social-btn facebook" role="listitem" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
            <a href="https://www.linkedin.com/in/arvind-jaisal" target="_blank" rel="noopener noreferrer" class="social-btn linkedin" role="listitem" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
            <a href="https://twitter.com/arvindjaisal" target="_blank" rel="noopener noreferrer" class="social-btn twitter" role="listitem" aria-label="Twitter"><i class="fab fa-x-twitter"></i></a>
            <a href="https://www.threads.com/@arvindjaisal" target="_blank" rel="noopener noreferrer" class="social-btn threads" role="listitem" aria-label="Threads"><i class="fab fa-threads"></i></a>
          </div>
        </div>
        <div class="contact-map animate-fade-right">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d229947.7286680965!2d82.74285!3d25.317645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e2db76febcf4d%3A0x68a2f8836a0d5a97!2sVaranasi%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" width="100%" height="400" style="border:0;border-radius:1rem;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Arvind Jaisal Web Solutions - Varanasi, UP"></iframe>
        </div>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="footer" role="contentinfo">
    <div class="footer-main">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="#home" class="footer-logo">
              <div class="logo-icon"><span class="logo-letter">AJ</span></div>
              <div class="logo-text"><span class="logo-primary">Arvind Jaisal</span><span class="logo-secondary">Web Solutions</span></div>
            </a>
            <p class="footer-desc">Premium website development agency in Varanasi. We build fast, responsive and conversion-focused websites that grow your business.</p>
            <div class="footer-socials" role="list">
              <a href="https://www.instagram.com/arvindjaisal?igsh=bzB3c2tzMDgzOHRx" target="_blank" rel="noopener noreferrer" class="footer-social-link" role="listitem"><i class="fab fa-instagram"></i></a>
              <a href="https://www.facebook.com/share/1GD11MMg1v/" target="_blank" rel="noopener noreferrer" class="footer-social-link" role="listitem"><i class="fab fa-facebook-f"></i></a>
              <a href="https://www.linkedin.com/in/arvind-jaisal" target="_blank" rel="noopener noreferrer" class="footer-social-link" role="listitem"><i class="fab fa-linkedin-in"></i></a>
              <a href="https://twitter.com/arvindjaisal" target="_blank" rel="noopener noreferrer" class="footer-social-link" role="listitem"><i class="fab fa-x-twitter"></i></a>
              <a href="https://www.threads.com/@arvindjaisal" target="_blank" rel="noopener noreferrer" class="footer-social-link" role="listitem"><i class="fab fa-threads"></i></a>
            </div>
          </div>
          <div class="footer-col">
            <h3 class="footer-col-title">Quick Links</h3>
            <ul class="footer-links">
              ${['Home:#home','Services:#services','Pricing:#pricing','Portfolio:#portfolio','Contact:#contact'].map(l=>{const[t,h]=l.split(':');return`<li><a href="${h}" class="footer-link"><i class="fas fa-chevron-right"></i> ${t}</a></li>`;}).join('')}
            </ul>
          </div>
          <div class="footer-col">
            <h3 class="footer-col-title">Our Services</h3>
            <ul class="footer-links">
              ${['Business Website','Restaurant Website','Gym Website','Hotel Website','Custom Website'].map(s=>`<li><a href="#contact" class="footer-link"><i class="fas fa-chevron-right"></i> ${s}</a></li>`).join('')}
            </ul>
          </div>
          <div class="footer-col">
            <h3 class="footer-col-title">Contact Info</h3>
            <ul class="footer-contact-list">
              <li><i class="fas fa-phone-alt"></i><a href="tel:+918573074117">+91 8573074117</a></li>
              <li><i class="fas fa-envelope"></i><a href="mailto:arvindjaisal.dev@gmail.com">arvindjaisal.dev@gmail.com</a></li>
              <li><i class="fas fa-map-marker-alt"></i><span>Varanasi, Uttar Pradesh, India</span></li>
            </ul>
            <a href="https://wa.me/918573074117" target="_blank" rel="noopener noreferrer" class="btn-gold footer-wa-btn"><i class="fab fa-whatsapp"></i> WhatsApp Now</a>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <div class="footer-bottom-inner">
          <p>&copy; <span id="currentYear"></span> <strong>Arvind Jaisal Web Solutions</strong>. All Rights Reserved.</p>
          <p class="footer-made">Made with <i class="fas fa-heart" style="color:#e63946;"></i> in Varanasi, India</p>
        </div>
      </div>
    </div>
  </footer>

  <!-- FLOATING BUTTONS -->
  <a href="https://wa.me/918573074117?text=Hi%20Arvind!%20I%20want%20a%20website%20quote." target="_blank" rel="noopener noreferrer" class="float-btn float-whatsapp" id="floatWhatsapp" aria-label="Chat on WhatsApp">
    <i class="fab fa-whatsapp"></i><span class="float-tooltip">Chat on WhatsApp</span>
  </a>
  <a href="tel:+918573074117" class="float-btn float-call" id="floatCall" aria-label="Call Now">
    <i class="fas fa-phone-alt"></i><span class="float-tooltip">Call Now</span>
  </a>
  <button id="backToTop" class="back-to-top" aria-label="Back to top" title="Back to top">
    <i class="fas fa-chevron-up"></i>
  </button>
  `;
}

// ===================== CSS STYLES =====================
function getStyles() {
  return `
  :root{--dark-navy:#0a0e1a;--dark-navy-2:#0d1224;--dark-navy-3:#111827;--dark-navy-4:#1a2035;--dark-navy-5:#1f2940;--dark-card:#141927;--dark-card-2:#1c2333;--gold:#d4a843;--gold-light:#e8c56a;--gold-dark:#b8891e;--gold-ultra-light:#f5e19b;--gold-gradient:linear-gradient(135deg,#d4a843 0%,#f5e19b 50%,#d4a843 100%);--gold-gradient-hover:linear-gradient(135deg,#b8891e 0%,#d4a843 50%,#e8c56a 100%);--electric-blue:#3b82f6;--electric-blue-light:#60a5fa;--electric-blue-dark:#2563eb;--text-primary:#f8fafc;--text-secondary:#94a3b8;--text-muted:#64748b;--glass-bg:rgba(255,255,255,0.03);--glass-border:rgba(255,255,255,0.08);--glass-border-gold:rgba(212,168,67,0.25);--shadow-gold:0 0 40px rgba(212,168,67,0.15),0 8px 32px rgba(0,0,0,0.4);--shadow-card:0 4px 24px rgba(0,0,0,0.4);--shadow-card-hover:0 16px 60px rgba(0,0,0,0.6),0 0 30px rgba(212,168,67,0.1);--font-primary:'Space Grotesk','Inter',sans-serif;--font-heading:'Playfair Display',serif;--section-py:6rem;--container-max:1280px;--radius-sm:0.5rem;--radius-md:1rem;--radius-lg:1.5rem;--radius-xl:2rem;--radius-full:9999px;--transition-fast:0.2s cubic-bezier(0.4,0,0.2,1);--transition-normal:0.3s cubic-bezier(0.4,0,0.2,1);--transition-slow:0.5s cubic-bezier(0.4,0,0.2,1);--z-navbar:1000;--z-float:999;}
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  html{scroll-behavior:smooth;scroll-padding-top:80px;font-size:16px;}
  body{font-family:var(--font-primary);background:var(--dark-navy);color:var(--text-primary);line-height:1.7;overflow-x:hidden;-webkit-font-smoothing:antialiased;}
  img{max-width:100%;height:auto;display:block;}
  a{color:inherit;text-decoration:none;transition:var(--transition-normal);}
  button{cursor:pointer;border:none;background:none;font-family:inherit;}
  ul{list-style:none;}
  :focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:var(--radius-sm);}
  ::selection{background:rgba(212,168,67,0.3);color:var(--text-primary);}
  ::-webkit-scrollbar{width:6px;}
  ::-webkit-scrollbar-track{background:var(--dark-navy);}
  ::-webkit-scrollbar-thumb{background:var(--gold-gradient);border-radius:var(--radius-full);}

  /* Scroll Progress */
  #scroll-progress{position:fixed;top:0;left:0;height:3px;background:var(--gold-gradient);width:0%;z-index:1001;transition:width 0.1s linear;box-shadow:0 0 10px var(--gold);}

  /* Container */
  .container{max-width:var(--container-max);margin:0 auto;padding:0 1.5rem;}
  .section{padding:var(--section-py) 0;position:relative;}

  /* Utilities */
  .gold-text{background:var(--gold-gradient);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}

  /* Buttons */
  .btn-gold{display:inline-flex;align-items:center;gap:0.5rem;background:var(--gold-gradient);color:var(--dark-navy);font-weight:700;font-size:0.95rem;padding:0.75rem 1.75rem;border-radius:var(--radius-full);border:none;cursor:pointer;transition:var(--transition-normal);box-shadow:0 4px 20px rgba(212,168,67,0.3);letter-spacing:0.02em;position:relative;overflow:hidden;white-space:nowrap;}
  .btn-gold:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(212,168,67,0.5);color:var(--dark-navy);}
  .btn-outline{display:inline-flex;align-items:center;gap:0.5rem;background:transparent;color:var(--gold);font-weight:700;font-size:0.95rem;padding:0.72rem 1.72rem;border-radius:var(--radius-full);border:1.5px solid var(--gold);cursor:pointer;transition:var(--transition-normal);letter-spacing:0.02em;white-space:nowrap;}
  .btn-outline:hover{background:var(--gold-gradient);color:var(--dark-navy);border-color:transparent;transform:translateY(-2px);box-shadow:0 8px 32px rgba(212,168,67,0.4);}
  .btn-lg{padding:1rem 2.25rem;font-size:1.05rem;}

  /* Section Headers */
  .section-header{text-align:center;margin-bottom:4rem;}
  .section-tag{display:inline-block;background:var(--glass-bg);border:1px solid var(--glass-border-gold);color:var(--gold);font-size:0.8rem;font-weight:600;padding:0.35rem 1.25rem;border-radius:var(--radius-full);letter-spacing:0.15em;text-transform:uppercase;margin-bottom:1rem;}
  .section-title{font-family:var(--font-heading);font-size:clamp(2rem,4vw,3rem);font-weight:800;line-height:1.2;color:var(--text-primary);margin-bottom:1rem;}
  .section-subtitle{font-size:1.1rem;color:var(--text-secondary);max-width:600px;margin:0 auto;line-height:1.8;}

  /* Animations */
  @keyframes fadeUp{from{opacity:0;transform:translateY(30px);}to{opacity:1;transform:translateY(0);}}
  @keyframes float{0%,100%{transform:translateY(0px);}50%{transform:translateY(-20px);}}
  @keyframes pulse{0%,100%{opacity:0.4;transform:scale(1);}50%{opacity:1;transform:scale(1.1);}}
  @keyframes shimmer{from{background-position:-200% center;}to{background-position:200% center;}}
  @keyframes scrollDown{0%{opacity:1;transform:translateY(0);}100%{opacity:0;transform:translateY(15px);}}
  @keyframes borderGlow{0%,100%{border-color:rgba(212,168,67,0.25);box-shadow:0 0 0 rgba(212,168,67,0);}50%{border-color:var(--gold);box-shadow:0 0 20px rgba(212,168,67,0.3);}}
  @keyframes floatPulse{0%{box-shadow:0 4px 20px rgba(37,211,102,0.4);}50%{box-shadow:0 4px 40px rgba(37,211,102,0.8),0 0 0 12px rgba(37,211,102,0.1);}100%{box-shadow:0 4px 20px rgba(37,211,102,0.4);}}
  .animate-fade-up{opacity:0;transform:translateY(30px);transition:opacity 0.6s ease,transform 0.6s ease;}
  .animate-fade-left{opacity:0;transform:translateX(-30px);transition:opacity 0.6s ease,transform 0.6s ease;}
  .animate-fade-right{opacity:0;transform:translateX(30px);transition:opacity 0.6s ease,transform 0.6s ease;}
  .animate-fade-up.visible,.animate-fade-left.visible,.animate-fade-right.visible{opacity:1;transform:translate(0);}

  /* Navbar */
  .navbar{position:fixed;top:0;left:0;right:0;z-index:var(--z-navbar);padding:1.25rem 0;transition:all var(--transition-normal);background:transparent;}
  .navbar.scrolled{background:rgba(10,14,26,0.92);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);padding:0.75rem 0;border-bottom:1px solid var(--glass-border);box-shadow:0 4px 32px rgba(0,0,0,0.4);}
  .nav-container{max-width:var(--container-max);margin:0 auto;padding:0 1.5rem;display:flex;align-items:center;justify-content:space-between;gap:1.5rem;}
  .nav-logo{display:flex;align-items:center;gap:0.75rem;text-decoration:none;flex-shrink:0;}
  .logo-icon{width:42px;height:42px;background:var(--gold-gradient);border-radius:10px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(212,168,67,0.3);flex-shrink:0;}
  .logo-letter{color:var(--dark-navy);font-weight:900;font-size:1rem;letter-spacing:-0.02em;font-family:var(--font-heading);}
  .logo-text{display:flex;flex-direction:column;line-height:1.15;}
  .logo-primary{font-size:1.05rem;font-weight:700;color:var(--text-primary);letter-spacing:-0.01em;}
  .logo-secondary{font-size:0.7rem;color:var(--gold);font-weight:500;letter-spacing:0.05em;text-transform:uppercase;}
  .nav-links{display:flex;align-items:center;gap:0.25rem;}
  .nav-link{color:var(--text-secondary);font-size:0.92rem;font-weight:500;padding:0.5rem 0.9rem;border-radius:var(--radius-full);transition:var(--transition-fast);position:relative;letter-spacing:0.01em;}
  .nav-link::after{content:'';position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:0;height:2px;background:var(--gold-gradient);border-radius:var(--radius-full);transition:var(--transition-fast);}
  .nav-link:hover,.nav-link.active{color:var(--gold);}
  .nav-link:hover::after,.nav-link.active::after{width:60%;}
  .nav-cta{font-size:0.88rem;padding:0.6rem 1.4rem;flex-shrink:0;}
  .hamburger{display:none;flex-direction:column;gap:5px;padding:0.4rem;border-radius:var(--radius-sm);cursor:pointer;flex-shrink:0;}
  .bar{width:24px;height:2px;background:var(--text-primary);border-radius:var(--radius-full);transition:var(--transition-normal);display:block;}
  .hamburger.active .bar:nth-child(1){transform:translateY(7px) rotate(45deg);}
  .hamburger.active .bar:nth-child(2){opacity:0;}
  .hamburger.active .bar:nth-child(3){transform:translateY(-7px) rotate(-45deg);}
  .mobile-menu{display:none;position:absolute;top:100%;left:0;right:0;background:rgba(10,14,26,0.97);backdrop-filter:blur(20px);border-bottom:1px solid var(--glass-border-gold);padding:1.5rem;flex-direction:column;gap:0.5rem;}
  .mobile-menu.active{display:flex;}
  .mobile-link{color:var(--text-secondary);font-size:1rem;font-weight:500;padding:0.8rem 1rem;border-radius:var(--radius-sm);transition:var(--transition-fast);display:block;}
  .mobile-link:hover{color:var(--gold);background:var(--glass-bg);}
  .mobile-cta{margin-top:1rem;text-align:center;width:100%;justify-content:center;}

  /* Hero */
  .hero{min-height:100vh;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;}
  .hero-bg{position:absolute;inset:0;z-index:0;}
  .hero-bg-img{width:100%;height:100%;object-fit:cover;object-position:center;}
  .hero-overlay{position:absolute;inset:0;background:linear-gradient(135deg,rgba(10,14,26,0.92) 0%,rgba(10,14,26,0.75) 50%,rgba(10,14,26,0.88) 100%);}
  .particles{position:absolute;inset:0;overflow:hidden;}
  .particle{position:absolute;border-radius:50%;animation:pulse 3s ease-in-out infinite;}
  .p1{width:6px;height:6px;background:var(--gold);top:15%;left:10%;animation-delay:0s;}
  .p2{width:4px;height:4px;background:var(--electric-blue);top:30%;left:25%;animation-delay:0.5s;}
  .p3{width:8px;height:8px;background:var(--gold-light);top:60%;left:15%;animation-delay:1s;}
  .p4{width:5px;height:5px;background:var(--electric-blue-light);top:80%;left:30%;animation-delay:1.5s;}
  .p5{width:7px;height:7px;background:var(--gold);top:20%;right:20%;animation-delay:0.3s;}
  .p6{width:4px;height:4px;background:var(--electric-blue);top:50%;right:10%;animation-delay:0.8s;}
  .p7{width:6px;height:6px;background:var(--gold-light);top:70%;right:25%;animation-delay:1.3s;}
  .p8{width:5px;height:5px;background:var(--electric-blue-light);top:40%;right:40%;animation-delay:1.8s;}
  .hero-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(212,168,67,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(212,168,67,0.04) 1px,transparent 1px);background-size:60px 60px;pointer-events:none;}
  .hero-content{position:relative;z-index:2;text-align:center;padding:8rem 1.5rem 4rem;max-width:900px;margin:0 auto;}
  .hero-badge{display:inline-flex;align-items:center;gap:0.75rem;background:rgba(212,168,67,0.1);border:1px solid var(--glass-border-gold);color:var(--gold);font-size:0.8rem;font-weight:600;padding:0.5rem 1.25rem;border-radius:var(--radius-full);letter-spacing:0.05em;margin-bottom:1.75rem;animation:borderGlow 3s ease-in-out infinite;}
  .hero-badge .fa-star{font-size:0.65rem;}
  .hero-title{font-family:var(--font-heading);font-size:clamp(2.5rem,6vw,4.5rem);font-weight:900;line-height:1.1;color:var(--text-primary);margin-bottom:1.5rem;letter-spacing:-0.02em;}
  .title-gradient{display:block;background:var(--gold-gradient);background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 4s linear infinite;}
  .hero-subtitle{font-size:clamp(1rem,2vw,1.2rem);color:var(--text-secondary);margin-bottom:2.5rem;line-height:1.8;max-width:600px;margin-left:auto;margin-right:auto;}
  .hero-subtitle strong{color:var(--text-primary);}
  .hero-btns{display:flex;align-items:center;justify-content:center;gap:1rem;flex-wrap:wrap;margin-bottom:3.5rem;}
  .hero-stats{display:flex;align-items:center;justify-content:center;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-lg);padding:1.5rem 2rem;backdrop-filter:blur(10px);flex-wrap:wrap;max-width:700px;margin:0 auto;}
  .hero-stat{display:flex;flex-direction:column;align-items:center;padding:0.5rem 2rem;}
  .stat-num{font-family:var(--font-heading);font-size:2.2rem;font-weight:900;background:var(--gold-gradient);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1;}
  .stat-plus{font-size:1.5rem;font-weight:900;background:var(--gold-gradient);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
  .stat-label{font-size:0.75rem;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.08em;margin-top:0.25rem;white-space:nowrap;}
  .stat-divider{width:1px;height:40px;background:var(--glass-border);}
  .scroll-indicator{position:absolute;bottom:2rem;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:0.5rem;color:var(--text-muted);font-size:0.75rem;z-index:2;letter-spacing:0.1em;text-transform:uppercase;}
  .scroll-mouse{width:22px;height:36px;border:2px solid var(--text-muted);border-radius:11px;display:flex;align-items:flex-start;justify-content:center;padding:4px;}
  .scroll-wheel{width:4px;height:8px;background:var(--gold);border-radius:var(--radius-full);animation:scrollDown 1.5s ease-in-out infinite;}

  /* Trust Strip */
  .trust-strip{background:var(--dark-navy-4);border-top:1px solid var(--glass-border-gold);border-bottom:1px solid var(--glass-border-gold);padding:1.5rem 0;position:relative;overflow:hidden;}
  .trust-grid{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;}
  .trust-item{display:flex;align-items:center;gap:0.6rem;padding:0.75rem 1.75rem;color:var(--text-secondary);font-size:0.9rem;font-weight:500;border-right:1px solid var(--glass-border);transition:var(--transition-fast);}
  .trust-item:last-child{border-right:none;}
  .trust-item i{color:var(--gold);font-size:1rem;}
  .trust-item:hover{color:var(--gold);}

  /* Services */
  .services-section{background:var(--dark-navy-2);position:relative;}
  .services-section::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--glass-border-gold),transparent);}
  .services-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.5rem;}
  .service-card{background:var(--dark-card);border:1px solid var(--glass-border);border-radius:var(--radius-lg);padding:2rem;transition:var(--transition-normal);position:relative;overflow:hidden;cursor:pointer;}
  .service-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--electric-blue),var(--gold));opacity:0;transition:var(--transition-normal);}
  .service-card:hover{border-color:var(--glass-border-gold);transform:translateY(-6px);box-shadow:var(--shadow-card-hover);}
  .service-card:hover::before{opacity:1;}
  .service-card-featured{border-color:var(--glass-border-gold);background:linear-gradient(135deg,var(--dark-card) 0%,rgba(212,168,67,0.05) 100%);}
  .service-card-featured::before{opacity:1;background:var(--gold-gradient);}
  .service-icon{width:56px;height:56px;background:linear-gradient(135deg,rgba(212,168,67,0.1),rgba(59,130,246,0.1));border:1px solid var(--glass-border-gold);border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;margin-bottom:1.25rem;transition:var(--transition-normal);}
  .service-icon i{font-size:1.5rem;color:var(--gold);transition:var(--transition-normal);}
  .service-card:hover .service-icon{background:var(--gold-gradient);border-color:transparent;box-shadow:0 8px 24px rgba(212,168,67,0.3);}
  .service-card:hover .service-icon i{color:var(--dark-navy);}
  .service-card h3{font-size:1.15rem;font-weight:700;color:var(--text-primary);margin-bottom:0.75rem;}
  .service-card p{font-size:0.9rem;color:var(--text-secondary);line-height:1.7;margin-bottom:1.25rem;}
  .service-features{display:flex;flex-direction:column;gap:0.4rem;margin-bottom:1.5rem;}
  .service-features li{display:flex;align-items:center;gap:0.5rem;font-size:0.85rem;color:var(--text-secondary);}
  .service-features li i{color:var(--gold);font-size:0.7rem;flex-shrink:0;}
  .service-link{color:var(--gold);font-size:0.9rem;font-weight:600;display:inline-flex;align-items:center;gap:0.25rem;transition:var(--transition-fast);letter-spacing:0.02em;}
  .service-link:hover{gap:0.5rem;color:var(--gold-light);}

  /* Process */
  .process-section{background:var(--dark-navy-3);position:relative;overflow:hidden;}
  .process-timeline{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:2rem;position:relative;z-index:1;}
  .process-step{display:flex;flex-direction:column;align-items:center;text-align:center;position:relative;}
  .step-number{font-family:var(--font-heading);font-size:3rem;font-weight:900;background:var(--gold-gradient);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1;margin-bottom:1rem;opacity:0.4;transition:var(--transition-normal);}
  .process-step:hover .step-number{opacity:1;}
  .step-icon{width:64px;height:64px;background:var(--dark-card);border:2px solid var(--glass-border-gold);border-radius:50%;display:flex;align-items:center;justify-content:center;margin-bottom:1.25rem;transition:var(--transition-normal);}
  .step-icon i{font-size:1.4rem;color:var(--gold);transition:var(--transition-normal);}
  .process-step:hover .step-icon{background:var(--gold-gradient);border-color:transparent;box-shadow:0 8px 24px rgba(212,168,67,0.3);transform:scale(1.1);}
  .process-step:hover .step-icon i{color:var(--dark-navy);}
  .step-content h3{font-size:1rem;font-weight:700;color:var(--text-primary);margin-bottom:0.5rem;}
  .step-content p{font-size:0.85rem;color:var(--text-secondary);line-height:1.7;}

  /* Pricing */
  .pricing-section{background:var(--dark-navy-2);position:relative;overflow:hidden;}
  .pricing-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:2rem;align-items:start;position:relative;z-index:1;}
  .pricing-card{background:var(--dark-card);border:1px solid var(--glass-border);border-radius:var(--radius-xl);padding:2.5rem;position:relative;transition:var(--transition-normal);overflow:hidden;}
  .pricing-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-card-hover);border-color:var(--glass-border-gold);}
  .pricing-featured{border-color:var(--gold);background:linear-gradient(145deg,var(--dark-card),rgba(212,168,67,0.08));transform:scale(1.03);box-shadow:var(--shadow-gold);}
  .pricing-featured:hover{transform:scale(1.03) translateY(-8px);}
  .popular-badge{position:absolute;top:-1px;left:50%;transform:translateX(-50%);background:var(--gold-gradient);color:var(--dark-navy);font-size:0.78rem;font-weight:700;padding:0.35rem 1.5rem;border-radius:0 0 var(--radius-md) var(--radius-md);white-space:nowrap;letter-spacing:0.03em;}
  .pricing-header{text-align:center;margin-bottom:2rem;padding-top:1rem;}
  .plan-icon{width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,rgba(212,168,67,0.15),rgba(59,130,246,0.15));border:1px solid var(--glass-border-gold);display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;}
  .plan-icon i{font-size:1.4rem;color:var(--gold);}
  .plan-name{font-size:1.1rem;font-weight:700;color:var(--text-secondary);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.75rem;}
  .plan-price{display:flex;align-items:flex-start;justify-content:center;gap:0.15rem;margin-bottom:0.5rem;}
  .price-currency{font-size:1.5rem;font-weight:700;color:var(--gold);margin-top:0.4rem;line-height:1;}
  .price-amount{font-family:var(--font-heading);font-size:3rem;font-weight:900;background:var(--gold-gradient);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1;}
  .plan-tagline{font-size:0.85rem;color:var(--text-muted);}
  .plan-features{display:flex;flex-direction:column;gap:0.75rem;margin-bottom:2rem;}
  .plan-features li{display:flex;align-items:center;gap:0.75rem;font-size:0.9rem;}
  .plan-features li.included{color:var(--text-secondary);}
  .plan-features li.included i{color:#22c55e;font-size:0.9rem;flex-shrink:0;}
  .plan-features li.excluded{color:var(--text-muted);text-decoration:line-through;}
  .plan-features li.excluded i{color:var(--text-muted);font-size:0.9rem;flex-shrink:0;}
  .plan-btn{width:100%;justify-content:center;}
  .pricing-note{display:flex;align-items:flex-start;gap:1.25rem;background:rgba(212,168,67,0.05);border:1px solid var(--glass-border-gold);border-radius:var(--radius-lg);padding:1.5rem 2rem;margin-top:2.5rem;}
  .note-icon{color:var(--gold);font-size:1.4rem;flex-shrink:0;margin-top:0.1rem;}
  .note-content h4{color:var(--gold);font-size:1rem;font-weight:700;margin-bottom:0.5rem;}
  .note-content p{color:var(--text-secondary);font-size:0.9rem;margin-bottom:1rem;}
  .note-tags{display:flex;flex-wrap:wrap;gap:0.5rem;}
  .note-tag{display:inline-flex;align-items:center;gap:0.4rem;background:rgba(212,168,67,0.1);color:var(--gold);font-size:0.8rem;font-weight:600;padding:0.3rem 0.9rem;border-radius:var(--radius-full);border:1px solid var(--glass-border-gold);}

  /* Portfolio */
  .portfolio-section{background:var(--dark-navy-3);position:relative;}
  .portfolio-filters{display:flex;align-items:center;justify-content:center;gap:0.75rem;margin-bottom:3rem;flex-wrap:wrap;}
  .filter-btn{background:var(--glass-bg);border:1px solid var(--glass-border);color:var(--text-secondary);font-size:0.88rem;font-weight:500;padding:0.5rem 1.25rem;border-radius:var(--radius-full);cursor:pointer;transition:var(--transition-fast);font-family:inherit;}
  .filter-btn:hover,.filter-btn.active{background:var(--gold-gradient);color:var(--dark-navy);border-color:transparent;font-weight:700;box-shadow:0 4px 16px rgba(212,168,67,0.3);}
  .portfolio-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:1.5rem;}
  .portfolio-card{border-radius:var(--radius-lg);overflow:hidden;position:relative;background:var(--dark-card);transition:var(--transition-normal);}
  .portfolio-card.hidden{display:none;}
  .portfolio-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-gold);}
  .portfolio-img-wrap{position:relative;aspect-ratio:16/10;overflow:hidden;}
  .portfolio-img-wrap img{width:100%;height:100%;object-fit:cover;transition:transform var(--transition-slow);}
  .portfolio-card:hover .portfolio-img-wrap img{transform:scale(1.08);}
  .portfolio-overlay{position:absolute;inset:0;background:linear-gradient(to top,rgba(10,14,26,0.98) 0%,rgba(10,14,26,0.85) 40%,rgba(10,14,26,0.3) 100%);display:flex;align-items:flex-end;padding:1.5rem;opacity:0;transition:var(--transition-normal);}
  .portfolio-card:hover .portfolio-overlay{opacity:1;}
  .portfolio-overlay-content{transform:translateY(20px);transition:var(--transition-normal);}
  .portfolio-card:hover .portfolio-overlay-content{transform:translateY(0);}
  .portfolio-category{display:inline-block;background:var(--gold-gradient);color:var(--dark-navy);font-size:0.72rem;font-weight:700;padding:0.2rem 0.8rem;border-radius:var(--radius-full);margin-bottom:0.5rem;letter-spacing:0.05em;}
  .portfolio-overlay-content h3{font-size:1.1rem;font-weight:700;color:var(--text-primary);margin-bottom:0.4rem;}
  .portfolio-overlay-content p{font-size:0.85rem;color:var(--text-secondary);margin-bottom:0.75rem;line-height:1.6;}
  .portfolio-tags{display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:1rem;}
  .portfolio-tags span{background:rgba(255,255,255,0.08);color:var(--text-secondary);font-size:0.72rem;padding:0.2rem 0.6rem;border-radius:var(--radius-full);border:1px solid var(--glass-border);}
  .portfolio-cta{font-size:0.85rem;padding:0.5rem 1.25rem;}
  .portfolio-cta-wrap{text-align:center;margin-top:3rem;}
  .portfolio-cta-wrap p{color:var(--text-secondary);margin-bottom:1.25rem;font-size:1.05rem;}

  /* Why */
  .why-section{background:var(--dark-navy-2);position:relative;overflow:hidden;}
  .why-grid{display:grid;grid-template-columns:1fr 1.5fr;gap:4rem;align-items:center;}
  .why-left .section-tag{margin-bottom:1rem;}
  .why-left .section-title{text-align:left;margin-bottom:1.25rem;}
  .why-desc{color:var(--text-secondary);line-height:1.8;margin-bottom:2rem;font-size:1rem;}
  .why-avatar-wrap{display:flex;align-items:center;gap:1.25rem;margin-bottom:2rem;background:var(--glass-bg);border:1px solid var(--glass-border-gold);border-radius:var(--radius-lg);padding:1.25rem;}
  .why-avatar{width:70px;height:70px;border-radius:50%;object-fit:cover;border:3px solid var(--gold);flex-shrink:0;}
  .why-avatar-info{display:flex;flex-direction:column;gap:0.2rem;}
  .why-avatar-info strong{color:var(--text-primary);font-size:1rem;font-weight:700;}
  .why-avatar-info span{color:var(--text-secondary);font-size:0.85rem;}
  .why-location{display:flex;align-items:center;gap:0.4rem;color:var(--gold) !important;font-size:0.8rem !important;}
  .why-benefits-grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
  .benefit-card{background:var(--dark-card);border:1px solid var(--glass-border);border-radius:var(--radius-md);padding:1.5rem;transition:var(--transition-normal);position:relative;overflow:hidden;}
  .benefit-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--gold-gradient);opacity:0;transition:var(--transition-normal);}
  .benefit-card:hover{border-color:var(--glass-border-gold);transform:translateY(-4px);box-shadow:var(--shadow-card-hover);}
  .benefit-card:hover::before{opacity:1;}
  .benefit-icon{width:44px;height:44px;background:rgba(212,168,67,0.1);border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;margin-bottom:0.75rem;transition:var(--transition-normal);}
  .benefit-icon i{font-size:1.1rem;color:var(--gold);transition:var(--transition-normal);}
  .benefit-card:hover .benefit-icon{background:var(--gold-gradient);}
  .benefit-card:hover .benefit-icon i{color:var(--dark-navy);}
  .benefit-card h4{font-size:0.95rem;font-weight:700;color:var(--text-primary);margin-bottom:0.4rem;}
  .benefit-card p{font-size:0.82rem;color:var(--text-secondary);line-height:1.6;}

  /* Testimonials */
  .testimonials-section{background:var(--dark-navy-3);position:relative;}
  .testimonials-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:1.5rem;}
  .testimonial-card{background:var(--dark-card);border:1px solid var(--glass-border);border-radius:var(--radius-lg);padding:2rem;position:relative;transition:var(--transition-normal);overflow:hidden;}
  .testimonial-card::before{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:var(--gold-gradient);opacity:0;transition:var(--transition-normal);}
  .testimonial-card:hover{border-color:var(--glass-border-gold);transform:translateY(-4px);box-shadow:var(--shadow-card-hover);}
  .testimonial-card:hover::before{opacity:1;}
  .testimonial-quote{color:var(--gold);font-size:1.5rem;opacity:0.4;margin-bottom:1rem;}
  .stars{display:flex;gap:0.2rem;margin-bottom:1rem;}
  .stars i{color:var(--gold);font-size:0.9rem;}
  .testimonial-text{color:var(--text-secondary);font-size:0.9rem;line-height:1.8;margin-bottom:1.5rem;font-style:italic;}
  .testimonial-author{display:flex;align-items:center;gap:0.75rem;}
  .author-avatar{width:44px;height:44px;border-radius:50%;background:var(--gold-gradient);display:flex;align-items:center;justify-content:center;font-size:0.8rem;font-weight:700;color:var(--dark-navy);flex-shrink:0;}
  .author-info{display:flex;flex-direction:column;}
  .author-info strong{color:var(--text-primary);font-size:0.92rem;font-weight:700;}
  .author-info span{color:var(--text-muted);font-size:0.8rem;}

  /* Form Section */
  .form-section{background:var(--dark-navy-2);position:relative;overflow:hidden;}
  .form-wrapper{max-width:880px;margin:0 auto;background:var(--dark-card);border:1px solid var(--glass-border-gold);border-radius:var(--radius-xl);padding:3rem;position:relative;z-index:1;box-shadow:var(--shadow-gold);}
  .project-form{display:flex;flex-direction:column;gap:1.5rem;}
  .hp-field{position:absolute;left:-9999px;opacity:0;pointer-events:none;height:0;overflow:hidden;}
  .form-section-title{display:flex;align-items:center;gap:1rem;border-bottom:1px solid var(--glass-border);padding-bottom:1rem;}
  .form-step-badge{background:var(--gold-gradient);color:var(--dark-navy);font-size:0.75rem;font-weight:800;padding:0.25rem 0.75rem;border-radius:var(--radius-full);letter-spacing:0.05em;white-space:nowrap;}
  .form-section-title h3{font-size:1rem;font-weight:700;color:var(--text-primary);}
  .form-row{display:grid;grid-template-columns:1fr 1fr;gap:1.25rem;}
  .form-group{display:flex;flex-direction:column;gap:0.5rem;}
  .form-group.full-width{grid-column:1/-1;}
  .form-label{font-size:0.88rem;font-weight:600;color:var(--text-secondary);display:flex;align-items:center;gap:0.4rem;}
  .form-label i{color:var(--gold);font-size:0.85rem;width:16px;}
  .required{color:#ef4444;font-size:0.75rem;}
  .form-control{background:var(--dark-navy-5);border:1.5px solid var(--glass-border);border-radius:var(--radius-md);color:var(--text-primary);font-size:0.92rem;padding:0.8rem 1rem;font-family:inherit;width:100%;transition:var(--transition-fast);-webkit-appearance:none;appearance:none;}
  .form-control:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(212,168,67,0.15);background:rgba(212,168,67,0.03);}
  .form-control.error{border-color:#ef4444;box-shadow:0 0 0 3px rgba(239,68,68,0.1);}
  .form-control::placeholder{color:var(--text-muted);}
  select.form-control{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24'%3E%3Cpath fill='%23d4a843' d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 1rem center;padding-right:2.5rem;cursor:pointer;}
  select.form-control option{background:var(--dark-navy-3);color:var(--text-primary);}
  textarea.form-control{resize:vertical;min-height:120px;}
  .form-error{font-size:0.8rem;color:#ef4444;font-weight:500;min-height:1.2em;}
  .form-hint{font-size:0.78rem;color:var(--text-muted);}
  .dynamic-fields-container{background:rgba(212,168,67,0.03);border:1px solid var(--glass-border-gold);border-radius:var(--radius-md);padding:1.5rem;transition:var(--transition-normal);}
  .dynamic-fields-container:empty{display:none;}
  .dynamic-fields-inner{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
  .dynamic-fields-title{font-size:0.9rem;font-weight:700;color:var(--gold);margin-bottom:1rem;display:flex;align-items:center;gap:0.5rem;}
  .whatsapp-upload-box{background:rgba(37,211,102,0.05);border:1.5px solid rgba(37,211,102,0.2);border-radius:var(--radius-md);padding:1.25rem;text-align:center;display:flex;flex-direction:column;align-items:center;gap:0.4rem;min-height:120px;justify-content:center;}
  .whatsapp-upload-box>i{font-size:2rem;color:#25d366;}
  .whatsapp-upload-box p{color:var(--text-secondary);font-size:0.85rem;}
  .form-submit-wrap{display:flex;flex-direction:column;align-items:center;gap:0.75rem;margin-top:0.5rem;}
  .submit-btn{min-width:280px;justify-content:center;font-size:1rem;}
  .form-privacy{font-size:0.78rem;color:var(--text-muted);display:flex;align-items:center;gap:0.4rem;}
  .form-privacy i{color:var(--gold);}
  .form-message{display:flex;align-items:flex-start;gap:1rem;padding:1.25rem 1.5rem;border-radius:var(--radius-md);margin-top:1rem;}
  .form-message.success{background:rgba(34,197,94,0.1);border:1px solid rgba(34,197,94,0.3);}
  .form-message.error{background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);}
  .form-message.success i{color:#22c55e;font-size:1.4rem;flex-shrink:0;}
  .form-message.error i{color:#ef4444;font-size:1.4rem;flex-shrink:0;}
  .form-message strong{display:block;margin-bottom:0.25rem;}
  .form-message.success strong{color:#22c55e;}
  .form-message.error strong{color:#ef4444;}
  .form-message p{font-size:0.88rem;color:var(--text-secondary);}
  .form-message a{color:var(--gold);text-decoration:underline;}

  /* FAQ */
  .faq-section{background:var(--dark-navy-3);}
  .faq-grid{max-width:800px;margin:0 auto 3rem;display:flex;flex-direction:column;gap:1rem;}
  .faq-item{background:var(--dark-card);border:1px solid var(--glass-border);border-radius:var(--radius-md);overflow:hidden;transition:var(--transition-normal);}
  .faq-item.active{border-color:var(--glass-border-gold);box-shadow:0 4px 20px rgba(212,168,67,0.1);}
  .faq-question{width:100%;display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1.25rem 1.5rem;color:var(--text-primary);font-size:0.95rem;font-weight:600;text-align:left;cursor:pointer;transition:var(--transition-fast);background:transparent;font-family:inherit;border:none;}
  .faq-question span:first-child{display:flex;align-items:center;gap:0.75rem;}
  .faq-question span:first-child i{color:var(--gold);font-size:0.9rem;flex-shrink:0;width:16px;}
  .faq-question:hover{color:var(--gold);}
  .faq-icon{color:var(--gold);flex-shrink:0;transition:transform var(--transition-normal);}
  .faq-item.active .faq-icon{transform:rotate(180deg);}
  .faq-answer{max-height:0;overflow:hidden;transition:max-height 0.4s ease,padding 0.3s ease;}
  .faq-answer p{padding:0 1.5rem 1.25rem;color:var(--text-secondary);font-size:0.9rem;line-height:1.8;}
  .faq-answer p strong{color:var(--text-primary);}
  .faq-item.active .faq-answer{max-height:300px;}
  .faq-cta{text-align:center;}
  .faq-cta p{color:var(--text-secondary);margin-bottom:1rem;font-size:1.05rem;}

  /* Contact Info */
  .contact-info-section{background:var(--dark-navy-2);}
  .contact-grid{display:grid;grid-template-columns:1fr 1.5fr;gap:3rem;align-items:start;}
  .contact-cards{display:flex;flex-direction:column;gap:1rem;}
  .contact-card{display:flex;align-items:center;gap:1rem;background:var(--dark-card);border:1px solid var(--glass-border);border-radius:var(--radius-md);padding:1.25rem 1.5rem;transition:var(--transition-normal);text-decoration:none;}
  .contact-card:hover{border-color:var(--glass-border-gold);transform:translateX(6px);box-shadow:var(--shadow-card-hover);}
  .contact-card-icon{width:46px;height:46px;border-radius:50%;background:rgba(212,168,67,0.1);border:1px solid var(--glass-border-gold);display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:var(--transition-fast);}
  .contact-card-icon i{color:var(--gold);font-size:1.1rem;}
  .contact-card:hover .contact-card-icon{background:var(--gold-gradient);}
  .contact-card:hover .contact-card-icon i{color:var(--dark-navy);}
  .whatsapp-icon{background:rgba(37,211,102,0.1) !important;border-color:rgba(37,211,102,0.2) !important;}
  .whatsapp-icon i{color:#25d366 !important;}
  .contact-card:hover .whatsapp-icon{background:#25d366 !important;border-color:transparent !important;}
  .contact-card:hover .whatsapp-icon i{color:#fff !important;}
  .contact-label{display:block;font-size:0.75rem;color:var(--text-muted);font-weight:500;text-transform:uppercase;letter-spacing:0.08em;}
  .contact-value{display:block;color:var(--text-primary);font-size:0.92rem;font-weight:600;transition:var(--transition-fast);}
  .contact-card:hover .contact-value{color:var(--gold);}
  .contact-socials{display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:0.5rem;}
  .social-btn{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1rem;color:var(--text-primary);background:var(--dark-card);border:1px solid var(--glass-border);transition:var(--transition-normal);}
  .social-btn:hover{transform:translateY(-3px);box-shadow:0 8px 24px rgba(0,0,0,0.4);}
  .social-btn.instagram:hover{background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);border-color:transparent;}
  .social-btn.facebook:hover{background:#1877f2;border-color:transparent;}
  .social-btn.linkedin:hover{background:#0a66c2;border-color:transparent;}
  .social-btn.twitter:hover,.social-btn.threads:hover{background:#000;border-color:transparent;}
  .contact-map{border-radius:var(--radius-lg);overflow:hidden;border:1px solid var(--glass-border-gold);box-shadow:var(--shadow-gold);}

  /* Footer */
  .footer{background:var(--dark-navy-4);border-top:1px solid var(--glass-border-gold);}
  .footer-main{padding:4rem 0;}
  .footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1.5fr;gap:3rem;}
  .footer-brand{display:flex;flex-direction:column;gap:1.25rem;}
  .footer-logo{display:flex;align-items:center;gap:0.75rem;text-decoration:none;width:fit-content;}
  .footer-desc{color:var(--text-secondary);font-size:0.9rem;line-height:1.8;max-width:300px;}
  .footer-socials{display:flex;gap:0.75rem;flex-wrap:wrap;}
  .footer-social-link{width:38px;height:38px;border-radius:50%;background:var(--glass-bg);border:1px solid var(--glass-border);display:flex;align-items:center;justify-content:center;color:var(--text-secondary);font-size:0.9rem;transition:var(--transition-normal);}
  .footer-social-link:hover{background:var(--gold-gradient);color:var(--dark-navy);border-color:transparent;transform:translateY(-2px);}
  .footer-col-title{font-size:0.95rem;font-weight:700;color:var(--gold);margin-bottom:1.25rem;letter-spacing:0.05em;text-transform:uppercase;}
  .footer-links{display:flex;flex-direction:column;gap:0.6rem;}
  .footer-link{color:var(--text-secondary);font-size:0.88rem;display:flex;align-items:center;gap:0.4rem;transition:var(--transition-fast);}
  .footer-link i{color:var(--gold);font-size:0.65rem;}
  .footer-link:hover{color:var(--gold);padding-left:4px;}
  .footer-contact-list{display:flex;flex-direction:column;gap:0.75rem;margin-bottom:1.5rem;}
  .footer-contact-list li{display:flex;align-items:flex-start;gap:0.6rem;font-size:0.88rem;color:var(--text-secondary);}
  .footer-contact-list li i{color:var(--gold);font-size:0.85rem;margin-top:0.15rem;flex-shrink:0;}
  .footer-contact-list a{color:var(--text-secondary);transition:var(--transition-fast);word-break:break-word;}
  .footer-contact-list a:hover{color:var(--gold);}
  .footer-wa-btn{font-size:0.88rem;padding:0.6rem 1.25rem;}
  .footer-bottom{border-top:1px solid var(--glass-border);padding:1.5rem 0;}
  .footer-bottom-inner{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;}
  .footer-bottom-inner p{font-size:0.85rem;color:var(--text-muted);}
  .footer-made{display:flex;align-items:center;gap:0.4rem;}

  /* Float Buttons */
  .float-btn{position:fixed;right:1.5rem;width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.4rem;color:#fff;z-index:var(--z-float);box-shadow:0 4px 20px rgba(0,0,0,0.4);transition:var(--transition-normal);text-decoration:none;cursor:pointer;border:none;}
  .float-btn:hover{transform:scale(1.12);box-shadow:0 8px 32px rgba(0,0,0,0.5);}
  .float-whatsapp{bottom:10rem;background:#25d366;animation:floatPulse 2.5s ease-in-out infinite;}
  .float-whatsapp:hover{background:#1db954;}
  .float-call{bottom:6.5rem;background:var(--electric-blue-dark);}
  .float-call:hover{background:var(--electric-blue);}
  .float-tooltip{position:absolute;right:calc(100% + 10px);background:var(--dark-navy-3);border:1px solid var(--glass-border-gold);color:var(--text-primary);font-size:0.78rem;font-weight:600;padding:0.4rem 0.8rem;border-radius:var(--radius-sm);white-space:nowrap;opacity:0;transform:translateX(8px);transition:var(--transition-fast);pointer-events:none;}
  .float-btn:hover .float-tooltip{opacity:1;transform:translateX(0);}
  .back-to-top{position:fixed;bottom:2rem;right:1.5rem;width:44px;height:44px;border-radius:50%;background:var(--gold-gradient);color:var(--dark-navy);border:none;cursor:pointer;font-size:1rem;display:flex;align-items:center;justify-content:center;z-index:var(--z-float);box-shadow:0 4px 16px rgba(212,168,67,0.4);opacity:0;transform:translateY(20px);transition:var(--transition-normal);pointer-events:none;}
  .back-to-top.visible{opacity:1;transform:translateY(0);pointer-events:all;}
  .back-to-top:hover{transform:translateY(-4px) scale(1.1);box-shadow:0 8px 24px rgba(212,168,67,0.5);}

  /* Responsive */
  @media(max-width:1024px){
    .why-grid{grid-template-columns:1fr;gap:3rem;}
    .footer-grid{grid-template-columns:1fr 1fr;gap:2.5rem;}
    .contact-grid{grid-template-columns:1fr;gap:2rem;}
  }
  @media(max-width:768px){
    :root{--section-py:4rem;}
    .nav-links,.nav-cta{display:none;}
    .hamburger{display:flex;}
    .hero-content{padding:7rem 1rem 3rem;}
    .hero-stat{padding:0.4rem 0.75rem;}
    .stat-num{font-size:1.6rem;}
    .trust-grid{display:grid;grid-template-columns:1fr 1fr 1fr;}
    .trust-item{border-right:none;border-bottom:1px solid var(--glass-border);justify-content:center;padding:0.75rem;font-size:0.82rem;flex-direction:column;text-align:center;gap:0.3rem;}
    .services-grid{grid-template-columns:1fr;}
    .process-timeline{grid-template-columns:1fr;gap:1.5rem;}
    .pricing-grid{grid-template-columns:1fr;gap:1.5rem;}
    .pricing-featured{transform:none;}
    .portfolio-grid{grid-template-columns:1fr;}
    .why-benefits-grid{grid-template-columns:1fr;}
    .testimonials-grid{grid-template-columns:1fr;}
    .form-wrapper{padding:1.75rem 1.25rem;}
    .form-row{grid-template-columns:1fr;}
    .footer-grid{grid-template-columns:1fr;gap:2rem;}
    .footer-bottom-inner{flex-direction:column;text-align:center;}
    .float-whatsapp{bottom:8.5rem;width:50px;height:50px;font-size:1.2rem;}
    .float-call{bottom:5.5rem;width:50px;height:50px;font-size:1.1rem;}
  }
  @media(max-width:480px){
    html{font-size:15px;}
    .hero-btns{flex-direction:column;align-items:center;}
    .btn-lg{width:100%;max-width:320px;justify-content:center;}
    .trust-grid{grid-template-columns:1fr 1fr;}
    .dynamic-fields-inner{grid-template-columns:1fr;}
    .section-title{font-size:1.8rem;}
    .logo-secondary{display:none;}
  }
  @media(prefers-reduced-motion:reduce){
    *{transition:none !important;animation:none !important;}
  }
  `;
}

// ===================== EMAILJS CONFIG =====================
function getEmailJSConfig() {
  return `
  const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'gmoTcDWuk1WWjhlC-',
    SERVICE_ID: 'service_oms9w9w',
    TEMPLATE_ID: 'template_5gfwkcn',
  };
  (function(){
    if(typeof emailjs!=='undefined'){
      emailjs.init({publicKey:EMAILJS_CONFIG.PUBLIC_KEY});
      console.log('%c✅ EmailJS initialized','color:#22c55e;');
    }
  })();
  `;
}

// ===================== MAIN SCRIPT =====================
function getMainScript() {
  return `
  'use strict';
  // ====== CONFIG ======
  const WA_NUM = '918573074117';

  // ====== UTILS ======
  function throttle(fn,limit=100){let t;return function(...a){if(!t){fn.apply(this,a);t=true;setTimeout(()=>t=false,limit);}}}
  function debounce(fn,d=300){let t;return function(...a){clearTimeout(t);t=setTimeout(()=>fn.apply(this,a),d);}}

  // ====== SCROLL PROGRESS ======
  const sp=document.getElementById('scroll-progress');
  window.addEventListener('scroll',throttle(()=>{
    const wh=document.documentElement.scrollHeight-window.innerHeight;
    sp.style.width=(window.scrollY/wh*100).toFixed(1)+'%';
  },16));

  // ====== NAVBAR ======
  const navbar=document.getElementById('navbar');
  const hamburger=document.getElementById('hamburger');
  const mobileMenu=document.getElementById('mobile-menu');
  window.addEventListener('scroll',throttle(()=>{
    navbar.classList.toggle('scrolled',window.scrollY>50);
    // Active link
    document.querySelectorAll('section[id]').forEach(s=>{
      if(window.scrollY>=s.offsetTop-100){
        document.querySelectorAll('.nav-link').forEach(l=>{
          l.classList.remove('active');l.removeAttribute('aria-current');
          if(l.getAttribute('href')==='#'+s.id){l.classList.add('active');l.setAttribute('aria-current','page');}
        });
      }
    });
  },50));

  function closeMobileMenu(){
    mobileMenu.classList.remove('active');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded','false');
    mobileMenu.setAttribute('aria-hidden','true');
    document.body.style.overflow='';
  }

  hamburger.addEventListener('click',()=>{
    const isOpen=mobileMenu.classList.toggle('active');
    hamburger.classList.toggle('active',isOpen);
    hamburger.setAttribute('aria-expanded',isOpen.toString());
    mobileMenu.setAttribute('aria-hidden',(!isOpen).toString());
    document.body.style.overflow=isOpen?'hidden':'';
  });

  document.querySelectorAll('.mobile-link,.mobile-cta').forEach(l=>l.addEventListener('click',closeMobileMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMobileMenu();});

  // ====== SMOOTH SCROLL ======
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',function(e){
      const t=this.getAttribute('href');
      if(t==='#'||t==='#!')return;
      const el=document.querySelector(t);
      if(!el)return;
      e.preventDefault();
      closeMobileMenu();
      const off=navbar.offsetHeight;
      window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-off-20,behavior:'smooth'});
    });
  });

  // ====== SCROLL ANIMATIONS ======
  const animEls=document.querySelectorAll('.animate-fade-up,.animate-fade-left,.animate-fade-right');
  if('IntersectionObserver' in window){
    const obs=new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          const el=entry.target;
          const delay=parseFloat(el.style.animationDelay||'0')*1000;
          setTimeout(()=>el.classList.add('visible'),delay);
          obs.unobserve(el);
        }
      });
    },{threshold:0.1,rootMargin:'0px 0px -50px 0px'});
    animEls.forEach(el=>obs.observe(el));
  } else {
    animEls.forEach(el=>el.classList.add('visible'));
  }

  // ====== COUNTER ANIMATION ======
  let countersStarted=false;
  function startCounters(){
    if(countersStarted)return;
    const stats=document.querySelector('.hero-stats');
    if(!stats)return;
    const rect=stats.getBoundingClientRect();
    if(rect.top<=window.innerHeight){
      countersStarted=true;
      document.querySelectorAll('.stat-num[data-count]').forEach(el=>{
        const target=parseInt(el.getAttribute('data-count'),10);
        const step=target/(2000/16);
        let cur=0;
        const timer=setInterval(()=>{
          cur+=step;
          if(cur>=target){cur=target;clearInterval(timer);}
          el.textContent=Math.round(cur);
        },16);
      });
    }
  }
  window.addEventListener('scroll',throttle(startCounters,100));
  setTimeout(startCounters,800);

  // ====== BACK TO TOP ======
  const btt=document.getElementById('backToTop');
  window.addEventListener('scroll',throttle(()=>{btt.classList.toggle('visible',window.scrollY>400);},100));
  btt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  // ====== PORTFOLIO FILTER ======
  document.querySelectorAll('.filter-btn').forEach(btn=>{
    btn.addEventListener('click',function(){
      const filter=this.getAttribute('data-filter');
      document.querySelectorAll('.filter-btn').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false');});
      this.classList.add('active');this.setAttribute('aria-pressed','true');
      document.querySelectorAll('.portfolio-card').forEach(card=>{
        const cat=card.getAttribute('data-category');
        if(filter==='all'||cat===filter){
          card.classList.remove('hidden');
          card.style.opacity='0';card.style.transform='scale(0.95)';
          requestAnimationFrame(()=>setTimeout(()=>{card.style.transition='opacity 0.4s,transform 0.4s';card.style.opacity='1';card.style.transform='scale(1)';},10));
        } else {
          card.style.transition='opacity 0.3s,transform 0.3s';card.style.opacity='0';card.style.transform='scale(0.9)';
          setTimeout(()=>card.classList.add('hidden'),300);
        }
      });
    });
  });

  // ====== FAQ ACCORDION ======
  document.querySelectorAll('.faq-item').forEach(item=>{
    const q=item.querySelector('.faq-question');
    const a=item.querySelector('.faq-answer');
    q.addEventListener('click',()=>{
      const isOpen=item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i=>{
        i.classList.remove('active');
        i.querySelector('.faq-question').setAttribute('aria-expanded','false');
        i.querySelector('.faq-answer').setAttribute('aria-hidden','true');
      });
      if(!isOpen){item.classList.add('active');q.setAttribute('aria-expanded','true');a.setAttribute('aria-hidden','false');}
    });
  });

  // ====== DYNAMIC FIELDS ======
  const DYNAMIC_FIELDS={
    hotel:{title:'🏨 Hotel Website Details',fields:[
      {id:'hotelRooms',name:'hotelRooms',label:'Number of Rooms',type:'number',placeholder:'e.g. 25'},
      {id:'bookingRequired',name:'bookingRequired',label:'Booking System Required?',type:'select',options:['Yes - Online Booking Form','No - Just Inquiry Form','WhatsApp Booking']},
      {id:'amenities',name:'amenities',label:'Key Amenities to Highlight',type:'text',placeholder:'e.g. Pool, Spa, Restaurant'},
      {id:'targetGuests',name:'targetGuests',label:'Target Guest Type',type:'select',options:['Business Travelers','Leisure/Family','Both','Pilgrims/Tourists']},
    ]},
    restaurant:{title:'🍽️ Restaurant Website Details',fields:[
      {id:'menuAvailable',name:'menuAvailable',label:'Menu Available?',type:'select',options:['Yes - I will provide the menu','Partial - Need help creating','No - Design menu from scratch']},
      {id:'tableBooking',name:'tableBooking',label:'Table Booking Required?',type:'select',options:['Yes - Online Booking Form','Yes - WhatsApp Booking','No - Walk-in Only']},
      {id:'cuisineType',name:'cuisineType',label:'Cuisine Type',type:'text',placeholder:'e.g. North Indian, Continental'},
      {id:'deliveryService',name:'deliveryService',label:'Home Delivery Service?',type:'select',options:['Yes','No','Planning Soon']},
    ]},
    portfolio:{title:'🎨 Portfolio Website Details',fields:[
      {id:'skills',name:'skills',label:'Your Key Skills',type:'text',placeholder:'e.g. Graphic Design, Photography'},
      {id:'resumeLink',name:'resumeLink',label:'Resume / CV Link',type:'url',placeholder:'https://drive.google.com/...'},
      {id:'portfolioType',name:'portfolioType',label:'Type of Work to Showcase',type:'select',options:['Design / Creative','Photography / Videography','Writing / Content','Development','Other']},
      {id:'projectCount',name:'projectCount',label:'Number of Projects to Show',type:'number',placeholder:'e.g. 10'},
    ]},
    business:{title:'🏢 Business Website Details',fields:[
      {id:'businessServices',name:'businessServices',label:'Services/Products Offered',type:'text',placeholder:'e.g. Plumbing, Electrical, AC Repair'},
      {id:'businessInfo',name:'businessInfo',label:'Unique Selling Points',type:'text',placeholder:'What makes your business special?'},
      {id:'targetAudience',name:'targetAudience',label:'Target Audience',type:'text',placeholder:'e.g. Homeowners, SMEs, Students'},
      {id:'existingSite',name:'existingSite',label:'Do You Have an Existing Website?',type:'select',options:['No - First Website','Yes - Need Redesign','Yes - Need Update']},
    ]},
    gym:{title:'💪 Gym Website Details',fields:[
      {id:'gymCapacity',name:'gymCapacity',label:'Gym Capacity / Size',type:'select',options:['Small (< 1000 sq ft)','Medium (1000–3000 sq ft)','Large (3000+ sq ft)']},
      {id:'membershipPlans',name:'membershipPlans',label:'Number of Membership Plans',type:'number',placeholder:'e.g. 3'},
      {id:'trainerProfiles',name:'trainerProfiles',label:'Show Trainer Profiles?',type:'select',options:['Yes','No']},
      {id:'classSchedule',name:'classSchedule',label:'Class Schedule Required?',type:'select',options:['Yes','No','Not Sure']},
    ]},
    coaching:{title:'🎓 Coaching Website Details',fields:[
      {id:'coachingType',name:'coachingType',label:'Type of Coaching',type:'text',placeholder:'e.g. Life Coaching, IIT-JEE, UPSC'},
      {id:'courseCount',name:'courseCount',label:'Number of Courses/Programs',type:'number',placeholder:'e.g. 5'},
      {id:'onlineOffline',name:'onlineOffline',label:'Mode of Teaching',type:'select',options:['Online Only','Offline Only','Both Online & Offline']},
      {id:'sessionBooking',name:'sessionBooking',label:'Session Booking Required?',type:'select',options:['Yes','No','WhatsApp Booking']},
    ]},
    salon:{title:'✂️ Salon Website Details',fields:[
      {id:'salonType',name:'salonType',label:'Salon Type',type:'select',options:['Unisex Salon','Ladies Salon / Beauty Parlour','Gents Salon / Barbershop','Spa & Wellness']},
      {id:'appointmentRequired',name:'appointmentRequired',label:'Appointment Booking Required?',type:'select',options:['Yes - Online Form','Yes - WhatsApp','No - Walk-in Only']},
      {id:'serviceCount',name:'serviceCount',label:'Number of Services to List',type:'number',placeholder:'e.g. 15'},
      {id:'galleryImages',name:'galleryImages',label:'Before/After Gallery?',type:'select',options:['Yes','No','Maybe Later']},
    ]},
    other:{title:'⚡ Custom Website Details',fields:[
      {id:'industryType',name:'industryType',label:'Your Industry / Niche',type:'text',placeholder:'e.g. Real Estate, NGO, Education'},
      {id:'mainFeatures',name:'mainFeatures',label:'Key Features Needed',type:'text',placeholder:'e.g. Login System, Maps, Gallery'},
      {id:'existingBranding',name:'existingBranding',label:'Do You Have Brand Assets?',type:'select',options:['Yes - Logo, Colors, Fonts','Partial - Logo Only','No - Need Full Branding']},
      {id:'urgencyLevel',name:'urgencyLevel',label:'Project Urgency',type:'select',options:['Urgent (< 1 Week)','Normal (1-3 Weeks)','Flexible']},
    ]},
  };

  const wsType=document.getElementById('websiteType');
  const dynFields=document.getElementById('dynamicFields');

  function genDynFields(type){
    const cfg=DYNAMIC_FIELDS[type];
    if(!cfg){dynFields.innerHTML='';return;}
    let html='<div class="dynamic-fields-title"><i class="fas fa-sliders-h"></i>'+cfg.title+'</div><div class="dynamic-fields-inner">';
    cfg.fields.forEach(f=>{
      html+='<div class="form-group"><label for="'+f.id+'" class="form-label"><i class="fas fa-angle-right"></i> '+f.label+'</label>';
      if(f.type==='select'){
        html+='<select id="'+f.id+'" name="'+f.id+'" class="form-control"><option value="" disabled selected>— Select —</option>';
        f.options.forEach(o=>{html+='<option value="'+o+'">'+o+'</option>';});
        html+='</select>';
      } else {
        html+='<input type="'+f.type+'" id="'+f.id+'" name="'+f.id+'" class="form-control" placeholder="'+(f.placeholder||'')+'" />';
      }
      html+='</div>';
    });
    html+='</div>';
    dynFields.innerHTML=html;
  }

  wsType.addEventListener('change',function(){
    dynFields.style.opacity='0';dynFields.style.transform='translateY(-10px)';
    setTimeout(()=>{
      genDynFields(this.value);
      dynFields.style.transition='opacity 0.3s,transform 0.3s';
      dynFields.style.opacity='1';dynFields.style.transform='translateY(0)';
    },200);
  });

  // Pre-select package from pricing CTA
  document.querySelectorAll('.plan-btn[data-plan]').forEach(btn=>{
    btn.addEventListener('click',function(){
      const plan=this.getAttribute('data-plan');
      const pkg=document.getElementById('package');
      setTimeout(()=>{
        if(pkg){pkg.value=plan;pkg.style.borderColor='var(--gold)';pkg.style.boxShadow='0 0 0 3px rgba(212,168,67,0.15)';setTimeout(()=>{pkg.style.borderColor='';pkg.style.boxShadow='';},2000);}
      },700);
    });
  });

  // ====== FORM VALIDATION & SUBMIT ======
  const form=document.getElementById('projectForm');
  const submitBtn=document.getElementById('submitBtn');
  const btnTxt=submitBtn.querySelector('.btn-text');
  const btnLd=submitBtn.querySelector('.btn-loading');
  const successEl=document.getElementById('form-success');
  const errorEl=document.getElementById('form-error');

  function validateField(field){
    const errEl=field.parentElement.querySelector('.form-error');
    let valid=true,msg='';
    field.classList.remove('error');
    if(field.required&&!field.value.trim()){valid=false;msg='This field is required.';}
    else if(field.type==='email'&&field.value.trim()){if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())){valid=false;msg='Please enter a valid email address.';}}
    else if(field.type==='tel'&&field.value.trim()){if(!/^[0-9+\-\s]{10,15}$/.test(field.value.trim())){valid=false;msg='Please enter a valid phone number.';}}
    if(errEl)errEl.textContent=msg;
    if(!valid)field.classList.add('error');
    return valid;
  }

  form.addEventListener('input',debounce(e=>{if(e.target.hasAttribute('required')||e.target.type==='email'||e.target.type==='tel')validateField(e.target);},500));
  form.addEventListener('blur',e=>{if(e.target.hasAttribute('required'))validateField(e.target);},true);

  form.addEventListener('submit',async function(e){
    e.preventDefault();
    // Honeypot
    const hp=form.querySelector('input[name="_honey"]');
    if(hp&&hp.value)return;
    // Validate
    let allValid=true;
    form.querySelectorAll('[required]').forEach(f=>{if(!validateField(f))allValid=false;});
    if(!allValid){const fe=form.querySelector('.form-control.error');if(fe){fe.scrollIntoView({behavior:'smooth',block:'center'});fe.focus();}return;}
    // Loading
    btnTxt.style.display='none';btnLd.style.display='inline-flex';submitBtn.disabled=true;submitBtn.style.opacity='0.7';
    successEl.style.display='none';errorEl.style.display='none';
    // Collect data
    const fd=new FormData(form);
    const data={};
    fd.forEach((v,k)=>{if(k!=='_honey')data[k]=v;});
    const now=new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'});
    const planLabels={starter:'Starter — ₹1,999',business:'Business — ₹4,999',premium:'Premium — ₹9,999'};
    const emailData={
      from_name:data.fullName||'Not provided',
      business_name:data.businessName||'Not provided',
      email:data.email||'Not provided',
      mobile:data.mobile||'Not provided',
      whatsapp:data.whatsapp||'Not provided',
      city:data.city||'Not provided',
      selected_package:planLabels[data.package]||data.package||'Not selected',
      website_type:data.websiteType||'Not selected',
      project_description:data.description||'Not provided',
      drive_link:data.driveLink||'Not provided',
      timeline:data.timeline||'Not specified',
      reference_url:data.referenceUrl||'Not provided',
      submission_time:now,
      to_email:'arvindjaisal.dev@gmail.com',
      reply_to:data.email||'arvindjaisal.dev@gmail.com',
      extra_details:Object.keys(data).filter(k=>!['fullName','businessName','email','mobile','whatsapp','city','package','websiteType','description','driveLink','timeline','referenceUrl'].includes(k)).map(k=>k+': '+data[k]).join('\\n')||'None',
      whatsapp_link:'https://wa.me/'+(data.whatsapp||'').replace(/\\D/g,''),
    };
    try{
      const res=await emailjs.send(EMAILJS_CONFIG.SERVICE_ID,EMAILJS_CONFIG.TEMPLATE_ID,emailData,EMAILJS_CONFIG.PUBLIC_KEY);
      if(res.status===200){
        successEl.style.display='flex';
        form.reset();dynFields.innerHTML='';
        successEl.scrollIntoView({behavior:'smooth',block:'center'});
        setTimeout(()=>successEl.style.display='none',8000);
        setTimeout(()=>{
          const waMsg=encodeURIComponent('Hi Arvind! I just submitted a project request.\\n\\nName: '+data.fullName+'\\nPackage: '+emailData.selected_package+'\\nType: '+data.websiteType+'\\nPhone: '+data.mobile);
          window.open('https://wa.me/'+WA_NUM+'?text='+waMsg,'_blank');
        },2000);
      }
    }catch(err){
      console.error('EmailJS Error:',err);
      errorEl.style.display='flex';
      errorEl.scrollIntoView({behavior:'smooth',block:'center'});
      setTimeout(()=>errorEl.style.display='none',10000);
    }finally{
      btnTxt.style.display='inline-flex';btnLd.style.display='none';submitBtn.disabled=false;submitBtn.style.opacity='1';
    }
  });

  // ====== CURRENT YEAR ======
  const yearEl=document.getElementById('currentYear');
  if(yearEl)yearEl.textContent=new Date().getFullYear();

  // ====== MOUSE PARALLAX FOR PARTICLES ======
  window.addEventListener('mousemove',throttle(e=>{
    const x=(e.clientX/window.innerWidth-0.5)*20;
    const y=(e.clientY/window.innerHeight-0.5)*20;
    document.querySelectorAll('.particle').forEach((p,i)=>{
      const s=(i+1)*0.8;
      p.style.transform='translate('+x*s+'px,'+y*s+'px)';
    });
  },30));

  // ====== CONSOLE BRANDING ======
  console.log('%c🚀 Arvind Jaisal Web Solutions\\n%carvindjaisal.dev@gmail.com | +91 8573074117','color:#d4a843;font-size:16px;font-weight:bold;','color:#94a3b8;font-size:12px;');
  `;
}

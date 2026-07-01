import { useState, useEffect } from "react";

interface Project {
  id: number;
  img: string;
  alt: string;
  category: string;
  cat: string;
  title: string;
  desc: string;
  tags: string[];
  details?: string;
  features?: string[];
  techStack?: string[];
  liveUrl?: string;
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "business", name: "Business" },
    { id: "hospitality", name: "Hospitality" },
    { id: "fitness", name: "Fitness" },
  ];

  const projects: Project[] = [
    {
      id: 1,
      img: "/portfolio-1.jpg",
      alt: "Corporate Business Website",
      category: "business",
      cat: "Business Website",
      title: "Corporate Business Website",
      desc: "Lead-generating corporate website with modern dark UI and gold accents.",
      tags: ["SEO Optimized", "Mobile First", "Fast Loading"],
      details: "A premium corporate website built to showcase company services, case studies, and generate high-intent sales leads. Features a fully custom dark interface integrated with contact forms and analytics dashboards.",
      features: ["Custom Lead Capture Forms", "Google Maps & Contact Cards Integration", "Interactive Service Highlights", "SEO Schema Markup Setup"],
      techStack: ["React", "Vite", "Vanilla CSS", "EmailJS"],
      liveUrl: "https://arvindjaisalwebsolutions.vercel.app/",
    },
    {
      id: 2,
      img: "/portfolio-2.jpg",
      alt: "Restaurant Website",
      category: "hospitality",
      cat: "Restaurant Website",
      title: "Fine Dining Restaurant",
      desc: "Elegant restaurant website with digital menu, table booking and Google Map.",
      tags: ["Table Booking", "Digital Menu", "Google Map"],
      details: "A beautiful, premium digital front for high-end restaurants. It displays digital menus categorized by cuisines and features an interactive table booking system designed to reduce drop-offs.",
      features: ["Interactive PDF/HTML Menus", "WhatsApp & Form Table Booking", "Location Maps & Hours Section", "Google Review Showcase Widget"],
      techStack: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      liveUrl: "https://arvindjaisalwebsolutions.vercel.app/",
    },
    {
      id: 3,
      img: "/portfolio-3.jpg",
      alt: "Gym Fitness Website",
      category: "fitness",
      cat: "Gym Website",
      title: "Premium Fitness Center",
      desc: "High-energy gym website with membership plans, schedules and trainer profiles.",
      tags: ["Membership Plans", "Schedules", "Trainers"],
      details: "Designed to drive gym membership sign-ups, this site lists multi-tier price packages, trainer certifications, class schedules, and client transformation before-after reviews.",
      features: ["Membership Pricing Grid", "Trainers Carousel", "Class Schedule Timesheet", "Before-After Showcase Grid"],
      techStack: ["HTML5", "Sass", "JavaScript", "EmailJS"],
      liveUrl: "https://arvindjaisalwebsolutions.vercel.app/",
    },
    {
      id: 4,
      img: "/portfolio-4.jpg",
      alt: "Luxury Hotel Website",
      category: "hospitality",
      cat: "Hotel Website",
      title: "Luxury Resort Hotel",
      desc: "Premium hotel website with room gallery, booking form and amenities showcase.",
      tags: ["Room Gallery", "Booking Form", "Amenities"],
      details: "An immersive hotel landing page that highlights guest rooms, amenities, location advantages, and seasonal package bookings with high-resolution imagery.",
      features: ["Room Galleries", "Amenities Showcase Grid", "Online Reservation Inquiry Form", "Local Attractions Guide Section"],
      techStack: ["Next.js", "React", "CSS Modules", "EmailJS"],
      liveUrl: "https://arvindjaisalwebsolutions.vercel.app/",
    },
    {
      id: 5,
      img: "/portfolio-5.jpg",
      alt: "Salon Website",
      category: "business",
      cat: "Salon Website",
      title: "Luxury Beauty Salon",
      desc: "Elegant salon website with service menu, appointment booking and gallery.",
      tags: ["Appointments", "Gallery", "Service Menu"],
      details: "An elegant, beauty-focused web application for hair, beauty, and nail salons. Integrates booking schedules directly so customers can reserve spots ahead of time.",
      features: ["Services Price Catalog", "Stylists & Experts Profile", "Dynamic Appointment Booking Form", "Instagram Live Photo Grid"],
      techStack: ["React", "Vanilla CSS", "EmailJS", "Vite"],
      liveUrl: "https://arvindjaisalwebsolutions.vercel.app/",
    },
    {
      id: 6,
      img: "/portfolio-6.jpg",
      alt: "Coaching Website",
      category: "business",
      cat: "Coaching Website",
      title: "Business Coaching Brand",
      desc: "Authority-building coaching website with courses, testimonials and booking system.",
      tags: ["Courses", "Testimonials", "Booking"],
      details: "An authority-building landing page built for business mentors, trainers, and educational tutors to listing available courses and capture discovery consultation calls.",
      features: ["Online Course Program Listing", "Client Video Testimonials Grid", "Free Discovery Call Booking Integration", "Newsletter Sign-up Form Widget"],
      techStack: ["Gatsby", "GraphQL", "Sass", "Mailchimp API"],
      liveUrl: "https://arvindjaisalwebsolutions.vercel.app/",
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const openModal = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <section id="portfolio" className="section portfolio-section" aria-labelledby="portfolio-title">
      <style>{`
        /* Portfolio Modal Styles */
        .portfolio-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(10, 14, 26, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.4s ease;
        }
        .portfolio-modal-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }
        .portfolio-modal-content {
          background: var(--dark-navy-2);
          border: 1px solid var(--glass-border-gold);
          border-radius: var(--radius-lg);
          max-width: 900px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow: var(--shadow-gold);
          transform: translateY(30px);
          transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .portfolio-modal-overlay.open .portfolio-modal-content {
          transform: translateY(0);
        }
        .modal-close-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: var(--transition-fast);
        }
        .modal-close-btn:hover {
          background: var(--gold-gradient);
          color: var(--dark-navy);
          border-color: transparent;
        }
        .modal-body {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          padding: 2.5rem;
        }
        .modal-left img {
          width: 100%;
          border-radius: var(--radius-md);
          border: 1px solid var(--glass-border);
          object-fit: cover;
          aspect-ratio: 16/10;
        }
        .modal-right {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .modal-cat {
          align-self: flex-start;
          background: var(--gold-gradient);
          color: var(--dark-navy);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.25rem 0.9rem;
          border-radius: var(--radius-full);
          letter-spacing: 0.05em;
        }
        .modal-title {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--text-primary);
        }
        .modal-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.7;
        }
        .modal-subtitle {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--gold);
          margin-bottom: 0.25rem;
          border-bottom: 1px solid var(--glass-border);
          padding-bottom: 0.35rem;
        }
        .modal-features-list {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          margin-bottom: 0.5rem;
        }
        .modal-features-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }
        .modal-features-list li i {
          color: var(--gold);
          font-size: 0.75rem;
          margin-top: 0.3rem;
        }
        .modal-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }
        .modal-tech-badge {
          background: rgba(59, 130, 246, 0.1);
          color: var(--electric-blue-light);
          font-size: 0.72rem;
          font-weight: 600;
          padding: 0.2rem 0.75rem;
          border-radius: var(--radius-full);
          border: 1px solid rgba(59, 130, 246, 0.2);
        }
        .modal-actions {
          margin-top: 1rem;
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        @media (max-width: 768px) {
          .modal-body {
            grid-template-columns: 1fr;
            padding: 1.5rem;
          }
          .portfolio-modal-content {
            max-height: 95vh;
          }
        }
      `}</style>

      <div className="container">
        <div className="section-header">
          <span className="section-tag animate-fade-up">Our Work</span>
          <h2 className="section-title animate-fade-up" id="portfolio-title">
            Premium <span className="gold-text">Portfolio</span>
          </h2>
          <p className="section-subtitle animate-fade-up">
            Real websites built for real businesses. Each project crafted with precision and purpose.
          </p>
        </div>

        <div className="portfolio-filters animate-fade-up" role="group" aria-label="Portfolio category filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${activeFilter === cat.id ? "active" : ""}`}
              onClick={() => setActiveFilter(cat.id)}
              aria-pressed={activeFilter === cat.id}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="portfolio-card animate-fade-up"
              style={{ animationDelay: `${index * 0.05}s`, cursor: "pointer" }}
              aria-label={`${project.title} project`}
              onClick={() => openModal(project)}
            >
              <div className="portfolio-img-wrap">
                <img src={project.img} alt={project.alt} loading="lazy" />
                <div className="portfolio-overlay">
                  <div className="portfolio-overlay-content">
                    <span className="portfolio-category">{project.cat}</span>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                    <div className="portfolio-tags">
                      {project.tags.map((tag, idx) => (
                        <span key={idx}>{tag}</span>
                      ))}
                    </div>
                    <button className="btn-gold portfolio-cta" onClick={(e) => {
                      e.stopPropagation();
                      openModal(project);
                    }}>
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="portfolio-cta-wrap animate-fade-up">
          <p>Want a website like these? Let's build yours today.</p>
          <a href="#contact" className="btn-gold btn-lg">
            Start Your Project →
          </a>
        </div>
      </div>

      {/* PORTFOLIO DETAIL MODAL */}
      <div
        className={`portfolio-modal-overlay ${selectedProject ? "open" : ""}`}
        onClick={closeModal}
      >
        {selectedProject && (
          <div
            className="portfolio-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close-btn" onClick={closeModal} aria-label="Close modal">
              <i className="fas fa-times" aria-hidden="true" />
            </button>

            <div className="modal-body">
              <div className="modal-left">
                <img src={selectedProject.img} alt={selectedProject.alt} />
                <div style={{ marginTop: "1rem" }}>
                  <div className="modal-subtitle">Tech Stack Used</div>
                  <div className="modal-tech-list">
                    {selectedProject.techStack?.map((tech, idx) => (
                      <span key={idx} className="modal-tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-right">
                <span className="modal-cat">{selectedProject.cat}</span>
                <h3 className="modal-title">{selectedProject.title}</h3>
                <p className="modal-desc">{selectedProject.details}</p>

                {selectedProject.features && (
                  <div>
                    <div className="modal-subtitle">Key Features Built</div>
                    <ul className="modal-features-list">
                      {selectedProject.features.map((feature, idx) => (
                        <li key={idx}>
                          <i className="fas fa-check" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="modal-actions">
                  <a
                    href={`https://wa.me/918573074117?text=${encodeURIComponent(
                      `Hi Arvind! I saw your work on the ${selectedProject.title} and want to build a similar website for my business.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold"
                  >
                    <i className="fab fa-whatsapp" aria-hidden="true" /> Build Similar
                  </a>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      <i className="fas fa-external-link-alt" aria-hidden="true" /> Live Demo
                    </a>
                  )}
                  <button className="btn-outline" onClick={closeModal}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

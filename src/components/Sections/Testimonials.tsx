import { useEffect, useState, useRef } from "react";

export default function Testimonials() {
  const testimonials = [
    {
      initials: "RK",
      name: "Rajesh Kumar",
      role: "Owner, Spice Garden Restaurant, Varanasi",
      text: '"Arvind delivered my restaurant website in just 7 days! The design is absolutely stunning and my customers love it. Our online inquiries have tripled since launch. Best investment for my business!"',
    },
    {
      initials: "PS",
      name: "Priya Sharma",
      role: "Life Coach & Mentor, Lucknow",
      text: '"I was skeptical at first but Arvind completely transformed my coaching business with a world-class website. My booking rate jumped 200% in the first month! Highly professional and responsive."',
    },
    {
      initials: "MA",
      name: "Mohd. Aamir",
      role: "Director, PowerZone Fitness, Agra",
      text: '"Outstanding work! Arvind built our gym website with all the features we needed — membership plans, class schedules, trainer profiles. The mobile experience is flawless. Worth every rupee!"',
    },
    {
      initials: "SG",
      name: "Sunita Gupta",
      role: "Owner, Glow Beauty Salon, Varanasi",
      text: '"My salon website looks absolutely gorgeous! Arvind understood exactly what I wanted and delivered beyond expectations. The appointment booking feature has been a game-changer for us."',
    },
    {
      initials: "VP",
      name: "Vivek Pandey",
      role: "Manager, Heritage Palace Hotel, Varanasi",
      text: '"Arvind is not just a developer — he\'s a digital marketing partner. The hotel website he built for us ranks on Google and gets us direct bookings daily. Tremendous ROI from day one!"',
    },
    {
      initials: "AS",
      name: "Anita Singh",
      role: "Founder, AgroFresh Organics, Varanasi",
      text: '"Affordable pricing, premium quality! I got a 5-page business website at ₹4999 that looks like it cost ₹50,000. Arvind is honest, hardworking and truly cares about his clients\' success."',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoplayTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isPaused) {
      autoplayTimer.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }
    return () => {
      if (autoplayTimer.current) clearInterval(autoplayTimer.current);
    };
  }, [isPaused, testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="section testimonials-section" aria-labelledby="testimonials-title">
      {/* Testimonials Slider Specific inline styles for transitions */}
      <style>{`
        .testimonials-slider-container {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
          overflow: hidden;
          padding: 1rem;
        }
        .testimonials-track {
          display: flex;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .testimonial-slide {
          min-width: 100%;
          box-sizing: border-box;
          opacity: 0.3;
          transform: scale(0.9);
          transition: opacity 0.6s ease, transform 0.6s ease;
          padding: 1rem;
        }
        .testimonial-slide.active {
          opacity: 1;
          transform: scale(1);
        }
        .slider-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          margin-top: 2rem;
        }
        .slider-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border-gold);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-fast);
        }
        .slider-btn:hover {
          background: var(--gold-gradient);
          color: var(--dark-navy);
          border-color: transparent;
          transform: scale(1.1);
        }
        .slider-dots {
          display: flex;
          gap: 0.5rem;
        }
        .slider-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--glass-border);
          border: none;
          cursor: pointer;
          transition: var(--transition-fast);
          padding: 0;
        }
        .slider-dot.active {
          background: var(--gold);
          transform: scale(1.2);
        }
      `}</style>

      <div className="container">
        <div className="section-header">
          <span className="section-tag animate-fade-up">Client Love</span>
          <h2 className="section-title animate-fade-up" id="testimonials-title">
            What Our <span className="gold-text">Clients Say</span>
          </h2>
          <p className="section-subtitle animate-fade-up">
            Real feedback from real clients who trusted us with their digital presence.
          </p>
        </div>

        <div
          className="testimonials-slider-container animate-fade-up"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="testimonials-track"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`testimonial-slide ${currentIndex === i ? "active" : ""}`}
              >
                <article className="testimonial-card" style={{ cursor: "default" }}>
                  <div className="testimonial-quote">
                    <i className="fas fa-quote-left" aria-hidden="true" />
                  </div>
                  <div className="stars">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <i key={starIdx} className="fas fa-star" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-author">
                    <div className="author-avatar">{t.initials}</div>
                    <div className="author-info">
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <div className="slider-controls">
            <button className="slider-btn" onClick={handlePrev} aria-label="Previous testimonial">
              <i className="fas fa-chevron-left" aria-hidden="true" />
            </button>
            <div className="slider-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`slider-dot ${currentIndex === i ? "active" : ""}`}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button className="slider-btn" onClick={handleNext} aria-label="Next testimonial">
              <i className="fas fa-chevron-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState, useRef } from "react";

interface StatItemProps {
  count: number;
  plus: string;
  label: string;
}

function StatItem({ count, plus, label }: StatItemProps) {
  const [displayCount, setDisplayCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime: number | null = null;
          const duration = 2000;

          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // easeOutQuad
            const easedProgress = progress * (2 - progress);
            setDisplayCount(Math.floor(easedProgress * count));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setDisplayCount(count);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [count]);

  return (
    <div className="hero-stat" ref={elementRef}>
      <div>
        <span className="stat-num">{displayCount}</span>
        <span className="stat-plus">{plus}</span>
      </div>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const particles = heroRef.current?.querySelectorAll(".particle");
    if (!particles) return;

    let ticking = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const x = (e.clientX / window.innerWidth - 0.5) * 20;
          const y = (e.clientY / window.innerHeight - 0.5) * 20;

          particles.forEach((p, i) => {
            const s = (i + 1) * 0.8;
            (p as HTMLElement).style.transform = `translate(${x * s}px, ${y * s}px)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef} aria-label="Hero Section">
      <div className="hero-bg" aria-hidden="true">
        <img src="/hero-bg.jpg" alt="" className="hero-bg-img" loading="eager" />
        <div className="hero-overlay"></div>
        <div className="particles" aria-hidden="true">
          <div className="particle p1"></div>
          <div className="particle p2"></div>
          <div className="particle p3"></div>
          <div className="particle p4"></div>
          <div className="particle p5"></div>
          <div className="particle p6"></div>
          <div className="particle p7"></div>
          <div className="particle p8"></div>
        </div>
        <div className="hero-grid" aria-hidden="true"></div>
      </div>

      <div className="hero-content container">
        <div className="hero-avatar-container animate-fade-up">
          <img src="/avatar.jpg" alt="Arvind Jaisal" className="hero-avatar-img" />
          <span className="hero-avatar-status" title="Active & Available for Projects"></span>
        </div>

        <div className="hero-badge animate-fade-up">
          <i className="fas fa-star" aria-hidden="true"></i>
          <span>Premium Web Development Agency · Varanasi, UP</span>
          <i className="fas fa-star" aria-hidden="true"></i>
        </div>

        <h1 className="hero-title animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Premium Website Development
          <span className="title-gradient">For Modern Businesses</span>
        </h1>

        <p className="hero-subtitle animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Fast, Responsive &amp; Conversion-Focused Websites Designed To <strong>Grow Your Business</strong>.
          <br />
          Your Business Deserves More Than A Facebook Page.
        </p>

        <div className="hero-btns animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <a href="#contact" className="btn-gold btn-lg">
            <i className="fas fa-comments" aria-hidden="true"></i> Get Free Consultation
          </a>
          <a href="#pricing" className="btn-outline btn-lg">
            <i className="fas fa-tags" aria-hidden="true"></i> View Pricing
          </a>
        </div>

        <div className="hero-stats animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <StatItem count={50} plus="+" label="Projects Done" />
          <div className="stat-divider" aria-hidden="true"></div>
          <StatItem count={40} plus="+" label="Happy Clients" />
          <div className="stat-divider" aria-hidden="true"></div>
          <StatItem count={3} plus="+" label="Years Exp." />
          <div className="stat-divider" aria-hidden="true"></div>
          <StatItem count={100} plus="%" label="Satisfaction" />
        </div>
      </div>

      <div className="scroll-indicator" aria-label="Scroll down">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
}

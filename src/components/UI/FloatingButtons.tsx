import { useEffect, useState } from "react";

export default function FloatingButtons() {
  const [backToTopVisible, setBackToTopVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const toggleVisibility = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 400) {
            setBackToTopVisible(true);
          } else {
            setBackToTopVisible(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <a
        href="https://wa.me/918573074117?text=Hi%20Arvind!%20I%20want%20a%20website%20quote."
        target="_blank"
        rel="noopener noreferrer"
        className="float-btn float-whatsapp"
        id="floatWhatsapp"
        aria-label="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp" aria-hidden="true" />
        <span className="float-tooltip">Chat on WhatsApp</span>
      </a>

      <a
        href="tel:+918573074117"
        className="float-btn float-call"
        id="floatCall"
        aria-label="Call Now"
      >
        <i className="fas fa-phone-alt" aria-hidden="true" />
        <span className="float-tooltip">Call Now</span>
      </a>

      <button
        id="backToTop"
        className={`back-to-top ${backToTopVisible ? "visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <i className="fas fa-chevron-up" aria-hidden="true" />
      </button>
    </>
  );
}

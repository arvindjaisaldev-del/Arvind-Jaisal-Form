import { useState, useEffect } from "react";
import ScrollProgress from "./components/UI/ScrollProgress";
import FloatingButtons from "./components/UI/FloatingButtons";
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";
import Hero from "./components/Sections/Hero";
import TrustStrip from "./components/Sections/TrustStrip";
import Services from "./components/Sections/Services";
import Process from "./components/Sections/Process";
import Pricing from "./components/Sections/Pricing";
import Portfolio from "./components/Sections/Portfolio";
import WhyChooseMe from "./components/Sections/WhyChooseMe";
import Testimonials from "./components/Sections/Testimonials";
import ContactForm from "./components/Sections/ContactForm";
import FAQ from "./components/Sections/FAQ";
import ContactInfo from "./components/Sections/ContactInfo";

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<string>("");

  useEffect(() => {
    // Setup scroll animations observer
    const animEls = document.querySelectorAll(
      ".animate-fade-up, .animate-fade-left, .animate-fade-right"
    );

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              const delay = parseFloat(el.style.animationDelay || "0") * 1000;
              setTimeout(() => el.classList.add("visible"), delay);
              obs.unobserve(el);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
      );

      animEls.forEach((el) => obs.observe(el));

      // Console branding
      console.log(
        "%c🚀 Arvind Jaisal Web Solutions\n%carvindjaisal.dev@gmail.com | +91 8573074117",
        "color:#d4a843;font-size:16px;font-weight:bold;",
        "color:#94a3b8;font-size:12px;"
      );

      return () => obs.disconnect();
    } else {
      animEls.forEach((el) => el.classList.add("visible"));
    }
  }, []);

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <TrustStrip />
      <Services />
      <Process />
      <Pricing onSelectPackage={setSelectedPackage} />
      <Portfolio />
      <WhyChooseMe />
      <Testimonials />
      <ContactForm
        selectedPackage={selectedPackage}
        setSelectedPackage={setSelectedPackage}
      />
      <FAQ />
      <ContactInfo />
      <Footer />
      <FloatingButtons />
    </>
  );
}

export default function TrustStrip() {
  const trustItems = [
    { icon: "fa-bolt", text: "Fast Delivery" },
    { icon: "fa-mobile-alt", text: "Mobile Friendly" },
    { icon: "fa-search", text: "SEO Optimized" },
    { icon: "fa-shield-alt", text: "Secure Website" },
    { icon: "fa-palette", text: "Modern UI" },
    { icon: "fa-tachometer-alt", text: "High Performance" },
  ];

  return (
    <section className="trust-strip" aria-label="Key features">
      <div className="container">
        <div className="trust-grid" role="list">
          {trustItems.map((item, index) => (
            <div className="trust-item" role="listitem" key={index}>
              <i className={`fas ${item.icon}`} aria-hidden="true" />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

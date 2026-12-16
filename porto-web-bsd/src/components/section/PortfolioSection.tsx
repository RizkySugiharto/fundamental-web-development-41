export default function PortfolioSection() {
  const images = [
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  ];

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        <div className="portfolio-header">
          <h2 className="portfolio-heading">
            We build, optimize &amp; scale reliable systems
          </h2>
          <p className="portfolio-desc">
            A curated look at architecture patterns, API integrations, and
            engineering deliverables designed for clarity, speed, and long-term
            maintainability.
          </p>
        </div>

        <div className="portfolio-grid">
          {images.map((src, index) => (
            <div key={src} className="portfolio-item">
              <img
                src={src}
                alt={`Backend engineering showcase ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="portfolio-cta">
          <a href="#contact" className="btn btn-dark">
            READ MORE
          </a>
        </div>
      </div>
    </section>
  );
}

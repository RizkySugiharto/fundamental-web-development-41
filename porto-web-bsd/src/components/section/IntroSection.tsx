export default function IntroSection() {
  return (
    <section id="intro" className="intro-section">
      <div className="intro-grid">
        <div className="intro-content">
          <h2 className="intro-title">HELLO</h2>
          <h3 className="intro-subtitle">
            I am equally comfortable designing APIs and managing production
            infrastructure
          </h3>
          <p className="intro-desc">
            From RESTful and GraphQL services to event-driven workers and
            relational databases, I focus on writing clean, testable, and
            resilient backend code.
          </p>
          <a href="#capabilities" className="btn btn-dark">
            READ MORE
          </a>
        </div>

        <div className="intro-media">
          <img
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80"
            alt="Backend code editor"
          />
        </div>
      </div>
    </section>
  );
}

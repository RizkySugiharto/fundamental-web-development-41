export default function HighlightsSection() {
  const items = [
    {
      icon: "</>",
      title: "Clean API Contracts",
      description:
        "Consistent endpoints, strict validation, and predictable error handling for frontend and mobile clients.",
    },
    {
      icon: "API",
      title: "Scalable Services",
      description:
        "Asynchronous workers, connection pooling, and caching layers built to handle growing traffic smoothly.",
    },
    {
      icon: "DB",
      title: "Maintainable Systems",
      description:
        "Well-documented code, automated test suites, and clear separation of concerns across every module.",
    },
  ];

  return (
    <section id="highlights" className="highlights-section">
      <div className="highlights-grid">
        <div className="highlights-media">
          <img
            src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
            alt="Server rack and network infrastructure"
          />
        </div>

        <div className="highlights-list">
          {items.map((item) => (
            <div key={item.title} className="highlight-item">
              <div className="highlight-icon" aria-hidden="true">
                {item.icon}
              </div>
              <div>
                <h3 className="highlight-title">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

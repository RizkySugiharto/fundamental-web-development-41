export default function ServicesSection() {
  const cards = [
    {
      number: "01",
      title: "API Design",
      description:
        "Designing fast, well-structured REST and GraphQL APIs with clear documentation and validation.",
    },
    {
      number: "02",
      title: "Development",
      description:
        "Building robust server-side applications with Node.js, TypeScript, Python, and modern frameworks.",
    },
    {
      number: "03",
      title: "Data Modeling",
      description:
        "Structuring relational and NoSQL databases for data integrity, speed, and future growth.",
    },
    {
      number: "04",
      title: "Optimization",
      description:
        "Profiling bottlenecks, tuning SQL queries, and improving response times under load.",
    },
  ];

  return (
    <section
      id="services"
      className="services-section"
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80")',
      }}
    >
      <div className="container services-inner">
        <div className="services-grid">
          {cards.map((card) => (
            <article key={card.number} className="service-card">
              <div>
                <div className="service-number">{card.number}</div>
                <h3 className="service-title">{card.title}</h3>
                <p className="service-desc">{card.description}</p>
              </div>
              <a href="#contact" className="btn btn-outline-dark">
                LEARN MORE
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

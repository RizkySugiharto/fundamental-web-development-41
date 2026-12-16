export default function CapabilitiesSection() {
  const columns = [
    {
      title: "BACKEND ARCHITECTURE",
      items: [
        "REST & GraphQL API design",
        "Service & domain modeling",
        "Authentication & RBAC",
        "Clean modular codebases",
      ],
    },
    {
      title: "DATA & STORAGE",
      items: [
        "PostgreSQL & schema design",
        "Query tuning & indexing",
        "Redis caching strategies",
        "Background jobs & queues",
      ],
    },
    {
      title: "DEVOPS & RELIABILITY",
      items: [
        "Docker & containerization",
        "CI/CD automation pipelines",
        "Structured logging & metrics",
        "Automated testing & QA",
      ],
    },
  ];

  return (
    <section id="capabilities" className="capabilities-section">
      <div className="container">
        <h2 className="section-heading">CAPABILITIES</h2>
        <p className="capabilities-lead">
          Every backend system starts with clear domain boundaries, solid data
          integrity, and observable services that teams can iterate on with
          confidence.
        </p>

        <div className="capabilities-grid">
          {columns.map((col) => (
            <div key={col.title} className="capability-card">
              <h3 className="capability-title">{col.title}</h3>
              <ul className="capability-list">
                {col.items.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

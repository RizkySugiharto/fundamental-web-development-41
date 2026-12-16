export default function ShowcaseSection() {
  const cards = [
    {
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
      alt: "EpubParse API project preview",
      description:
        "EpubParse-API — Unpacking and parsing .epub archives into structured JSON metadata and chapters.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80",
      alt: "Backend microservices preview",
      description:
        "Modular backend services with role-based access control, JWT auth, and automated integration tests.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80",
      alt: "Data pipeline preview",
      description:
        "High-throughput worker queues and scheduled jobs for reliable background data processing.",
    },
  ];

  return (
    <section id="showcase" className="showcase-section">
      <div className="container">
        <img
          src="https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=1400&q=80"
          alt="Data center servers"
          className="showcase-hero"
        />

        <div className="showcase-cards">
          {cards.map((card, index) => (
            <article key={index} className="showcase-card">
              <div>
                <img src={card.image} alt={card.alt} />
                <p>{card.description}</p>
              </div>
              <a href="#portfolio" className="btn btn-outline-dark">
                MORE
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

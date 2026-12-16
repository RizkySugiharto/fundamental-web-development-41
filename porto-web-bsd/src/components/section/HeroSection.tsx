import heroImage from "../../assets/hero.png";

export default function HeroSection() {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-media">
          <img
            src={heroImage}
            alt="Rizky Sugiharto portrait"
            className="hero-image"
          />
        </div>

        <div className="hero-content">
          <span className="hero-badge">HELLO!</span>
          <h1 className="hero-title">
            I&apos;m Rizky Sugiharto, a backend Engineer
          </h1>
          <p className="hero-credit">
            PORTFOLIO — <a href="#portfolio">VIEW WORK</a>
          </p>
          <a href="#profile" className="btn btn-dark">
            READ MORE
          </a>
        </div>
      </div>
    </section>
  );
}

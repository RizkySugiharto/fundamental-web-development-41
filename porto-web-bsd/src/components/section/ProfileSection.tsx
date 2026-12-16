import profileImage from "../../assets/profile.png";

export default function ProfileSection() {
  return (
    <section id="profile" className="profile-section">
      <div className="container">
        <div className="profile-header">
          <h2 className="section-heading">PROFILE</h2>
          <p className="section-subtitle">
            I&apos;m a backend engineer and software engineer enthusiast
          </p>
        </div>

        <div className="profile-grid">
          <div>
            <h3 className="profile-col-title">About me</h3>
            <p className="profile-about-text">
              I am a backend engineer focused on building reliable APIs, clean
              data models, and scalable server-side architectures. I enjoy
              solving complex system problems, optimizing database queries, and
              crafting maintainable services that power modern web applications.
            </p>
            <a href="#contact" className="btn-outline-dark btn">
              CONTACT ME
            </a>
          </div>

          <div className="profile-avatar-wrap">
            <img
              src={profileImage}
              alt="Rizky Sugiharto"
              className="profile-avatar"
            />
          </div>

          <div>
            <h3 className="profile-col-title">Details</h3>
            <div className="profile-detail-list">
              <div>
                <span className="profile-detail-label">Name:</span>
                <span className="profile-detail-value">Rizky Sugiharto</span>
              </div>
              <div>
                <span className="profile-detail-label">Role:</span>
                <span className="profile-detail-value">Backend Engineer</span>
              </div>
              <div>
                <span className="profile-detail-label">Location:</span>
                <span className="profile-detail-value">Indonesia</span>
              </div>
            </div>
            <div className="social-row">
              <a
                href="https://github.com/RizkySugiharto"
                target="_blank"
                rel="noreferrer noopener"
                className="social-pill"
              >
                GitHub
              </a>
              <a href="#contact" className="social-pill">
                LinkedIn
              </a>
              <a href="#contact" className="social-pill">
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

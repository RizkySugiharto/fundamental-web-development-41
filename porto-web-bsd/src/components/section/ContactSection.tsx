import { useState, type FormEvent } from "react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div>
          <h2 className="contact-heading">GET IN TOUCH</h2>
          <p className="contact-lead">
            Available for backend engineering roles, API architecture, and
            software development collaborations.
          </p>
          <p>
            Have a project in mind or want to discuss system architecture? Send a
            message using the form and I will get back to you promptly.
          </p>
        </div>

        <div>
          <div className="contact-info-block">
            <h3 className="contact-info-title">CALL ME</h3>
            <p>+62 858-1728-6654</p>
            <p>rizkysugiharto5150@gmail.com</p>
          </div>

          <div className="contact-info-block">
            <h3 className="contact-info-title">LOCATION</h3>
            <p>Jakarta / Bandung,</p>
            <p>Indonesia</p>
          </div>

          <div>
            <h3 className="contact-info-title">OUR TOP SERVICES</h3>
            {["Backend APIs", "Database Design", "System Architecture"].map(
              (service) => (
                <div key={service} className="contact-service-item">
                  <span aria-hidden="true">✔</span>
                  <span>{service}</span>
                </div>
              )
            )}
          </div>
        </div>

        <div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Enter your Name"
              className="contact-input"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSubmitted(false);
              }}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Enter a valid email address"
              className="contact-input"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubmitted(false);
              }}
              required
            />
            <textarea
              name="message"
              placeholder="Enter your message"
              className="contact-textarea"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setSubmitted(false);
              }}
            />
            <button type="submit" className="btn btn-dark">
              SUBMIT
            </button>

            {submitted && (
              <p className="contact-status" role="status">
                Thank you! Your message has been recorded.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

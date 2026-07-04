import styles from "./contact.module.css";

export const metadata = {
  title: "Contact Us | Avillion NexGen",
  description:
    "Get in touch with Avillion NexGen. Reach out for web development, app development, and digital solution inquiries.",
};

export default function ContactPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1 className="animate-fade-in-up">
            Visit Our <span className="gradient-text">Workshop</span>
          </h1>
          <p className="animate-fade-in-up delay-1">
            Book your slot for a premium detailing session or suncontrol film installation.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className={styles["contact-section"]}>
        <div className="container">
          <div className={styles["contact-grid"]}>
            {/* Contact Info */}
            <div
              className={`${styles["contact-info"]} animate-fade-in-up delay-1`}
            >
              <h2>
                Get In <span className="gradient-text">Touch</span>
              </h2>
              <p>
                Choose the fastest way to connect with Avillion. Tap the details below or fill out the form.
              </p>

              {/* Contact Details Grid */}
              <div className={styles['contact-info__grid']}>
                <div
                  className={`glass-card ${styles["contact-detail"]}`}
                >
                  <div className={styles["contact-detail__icon"]}>📱</div>
                  <div>
                    <h4>WhatsApp</h4>
                    <a href="https://wa.me/919004252175" target="_blank" rel="noopener noreferrer">
                      9004252175
                    </a>
                  </div>
                </div>

                <div
                  className={`glass-card ${styles["contact-detail"]}`}
                >
                  <div className={styles["contact-detail__icon"]}>📸</div>
                  <div>
                    <h4>Instagram</h4>
                    <a href="https://instagram.com/avillion.detailing" target="_blank" rel="noopener noreferrer">
                      @avillion.detailing
                    </a>
                  </div>
                </div>

                <div
                  className={`glass-card ${styles["contact-detail"]}`}
                >
                  <div className={styles["contact-detail__icon"]}>📧</div>
                  <div>
                    <h4>Email</h4>
                    <a href="mailto:contact@avilliondetailing.com">
                      contact@...
                    </a>
                  </div>
                </div>

                <div
                  className={`glass-card ${styles["contact-detail"]}`}
                >
                  <div className={styles["contact-detail__icon"]}>📞</div>
                  <div>
                    <h4>Phone</h4>
                    <a href="tel:9004252175">9004252175</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div
              className={`glass-card ${styles["contact-form-card"]} animate-fade-in-up delay-2`}
            >
              <form className={styles["contact-form"]}>
                <div className={styles["form-row"]}>
                  <div className={styles["form-group"]}>
                    <label htmlFor="contact-name">Name</label>
                    <input
                      type="text"
                      id="contact-name"
                      placeholder="Your name"
                    />
                  </div>
                  <div className={styles["form-group"]}>
                    <label htmlFor="contact-email">Email</label>
                    <input
                      type="email"
                      id="contact-email"
                      placeholder="Your email"
                    />
                  </div>
                </div>

                <div className={styles["form-group"]}>
                  <label htmlFor="contact-vehicle">Vehicle Model</label>
                  <input
                    type="text"
                    id="contact-vehicle"
                    placeholder="e.g. BMW M4"
                  />
                </div>

                <div className={styles["form-group"]}>
                  <label htmlFor="contact-service">Service Required</label>
                  <select id="contact-service" style={{background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)', padding: '0.8rem', borderRadius: 'var(--radius-md)', color: 'white'}}>
                    <option>Suncontrol Films</option>
                    <option>Ceramic Coating</option>
                    <option>PPF Installation</option>
                    <option>Interior Detailing</option>
                  </select>
                </div>

                <div className={styles["form-submit"]}>
                  <button type="submit" className="btn btn-primary">
                    Book Consultation →
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className={styles["map-section"]}>
        <div className="container">
          <div
            className={`${styles["map-placeholder"]} animate-fade-in-up delay-3`}
          >
            <h4>Location</h4>
            <p>K 218 ansha industries sakhivihar road sakhinaka, Mumbai</p>
            <button className="btn btn-outline" style={{marginTop: '1rem'}}>Open In Maps</button>
          </div>
        </div>
      </section>
    </>
  );
}

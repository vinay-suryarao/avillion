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
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="animate-fade-in-up delay-1">
            {/* Team will update this description */}
            Have a project in mind? We&apos;d love to hear from you. Reach out
            and let&apos;s build something amazing together.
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
                Let&apos;s <span className="gradient-text">Connect</span>
              </h2>
              <p>
                {/* Team will update this content */}
                We&apos;re here to help you bring your ideas to life. Drop us a
                message and our team will get back to you shortly.
              </p>

              {/* Contact Details */}
              <div
                className={`glass-card ${styles["contact-detail"]}`}
              >
                <div className={styles["contact-detail__icon"]}>📧</div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:info@avillionnexgen.com">
                    info@avillionnexgen.com
                  </a>
                </div>
              </div>

              <div
                className={`glass-card ${styles["contact-detail"]}`}
              >
                <div className={styles["contact-detail__icon"]}>📞</div>
                <div>
                  <h4>Phone</h4>
                  {/* Team will update phone number */}
                  <a href="tel:+910000000000">+91 00000 00000</a>
                </div>
              </div>

              <div
                className={`glass-card ${styles["contact-detail"]}`}
              >
                <div className={styles["contact-detail__icon"]}>📍</div>
                <div>
                  <h4>Office</h4>
                  {/* Team will update address */}
                  <p>Location, City, India</p>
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
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    type="text"
                    id="contact-subject"
                    placeholder="What is this about?"
                  />
                </div>

                <div className={styles["form-group"]}>
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <div className={styles["form-submit"]}>
                  <button type="submit" className="btn btn-primary">
                    Send Message →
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
            {/* Team will embed Google Maps iframe or similar here */}
            📍 Map will be embedded here
          </div>
        </div>
      </section>
    </>
  );
}

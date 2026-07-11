import styles from "./contact.module.css";

export const metadata = {
  title: "Contact | Avillion Nexgen",
  description:
    "Get in touch with Avillion Nexgen Pvt. Ltd.. Reach us via WhatsApp, email, or visit one of our three workshops.",
};

const workshops = [
  {
    name: "Workshop 1 — Saki Naka, Mumbai",
    address:
      "K 218, Ansha Industries, Saki Vihar Road, Saki Naka, Mumbai, Maharashtra 400072",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.123!2d72.888!3d19.108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA2JzI4LjgiTiA3MsKwNTMnMTcuMyJF!5e0!3m2!1sen!2sin!4v1",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=K+218+Ansha+Industries+Saki+Vihar+Road+Saki+Naka+Mumbai",
  },
  {
    name: "Workshop 2 — Andheri, Mumbai",
    address:
      "Plot 45, Veera Desai Industrial Estate, Andheri West, Mumbai, Maharashtra 400053",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.654!2d72.836!3d19.131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA3JzUxLjYiTiA3MsKwNTAnMDkuNiJF!5e0!3m2!1sen!2sin!4v1",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Veera+Desai+Industrial+Estate+Andheri+West+Mumbai",
  },
  {
    name: "Workshop 3 — Thane",
    address:
      "Unit 12, Wagle Industrial Estate, Thane West, Mumbai, Maharashtra 400604",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.456!2d72.965!3d19.194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsAxMJzM4LjQiTiA3MsKwNTcnNTQuMCJF!5e0!3m2!1sen!2sin!4v1",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Wagle+Industrial+Estate+Thane+West+Mumbai",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="label-text animate-fade-in-up">Get In Touch</span>
          <h1 className="animate-fade-in-up delay-1">Contact Us</h1>
          <p className="animate-fade-in-up delay-2">
            Reach out directly via WhatsApp or email, or visit one of our workshops.
          </p>
        </div>
      </section>

      {/* Contact Info Block */}
      <section className={styles.contactInfo}>
        <div className="container">
          <div className={styles.contactInfo__cards}>
            {/* WhatsApp */}
            <a
              href="https://wa.me/919004252175"
              target="_blank"
              rel="noopener noreferrer"
              className={`card card--accent ${styles.contactInfo__card} animate-fade-in-up delay-1`}
            >
              <div className={styles["contactInfo__card-icon"]}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.019-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
                    fill="#F5720A"
                  />
                  <path
                    d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.96 9.96 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"
                    stroke="#F5720A"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </div>
              <h3>Chat on WhatsApp</h3>
              <p>Tap to start a conversation. We typically reply within minutes.</p>
              <span className={styles["contactInfo__card-action"]}>
                Open WhatsApp →
              </span>
            </a>

            {/* Email */}
            <a
              href="mailto:info@aviliannexgen.com"
              className={`card card--accent ${styles.contactInfo__card} animate-fade-in-up delay-2`}
            >
              <div className={styles["contactInfo__card-icon"]}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#F5720A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="3" />
                  <polyline points="22,7 12,13 2,7" />
                </svg>
              </div>
              <h3>Email Us</h3>
              <p>info@aviliannexgen.com — for inquiries, partnerships, or general questions.</p>
              <span className={styles["contactInfo__card-action"]}>
                Send Email →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className={`${styles.social} section--grey`}>
        <div className="container">
          <div className={`${styles.social__content} animate-fade-in-up`}>
            <span className="label-text">Stay Connected</span>
            <h2>Follow Us</h2>
            <div className={styles.social__icons}>
              <a
                href="https://instagram.com/avillion.detailing"
                target="_blank"
                rel="noopener noreferrer"
                className={styles["social__icon-link"]}
                aria-label="Instagram"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="5"/>
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
                </svg>
                <span>Instagram</span>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className={styles["social__icon-link"]}
                aria-label="Facebook"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
                <span>Facebook</span>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className={styles["social__icon-link"]}
                aria-label="YouTube"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                </svg>
                <span>YouTube</span>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className={styles["social__icon-link"]}
                aria-label="LinkedIn"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Workshops Section */}
      <section className={styles.workshops}>
        <div className="container">
          <div className={`${styles.workshops__header} animate-fade-in-up`}>
            <span className="label-text">Our Locations</span>
            <h2>Visit Our Workshops</h2>
            <hr className="accent-line" />
          </div>

          <div className={styles.workshops__list}>
            {workshops.map((workshop, index) => (
              <div
                key={workshop.name}
                className={`${styles.workshops__block} animate-fade-in-up delay-${index + 1}`}
              >
                <div className={styles["workshops__block-info"]}>
                  <h3>{workshop.name}</h3>
                  <p className={styles["workshops__block-address"]}>
                    {workshop.address}
                  </p>
                  <a
                    href={workshop.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    Get Directions
                  </a>
                </div>
                <div className={styles["workshops__block-map"]}>
                  <iframe
                    src={workshop.mapEmbed}
                    width="100%"
                    height="280"
                    style={{ border: 0, borderRadius: "var(--radius-card)" }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Map: ${workshop.name}`}
                  ></iframe>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

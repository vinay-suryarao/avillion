import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footer__inner}>
          {/* Brand */}
          <div className={styles.footer__brand}>
            <Link href="/" className={styles.footer__logo}>
              <img
                src="/favicon.svg"
                alt="Avilian Nexgen"
                width={32}
                height={32}
                className={styles["footer__logo-icon"]}
              />
              <span className={styles["footer__logo-text"]}>
                Avilian <span className={styles["footer__logo-accent"]}>Nexgen</span>
              </span>
            </Link>
            <p className={styles.footer__description}>
              Building trusted brands in automotive care and protection. Avilian Nexgen Pvt Ltd is the parent company behind DuraPoint, DuraShield, and DuraCool.
            </p>
            <p className={styles.footer__tagline}>
              Part of the DuraPoint Group
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.footer__column}>
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Our Brands */}
          <div className={styles.footer__column}>
            <h4>Our Brands</h4>
            <ul>
              <li>
                <a
                  href="https://durashield-tau.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  DuraShield (PPF)
                </a>
              </li>
              <li>
                <a
                  href="https://duracool.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  DuraCool (Sun Protection)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className={styles.footer__column}>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="mailto:info@aviliannexgen.com">
                  info@aviliannexgen.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919004252175"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.footer__bottom}>
          <div className={styles.footer__copyrightInfo}>
            <p className={styles.footer__copyright}>
              &copy; {currentYear} Avilian Nexgen Pvt Ltd. All rights reserved.
            </p>
            <p className={styles.footer__attribution} style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '0.25rem' }}>
              3D car model by Ignition Labs, licensed under CC-BY 3.0, via Poly Pizza.
            </p>
          </div>

          {/* Social Icons */}
          <div className={styles.footer__socials}>
            <a
              href="https://instagram.com/avillion.detailing"
              target="_blank"
              rel="noopener noreferrer"
              className={styles["footer__social-link"]}
              aria-label="Instagram"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="5"/>
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className={styles["footer__social-link"]}
              aria-label="Facebook"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className={styles["footer__social-link"]}
              aria-label="YouTube"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
              </svg>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className={styles["footer__social-link"]}
              aria-label="LinkedIn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

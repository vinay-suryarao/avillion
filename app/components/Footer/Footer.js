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
            <div className={styles.footer__logo}>
              <span className={styles["footer__logo-icon"]}>A</span>
              <span>
                Avillion<span className="gradient-text"> NexGen</span>
              </span>
            </div>
            <p className={styles.footer__tagline}>
              {/* Team will add the tagline here */}
              Building the next generation of innovative digital solutions.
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

          {/* Services */}
          <div className={styles.footer__column}>
            <h4>Services</h4>
            <ul>
              <li>
                <a href="#">Web Development</a>
              </li>
              <li>
                <a href="#">App Development</a>
              </li>
              <li>
                <a href="#">UI/UX Design</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className={styles.footer__column}>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="mailto:info@avillionnexgen.com">
                  info@avillionnexgen.com
                </a>
              </li>
              <li>
                <a href="tel:+910000000000">+91 00000 00000</a>
              </li>
              <li>
                <a href="#">Location, India</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.footer__bottom}>
          <p className={styles.footer__copyright}>
            &copy; {currentYear} Avillion NexGen. All rights reserved.
          </p>
          <div className={styles.footer__socials}>
            <a
              href="#"
              className={styles["footer__social-link"]}
              aria-label="LinkedIn"
            >
              in
            </a>
            <a
              href="#"
              className={styles["footer__social-link"]}
              aria-label="Twitter"
            >
              𝕏
            </a>
            <a
              href="#"
              className={styles["footer__social-link"]}
              aria-label="Instagram"
            >
              IG
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

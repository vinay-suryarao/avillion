"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import styles from "./Header.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles["header--scrolled"] : ""}`}
    >
      <div className={`container ${styles.header__inner}`}>
        {/* Logo */}
        <Link href="/" className={styles.header__logo} aria-label="Avillion Nexgen — Home">
          <img
            src="/favicon.svg"
            alt="Avillion Nexgen"
            className={styles["header__logo-icon"]}
            width={36}
            height={36}
          />
          <span className={styles["header__logo-text"]}>
            Avillion <span className={styles["header__logo-accent"]}>Nexgen Pvt. Ltd.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.header__nav} aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.header__link} ${
                pathname === link.href ? styles["header__link--active"] : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className={`${styles["header__menu-toggle"]} ${
            menuOpen ? styles["header__menu-toggle--open"] : ""
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className={styles["header__mobile-menu"]}>
          <nav aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles["header__mobile-link"]} ${
                  pathname === link.href
                    ? styles["header__mobile-link--active"]
                    : ""
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

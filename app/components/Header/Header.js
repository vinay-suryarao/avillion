"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./Header.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.header__inner}`}>
        {/* Logo */}
        <Link href="/" className={styles.header__logo}>
          <span className={styles["header__logo-icon"]}>A</span>
          <span>
            Avillion <span className="gradient-text">Automotive</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav
          className={`${styles.header__nav} ${
            menuOpen ? styles["header__nav--open"] : ""
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.header__link} ${
                pathname === link.href ? styles["header__link--active"] : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className={styles.header__actions}>
          <Link href="/contact" className="btn btn-primary" style={{padding: 'var(--space-xs) var(--space-lg)', fontSize: '0.85rem'}}>
            Book Now
          </Link>
          
          {/* Mobile Menu Toggle */}
          <button
            className={styles["header__menu-toggle"]}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

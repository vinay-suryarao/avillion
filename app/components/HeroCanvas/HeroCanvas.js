"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./HeroCanvas.module.css";

export default function HeroCanvas() {
  const orbitalRef = useRef(null);

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches && orbitalRef.current) {
      orbitalRef.current.style.animationPlayState = "paused";
    }
  }, []);

  return (
    <div className={styles.orbitalWrapper} ref={orbitalRef}>
      {/* Concentric orbit rings */}
      <div className={styles.orbitRing1}></div>
      <div className={styles.orbitRing2}></div>
      <div className={styles.orbitRing3}></div>

      {/* Center logo - Avillion Nexgen */}
      <div className={styles.centerLogo}>
        <Image
          src="/favicon.svg"
          alt="Avillion Nexgen"
          width={64}
          height={64}
          className={styles.centerLogoImg}
        />
        <span className={styles.centerLabel}>Avillion Nexgen<br />Pvt. Ltd.</span>
      </div>

      {/* Orbiting brand pills */}
      <div className={`${styles.orbitPath} ${styles.orbitPath1}`}>
        <a href="https://durashield-tau.vercel.app/" target="_blank" rel="noopener noreferrer" className={styles.brandPill} style={{ textDecoration: 'none', color: 'inherit' }}>
          <Image
            src="/durashield.png"
            alt="DuraShield"
            width={28}
            height={28}
            className={styles.brandIcon}
          />
          <span>DuraShield</span>
        </a>
      </div>

      <div className={`${styles.orbitPath} ${styles.orbitPath2}`}>
        <a href="https://www.duracool.in/" target="_blank" rel="noopener noreferrer" className={styles.brandPill} style={{ textDecoration: 'none', color: 'inherit' }}>
          <Image
            src="/duracool.png"
            alt="DuraCool"
            width={28}
            height={28}
            className={styles.brandIcon}
          />
          <span>DuraCool</span>
        </a>
      </div>

      <div className={`${styles.orbitPath} ${styles.orbitPath3}`}>
        <div className={styles.brandPill}>
          <Image
            src="/durapoint.png"
            alt="DuraPoint"
            width={28}
            height={28}
            className={styles.brandIcon}
          />
          <span>DuraPoint</span>
        </div>
      </div>
    </div>
  );
}

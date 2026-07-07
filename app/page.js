import Link from "next/link";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className={styles.hero}>
        {/* Decorative background elements */}
        <div className={styles.hero__bg} aria-hidden="true">
          <div className={styles["hero__bg-grid"]}></div>
          <div className={styles["hero__bg-glow"]}></div>
          <div className={styles["hero__bg-glow2"]}></div>
          <div className={styles["hero__bg-lines"]}>
            <div className={styles["hero__bg-line"]}></div>
            <div className={styles["hero__bg-line"]}></div>
            <div className={styles["hero__bg-line"]}></div>
          </div>
        </div>

        <div className={`container ${styles.hero__content}`}>
          <div className={styles.hero__text}>
            <div className={`${styles.hero__badge} animate-fade-in-up`}>
              <span className={styles["hero__badge-dot"]}></span>
              Precision. Protection. Performance.
            </div>

            <h1 className="animate-fade-in-up delay-1">
              Avilian Nexgen{" "}
              <span className={styles.hero__highlight}>Pvt Ltd</span>
            </h1>

            <p className={`${styles.hero__subtitle} animate-fade-in-up delay-2`}>
              Building trusted brands in automotive care and protection.
              The corporate home of DuraPoint, DuraShield, and DuraCool.
            </p>

            <div className={`${styles.hero__actions} animate-fade-in-up delay-3`}>
              <a href="#durapoint" className="btn btn-primary">
                Discover DuraPoint ↓
              </a>
              <Link href="/about" className="btn btn-secondary">
                About Us
              </Link>
            </div>
          </div>

          {/* Animated 3D-like visual */}
          <div className={`${styles.hero__visual} animate-fade-in delay-2`} aria-hidden="true">
            <div className={styles["hero__visual-container"]}>
              {/* Shield/protection themed animated graphic */}
              <div className={styles["hero__shield"]}>
                <div className={styles["hero__shield-ring"]}></div>
                <div className={styles["hero__shield-ring"]}></div>
                <div className={styles["hero__shield-ring"]}></div>
                <div className={styles["hero__shield-core"]}>
                  <img
                    src="/favicon.svg"
                    alt=""
                    width={72}
                    height={72}
                    className={styles["hero__shield-logo"]}
                  />
                </div>
              </div>
              {/* Floating brand cards */}
              <div className={`${styles["hero__float-card"]} ${styles["hero__float-card--1"]}`}>
                <span className={styles["hero__float-card-icon"]}>🛡️</span>
                <span>DuraShield</span>
              </div>
              <div className={`${styles["hero__float-card"]} ${styles["hero__float-card--2"]}`}>
                <span className={styles["hero__float-card-icon"]}>❄️</span>
                <span>DuraCool</span>
              </div>
              <div className={`${styles["hero__float-card"]} ${styles["hero__float-card--3"]}`}>
                <span className={styles["hero__float-card-icon"]}>🔧</span>
                <span>DuraPoint</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={styles.hero__scroll} aria-hidden="true">
          <div className={styles["hero__scroll-line"]}></div>
        </div>
      </section>

      {/* ===== DURAPOINT SECTION ===== */}
      <section id="durapoint" className={styles.durapoint}>
        <div className="container">
          <div className={`${styles.durapoint__header} animate-fade-in-up`}>
            <span className="label-text">Our Automotive Division</span>
            <h2>
              DuraPoint — Automotive Detailing & Protection
            </h2>
            <hr className="accent-line" />
            <p className={styles.durapoint__intro}>
              DuraPoint is Avilian Nexgen&apos;s dedicated automotive division, delivering world-class 
              vehicle protection through two specialist brands. Each brand focuses on what it does best, 
              so your car gets uncompromising quality from true specialists.
            </p>
          </div>

          <div className={styles.durapoint__cards}>
            {/* DuraShield Card */}
            <div className={`card card--accent ${styles.durapoint__card} animate-fade-in-up delay-1`}>
              <div className={styles["durapoint__card-icon"]}>
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect width="48" height="48" rx="12" fill="rgba(245, 114, 10, 0.08)" />
                  <path d="M24 8L34 14V24C34 30.627 29.627 36.373 24 38C18.373 36.373 14 30.627 14 24V14L24 8Z" stroke="#F5720A" strokeWidth="2" strokeLinejoin="round" fill="rgba(245, 114, 10, 0.1)" />
                  <path d="M20 24L23 27L28 21" stroke="#F5720A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>DuraShield</h3>
              <p className={styles["durapoint__card-label"]}>Paint Protection Film (PPF)</p>
              <p>
                Invisible armour for your vehicle&apos;s paintwork. DuraShield applies
                precision-cut, self-healing PPF that guards against stone chips, scratches,
                and environmental damage — keeping your car looking showroom-new for years.
              </p>
              <a
                href="https://durashield-tau.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Explore DuraShield →
              </a>
            </div>

            {/* DuraCool Card */}
            <div className={`card card--accent ${styles.durapoint__card} animate-fade-in-up delay-2`}>
              <div className={styles["durapoint__card-icon"]}>
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect width="48" height="48" rx="12" fill="rgba(245, 114, 10, 0.08)" />
                  <circle cx="24" cy="24" r="10" stroke="#F5720A" strokeWidth="2" fill="rgba(245, 114, 10, 0.1)" />
                  <path d="M24 14V18" stroke="#F5720A" strokeWidth="2" strokeLinecap="round" />
                  <path d="M24 30V34" stroke="#F5720A" strokeWidth="2" strokeLinecap="round" />
                  <path d="M14 24H18" stroke="#F5720A" strokeWidth="2" strokeLinecap="round" />
                  <path d="M30 24H34" stroke="#F5720A" strokeWidth="2" strokeLinecap="round" />
                  <path d="M17 17L19.8 19.8" stroke="#F5720A" strokeWidth="2" strokeLinecap="round" />
                  <path d="M28.2 28.2L31 31" stroke="#F5720A" strokeWidth="2" strokeLinecap="round" />
                  <path d="M17 31L19.8 28.2" stroke="#F5720A" strokeWidth="2" strokeLinecap="round" />
                  <path d="M28.2 19.8L31 17" stroke="#F5720A" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h3>DuraCool</h3>
              <p className={styles["durapoint__card-label"]}>Window Film & Sun Protection</p>
              <p>
                Advanced heat-rejection window films that block harmful UV rays, reduce cabin
                temperature, and eliminate glare — all while maintaining crystal-clear visibility.
                Comfort and protection, engineered together.
              </p>
              <a
                href="https://duracool.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Explore DuraCool →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRUST / CLOSING STRIP ===== */}
      <section className={styles.trust}>
        <div className="container">
          <div className={`${styles.trust__content} animate-fade-in-up`}>
            <h2>One Group. Specialist Brands. Complete Protection.</h2>
            <p>
              Every brand under Avilian Nexgen exists for one reason — to give your vehicle the
              best protection available. No compromises, no shortcuts. Just focused expertise
              backed by a company you can trust.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Get In Touch →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import HeroCanvas from "./components/HeroCanvas/HeroCanvas";
import Typewriter from "./components/Typewriter/Typewriter";

export default function HomePage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className={styles.hero}>
        <div className={`container ${styles.hero__content}`}>
          <div className={styles.hero__text}>
            <div className={`${styles.hero__badge} animate-fade-in-up`}>
              <span className={styles["hero__badge-dot"]}></span>
              Precision. Protection. Performance.
            </div>

            <h1 className="animate-fade-in-up delay-1">
              Avillion Nexgen{" "}
              <span className={styles.hero__highlight}>Pvt. Ltd.</span>
            </h1>

            <p className={`${styles.hero__subtitle} animate-fade-in-up delay-2`}>
              Building trusted brands in automotive care and protection.
              The corporate home of DuraPoint, DuraShield, and DuraCool.
            </p>

            <div className={`${styles.hero__typewriter} animate-fade-in-up delay-2`}>
              <Typewriter
                phrases={[
                  "Pioneering Automotive Protection.",
                  "Setting the Standard in Auto Care.",
                  "Driven by Innovation and Quality."
                ]}
              />
            </div>

            <div className={`${styles.hero__actions} animate-fade-in-up delay-3`}>
              <a href="#durapoint" className="btn btn-primary">
                Discover DuraPoint ↓
              </a>
              <Link href="/about" className="btn btn-secondary">
                About Us
              </Link>
            </div>
          </div>

          {/* Interactive 3D Model Centerpiece */}
          <div className={`${styles.hero__visual} animate-fade-in delay-2`} aria-hidden="true">
            <div className={styles["hero__visual-container"]}>
              <HeroCanvas />
            </div>
          </div>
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
              DuraPoint is Avillion Nexgen&apos;s dedicated automotive division, delivering world-class
              vehicle protection through two specialist brands. Each brand focuses on what it does best,
              so your car gets uncompromising quality from true specialists.
            </p>
          </div>

          <div className={styles.durapoint__cards}>
            {/* DuraShield Card */}
            <div className={`card card--accent ${styles.durapoint__card} animate-fade-in-up delay-1`}>
              <div className={styles["durapoint__card-icon"]}>
                <div style={{
                  backgroundColor: '#000000',
                  borderRadius: '16px',
                  width: '72px',
                  height: '72px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}>
                  <Image
                    src="/durashield.png"
                    alt="DuraShield"
                    width={72}
                    height={72}
                    style={{ objectFit: 'contain', transform: 'scale(1.5)' }}
                  />
                </div>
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
                <div style={{
                  backgroundColor: '#000000',
                  borderRadius: '16px',
                  width: '72px',
                  height: '72px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}>
                  <Image
                    src="/duracool.png"
                    alt="DuraCool"
                    width={72}
                    height={72}
                    style={{ objectFit: 'contain', transform: 'scale(1.3)' }}
                  />
                </div>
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
              Every brand under Avillion Nexgen exists for one reason — to give your vehicle the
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

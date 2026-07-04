import styles from "./about.module.css";

export const metadata = {
  title: "About Us | Avillion NexGen",
  description:
    "Learn about Avillion NexGen, our mission, values, and the team behind next-generation digital solutions.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1 className="animate-fade-in-up">
            The <span className="gradient-text">Avillion</span> Journey
          </h1>
          <p className="animate-fade-in-up delay-1">
            Setting the benchmark for automotive protection and aesthetic excellence since 2019.
          </p>
        </div>
      </section>

      {/* About Intro */}
      <section className={styles["about-intro"]}>
        <div className="container">
          <div className={styles["about-intro__grid"]}>
            <div
              className={`${styles["about-intro__content"]} animate-fade-in-up`}
            >
              <h2>
                Our <span className="gradient-text">Heritage</span>
              </h2>
              <p>
                Avillion was founded with a single-minded focus: to provide vehicle owners with the highest quality protective solutions available in the market. 
              </p>
              <p>
                We specialize in Suncontrol films and paint protection, blending advanced chemical engineering with artisan craftsmanship to ensure your vehicle stays protected and looks its absolute best.
              </p>
            </div>

            <div
              className={`${styles["about-intro__visual"]} animate-fade-in-up delay-2`}
            >
              🏎️
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.values}>
        <div className="container">
          <div className={`${styles.values__header} animate-fade-in-up`}>
            <h2>
              Driven by <span className="gradient-text">Precision</span>
            </h2>
            <p>
              The principles that guide our workshop every single day.
            </p>
          </div>

          <div className={styles.values__grid}>
            <div
              className={`glass-card ${styles["value-card"]} animate-fade-in-up delay-1`}
            >
              <div className={styles["value-card__icon"]}>🔬</div>
              <h3>Technical Mastery</h3>
              <p>
                We use only the latest, laboratory-tested films and coatings to ensure peak performance.
              </p>
            </div>

            <div
              className={`glass-card ${styles["value-card"]} animate-fade-in-up delay-2`}
            >
              <div className={styles["value-card__icon"]}>💎</div>
              <h3>Quality Obsession</h3>
              <p>
                No detail is too small. We treat every car as if it were part of our own collection.
              </p>
            </div>

            <div
              className={`glass-card ${styles["value-card"]} animate-fade-in-up delay-3`}
            >
              <div className={styles["value-card__icon"]}>🛡️</div>
              <h3>Customer Trust</h3>
              <p>
                Building long-term relationships through transparency and unconditional support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats}>
        <div className="container">
          <div className={styles.stats__grid}>
            <div
              className={`glass-card ${styles["stat-item"]} animate-fade-in-up delay-1`}
            >
              <div className={`${styles["stat-item__number"]} gradient-text`}>
                1200+
              </div>
              <div className={styles["stat-item__label"]}>Cars Protected</div>
            </div>

            <div
              className={`glass-card ${styles["stat-item"]} animate-fade-in-up delay-2`}
            >
              <div className={`${styles["stat-item__number"]} gradient-text`}>
                15+
              </div>
              <div className={styles["stat-item__label"]}>Expert Detailers</div>
            </div>

            <div
              className={`glass-card ${styles["stat-item"]} animate-fade-in-up delay-3`}
            >
              <div className={`${styles["stat-item__number"]} gradient-text`}>
                5+
              </div>
              <div className={styles["stat-item__label"]}>Workshops</div>
            </div>

            <div
              className={`glass-card ${styles["stat-item"]} animate-fade-in-up delay-4`}
            >
              <div className={`${styles["stat-item__number"]} gradient-text`}>
                2019
              </div>
              <div className={styles["stat-item__label"]}>Established</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

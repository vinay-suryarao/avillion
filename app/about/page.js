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
            About <span className="gradient-text">Avillion NexGen</span>
          </h1>
          <p className="animate-fade-in-up delay-1">
            {/* Team will update this description */}
            Discover who we are, what drives us, and how we&apos;re shaping the
            future of technology.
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
                Our <span className="gradient-text">Story</span>
              </h2>
              <p>
                {/* Team will update this content */}
                Avillion NexGen was founded with a vision to bridge the gap
                between innovative technology and real-world business needs.
              </p>
              <p>
                {/* Team will update this content */}
                We believe in creating solutions that not only meet today&apos;s
                demands but anticipate tomorrow&apos;s challenges.
              </p>
            </div>

            <div
              className={`${styles["about-intro__visual"]} animate-fade-in-up delay-2`}
            >
              {/* Team will replace this with an actual image */}
              💡
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.values}>
        <div className="container">
          <div className={`${styles.values__header} animate-fade-in-up`}>
            <h2>
              Our <span className="gradient-text">Core Values</span>
            </h2>
            <p>
              {/* Team will update this */}
              The principles that guide everything we do.
            </p>
          </div>

          <div className={styles.values__grid}>
            <div
              className={`glass-card ${styles["value-card"]} animate-fade-in-up delay-1`}
            >
              <div className={styles["value-card__icon"]}>🎯</div>
              <h3>Innovation</h3>
              <p>
                {/* Team will update this content */}
                Constantly pushing boundaries to deliver state-of-the-art
                solutions.
              </p>
            </div>

            <div
              className={`glass-card ${styles["value-card"]} animate-fade-in-up delay-2`}
            >
              <div className={styles["value-card__icon"]}>🤝</div>
              <h3>Integrity</h3>
              <p>
                {/* Team will update this content */}
                Building trust through transparency, honesty, and reliable
                service.
              </p>
            </div>

            <div
              className={`glass-card ${styles["value-card"]} animate-fade-in-up delay-3`}
            >
              <div className={styles["value-card__icon"]}>⚡</div>
              <h3>Excellence</h3>
              <p>
                {/* Team will update this content */}
                Striving for perfection in every project and every interaction.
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
                50+
              </div>
              <div className={styles["stat-item__label"]}>Projects</div>
            </div>

            <div
              className={`glass-card ${styles["stat-item"]} animate-fade-in-up delay-2`}
            >
              <div className={`${styles["stat-item__number"]} gradient-text`}>
                30+
              </div>
              <div className={styles["stat-item__label"]}>Clients</div>
            </div>

            <div
              className={`glass-card ${styles["stat-item"]} animate-fade-in-up delay-3`}
            >
              <div className={`${styles["stat-item__number"]} gradient-text`}>
                10+
              </div>
              <div className={styles["stat-item__label"]}>Team Members</div>
            </div>

            <div
              className={`glass-card ${styles["stat-item"]} animate-fade-in-up delay-4`}
            >
              <div className={`${styles["stat-item__number"]} gradient-text`}>
                3+
              </div>
              <div className={styles["stat-item__label"]}>Years</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

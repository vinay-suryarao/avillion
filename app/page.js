import Link from "next/link";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.hero__content}`}>
          <div className={`${styles.hero__badge} animate-fade-in-up`}>
            <span className={styles["hero__badge-dot"]}></span>
            Welcome to the Future
          </div>

          <h1 className={`${styles.hero__title} animate-fade-in-up delay-1`}>
            Innovating the{" "}
            <span className="gradient-text">Next Generation</span> of Digital
            Solutions
          </h1>

          <p className={`${styles.hero__subtitle} animate-fade-in-up delay-2`}>
            {/* Team will update this subtitle */}
            We craft powerful digital experiences that drive growth and transform
            businesses for the modern era.
          </p>

          <div
            className={`${styles.hero__actions} animate-fade-in-up delay-3`}
          >
            <Link href="/contact" className="btn btn-primary">
              Get Started →
            </Link>
            <Link href="/about" className="btn btn-outline">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className="container">
          <div
            className={`${styles.features__header} animate-fade-in-up delay-1`}
          >
            <h2>
              Why Choose <span className="gradient-text">Avillion NexGen</span>?
            </h2>
            <p>
              {/* Team will update this description */}
              Delivering excellence through innovation and technology.
            </p>
          </div>

          <div className={styles.features__grid}>
            {/* Feature Card 1 */}
            <div
              className={`glass-card ${styles["feature-card"]} animate-fade-in-up delay-1`}
            >
              <div className={styles["feature-card__icon"]}>🚀</div>
              <h3>Web Development</h3>
              <p>
                {/* Team will update this content */}
                Building fast, scalable, and responsive web applications using
                cutting-edge technologies.
              </p>
            </div>

            {/* Feature Card 2 */}
            <div
              className={`glass-card ${styles["feature-card"]} animate-fade-in-up delay-2`}
            >
              <div className={styles["feature-card__icon"]}>📱</div>
              <h3>App Development</h3>
              <p>
                {/* Team will update this content */}
                Creating native and cross-platform mobile apps that users love
                and businesses rely on.
              </p>
            </div>

            {/* Feature Card 3 */}
            <div
              className={`glass-card ${styles["feature-card"]} animate-fade-in-up delay-3`}
            >
              <div className={styles["feature-card__icon"]}>🎨</div>
              <h3>UI/UX Design</h3>
              <p>
                {/* Team will update this content */}
                Designing intuitive and beautiful interfaces that enhance user
                experience and engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className="container">
          <div className={`glass-card ${styles.cta__card} animate-fade-in-up`}>
            <h2>
              Ready to <span className="gradient-text">Transform</span> Your
              Business?
            </h2>
            <p>
              {/* Team will update this content */}
              Let&apos;s discuss how we can help you achieve your goals with our
              technology solutions.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Contact Us →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

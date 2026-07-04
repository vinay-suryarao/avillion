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
            Premium Automotive Detailing
          </div>

          <h1 className={`${styles.hero__title} animate-fade-in-up delay-1`}>
            Enhancing Your <span className="gradient-text">Driving Experience</span> with Advanced Protection
          </h1>

          <p className={`${styles.hero__subtitle} animate-fade-in-up delay-2`}>
            From high-rejection Suncontrol films to professional ceramic coating, we bring premium protection and class-leading aesthetics to every vehicle.
          </p>

          <div
            className={`${styles.hero__actions} animate-fade-in-up delay-3`}
          >
            <Link href="/contact" className="btn btn-primary">
              Book a Service →
            </Link>
            <Link href="/about" className="btn btn-outline">
              Our Services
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
              The <span className="gradient-text">Avillion Standard</span>
            </h2>
            <p>
              Delivering automotive excellence through technical precision and premium materials.
            </p>
          </div>

          <div className={styles.features__grid}>
            {/* Feature Card 1 */}
            <div
              className={`glass-card ${styles["feature-card"]} animate-fade-in-up delay-1`}
            >
              <div className={styles["feature-card__icon"]}>☀️</div>
              <h3>Suncontrol Films</h3>
              <p>
                Advanced heat rejection and UV protection films that keep your cabin cool and protect your interiors from sun damage.
              </p>
            </div>

            {/* Feature Card 2 */}
            <div
              className={`glass-card ${styles["feature-card"]} animate-fade-in-up delay-2`}
            >
              <div className={styles["feature-card__icon"]}>✨</div>
              <h3>Paint Protection</h3>
              <p>
                Premium Ceramic Coatings and Paint Protection Films (PPF) that maintain a showroom shine and guard against road debris.
              </p>
            </div>

            {/* Feature Card 3 */}
            <div
              className={`glass-card ${styles["feature-card"]} animate-fade-in-up delay-3`}
            >
              <div className={styles["feature-card__icon"]}>💺</div>
              <h3>Interior Detailing</h3>
              <p>
                Comprehensive deep cleaning and conditioning of your vehicle's cabin, ensuring a luxurious and hygienic environment.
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
              Ready to <span className="gradient-text">Elevate</span> Your
              Vehicle?
            </h2>
            <p>
              Visit our workshop or contact us today for a personalized consultation on the best protection for your car.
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

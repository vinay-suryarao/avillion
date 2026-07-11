import styles from "./about.module.css";

export const metadata = {
  title: "About | Avillion Nexgen",
  description:
    "Learn about Avillion Nexgen Pvt. Ltd. — our vision, mission, and the team behind DuraPoint, DuraShield, and DuraCool.",
};

const teamMembers = [
  {
    name: "Vinay Surya Rao",
    role: "Founder & CEO",
    bio: "Visionary leader driving Avillion Nexgen's mission to set new standards in automotive care and protection across India.",
    initials: "VS",
  },
  {
    name: "Rahul Mehta",
    role: "Head of Operations",
    bio: "Ensures seamless execution across all DuraPoint workshops, maintaining the highest service quality and customer satisfaction.",
    initials: "RM",
  },
  {
    name: "Priya Sharma",
    role: "Brand & Marketing Lead",
    bio: "Shapes the identity of DuraShield and DuraCool, building brand awareness and trust with automotive enthusiasts nationwide.",
    initials: "PS",
  },
  {
    name: "Arjun Patel",
    role: "Technical Director",
    bio: "Leads product innovation and quality assurance, ensuring every film and coating meets rigorous performance standards.",
    initials: "AP",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="label-text animate-fade-in-up">About Us</span>
          <h1 className="animate-fade-in-up delay-1">
            About Avillion Nexgen
          </h1>
          <p className="animate-fade-in-up delay-2">
            The people, purpose, and principles behind India&apos;s growing automotive protection group.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className={styles.vision}>
        <div className="container">
          <div className={`${styles.vision__grid} animate-fade-in-up`}>
            <div className={styles.vision__content}>
              <span className="label-text">Our Vision</span>
              <h2>To become India&apos;s most trusted name in automotive care and protection.</h2>
              <hr className="accent-line" />
              <p>
                We envision a future where every vehicle owner has access to world-class
                protection solutions — delivered with precision, transparency, and genuine care.
                Avillion Nexgen is building a family of brands that collectively redefine what
                it means to protect and maintain your vehicle.
              </p>
            </div>
            <div className={styles.vision__visual} aria-hidden="true">
              <div className={styles["vision__icon-box"]}>
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="30" stroke="#F5720A" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.3" />
                  <circle cx="32" cy="32" r="20" stroke="#F5720A" strokeWidth="1.5" opacity="0.2" />
                  <path d="M32 16L38 28H44L39 34L41 46L32 40L23 46L25 34L20 28H26L32 16Z" fill="rgba(245, 114, 10, 0.12)" stroke="#F5720A" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className={`${styles.mission} section--grey`}>
        <div className="container">
          <div className={`${styles.mission__grid} animate-fade-in-up`}>
            <div className={styles.mission__visual} aria-hidden="true">
              <div className={styles["mission__icon-box"]}>
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <rect x="4" y="4" width="56" height="56" rx="16" stroke="#F5720A" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.3" />
                  <rect x="12" y="12" width="40" height="40" rx="10" stroke="#F5720A" strokeWidth="1.5" opacity="0.2" />
                  <path d="M24 32L29 37L40 26" stroke="#F5720A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className={styles.mission__content}>
              <span className="label-text">Our Mission</span>
              <h2>Deliver uncompromising quality through specialist brands.</h2>
              <hr className="accent-line" />
              <p>
                Rather than being a jack of all trades, we build focused brands — DuraShield
                for PPF, DuraCool for window films — each staffed by true specialists.
                Our mission is to ensure that when you choose any Avillion Nexgen brand,
                you&apos;re getting the best available expertise, materials, and craftsmanship
                in that category. No shortcuts, no compromises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={styles.team}>
        <div className="container">
          <div className={`${styles.team__header} animate-fade-in-up`}>
            <span className="label-text">Our Team</span>
            <h2>The People Behind Avillion Nexgen</h2>
            <hr className="accent-line" />
            <p>
              A dedicated team of professionals passionate about automotive excellence.
            </p>
          </div>

          <div className={styles.team__grid}>
            {teamMembers.map((member, index) => (
              <div
                key={member.name}
                className={`card ${styles.team__card} animate-fade-in-up delay-${index + 1}`}
              >
                {/* Placeholder avatar with initials */}
                <div className={styles["team__card-avatar"]}>
                  <span>{member.initials}</span>
                </div>
                <h3 className={styles["team__card-name"]}>{member.name}</h3>
                <p className={styles["team__card-role"]}>{member.role}</p>
                <p className={styles["team__card-bio"]}>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

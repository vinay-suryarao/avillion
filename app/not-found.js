import Link from "next/link";

export const metadata = {
  title: "Page Not Found | Avillion Nexgen",
};

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "var(--space-section) var(--space-lg)",
        paddingTop: "calc(var(--header-height) + var(--space-section))",
      }}
    >
      <div>
        <p
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "6rem",
            fontWeight: 800,
            color: "var(--color-accent)",
            lineHeight: 1,
            marginBottom: "var(--space-md)",
          }}
        >
          404
        </p>
        <h1
          style={{
            fontSize: "var(--text-h2)",
            marginBottom: "var(--space-md)",
          }}
        >
          Page Not Found
        </h1>
        <p
          style={{
            color: "var(--color-text-secondary)",
            marginBottom: "var(--space-xl)",
            maxWidth: "400px",
            margin: "0 auto var(--space-xl)",
          }}
        >
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <Link href="/" className="btn btn-primary">
          Back to Home →
        </Link>
      </div>
    </section>
  );
}

import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

const montserrat = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Avilian Nexgen Pvt Ltd — Home",
  description:
    "Avilian Nexgen Pvt Ltd — the parent company behind DuraPoint, DuraShield (PPF), and DuraCool (window film & sun protection). Trusted brands in automotive care and protection.",
  keywords:
    "Avilian Nexgen, DuraPoint, DuraShield, DuraCool, automotive protection, PPF, window film, sun protection",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Avilian Nexgen Pvt Ltd",
    description:
      "The corporate face of Avilian Nexgen — showcasing DuraPoint, DuraShield, and DuraCool.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable}`}
    >
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

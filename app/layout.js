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
  title: "Avillion Nexgen Pvt. Ltd. — Home",
  description:
    "Avillion Nexgen Pvt. Ltd. — the parent company behind DuraPoint, DuraShield (PPF), and DuraCool (window film & sun protection). Trusted brands in automotive care and protection.",
  keywords:
    "Avillion Nexgen, DuraPoint, DuraShield, DuraCool, automotive protection, PPF, window film, sun protection",
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Avillion Nexgen Pvt. Ltd.",
    description:
      "The corporate face of Avillion Nexgen — showcasing DuraPoint, DuraShield, and DuraCool.",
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

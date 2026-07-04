import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Avillion Automotive | Premium Car Detailing & Suncontrol",
  description:
    "Avillion Automotive specializing in premium suncontrol films, ceramic coating, and advanced paint protection systems for luxury vehicles.",
  keywords: "Avillion Automotive, car detailing, suncontrol films, ceramic coating, PPF, Mumbai detailing",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.variable} data-scroll-behavior="smooth">
      <body>
        {/* Background Effects */}
        <div className="bg-grid" aria-hidden="true"></div>
        <div className="bg-glow bg-glow--orange" aria-hidden="true"></div>
        <div className="bg-glow bg-glow--grey" aria-hidden="true"></div>

        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

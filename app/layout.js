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
  title: "Avillion NexGen | Next Generation Digital Solutions",
  description:
    "Avillion NexGen delivers cutting-edge web development, app development, and digital solutions to elevate your business to the next level.",
  keywords: "Avillion NexGen, web development, app development, digital solutions, technology",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.variable} data-scroll-behavior="smooth">
      <body>
        {/* Background Effects */}
        <div className="bg-grid" aria-hidden="true"></div>
        <div className="bg-glow bg-glow--purple" aria-hidden="true"></div>
        <div className="bg-glow bg-glow--blue" aria-hidden="true"></div>

        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

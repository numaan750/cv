import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/mutual-components/Navbar";
import Footer from "@/mutual-components/Footer";
import { getSiteUrl } from "@/lib/siteUrl";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: getSiteUrl(),
  title: "Resume Builder",
  description: "Create polished resumes with Resume Builder.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${instrumentSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

import "./globals.css";
import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Essentium Phygen",
  description: "Science-powered wellness inspired by nature.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
<body className="relative m-0 min-h-screen font-sans antialiased">

        {/* GLOBAL BACKGROUND */}
<div className="site-background" />

        {/* WEBSITE CONTENT */}
        <div className="site-content">
          <Navbar />

       <main className="m-0 pt-[100px]">
  {children}
</main>

          <Footer />
        </div>

      </body>
    </html>
  );
}
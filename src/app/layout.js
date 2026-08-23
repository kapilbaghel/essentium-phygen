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
      <body className="m-0 min-h-screen bg-background font-sans antialiased">
        <Navbar />

        <main className="m-0 flex-1 p-0">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
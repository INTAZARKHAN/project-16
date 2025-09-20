import "./globals.css";
import type { ReactNode } from "react";
import Navbar from "../components/Navbar";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow container mx-auto px-6 py-10">{children}</main>
        <footer className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 text-center shadow-inner">
          © 2025 ✨ Shine Project | All Rights Reserved
        </footer>
      </body>
    </html>
  );
}

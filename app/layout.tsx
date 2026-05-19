import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
// @ts-ignore: side-effect import of global CSS without type declarations
import "./globals.css";
import React from "react";
export const metadata = { title: "Student Portal", description: "A portal for students"};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
     <html lang="en">
      <body className="text-white min-h-screen">
        <header><Navbar /></header>


        <main className="flex-1">{children}</main>
        <footer><Footer /></footer>
      </body>
    </html>
  );
}

"use client";

import { CartProvider } from "@/components/luxe/CartProvider";
import Navbar from "@/components/luxe/Navbar";
import Footer from "@/components/luxe/Footer";

export default function LuxeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
    </CartProvider>
  );
}

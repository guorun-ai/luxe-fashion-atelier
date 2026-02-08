"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";

export default function Navbar() {
  const { cart } = useCart();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-luxe-charcoal/5 px-6 lg:px-20 py-4">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="text-luxe-primary">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M36.7273 44C33.9891 44 31.6043 39.8386 30.3636 33.69C29.123 39.8386 26.7382 44 24 44C21.2618 44 18.877 39.8386 17.6364 33.69C16.3957 39.8386 14.0109 44 11.2727 44C7.25611 44 4 35.0457 4 24C4 12.9543 7.25611 4 11.2727 4C14.0109 4 16.3957 8.16144 17.6364 14.31C18.877 8.16144 21.2618 4 24 4C26.7382 4 29.123 8.16144 30.3636 14.31C31.6043 8.16144 33.9891 4 36.7273 4C40.7439 4 44 12.9543 44 24C44 35.0457 40.7439 44 36.7273 44Z" fill="currentColor"></path>
              </svg>
            </div>
            <h1 className="font-serif text-2xl font-bold tracking-widest text-luxe-charcoal">LUXE</h1>
          </Link>
          <nav className="hidden md:flex items-center gap-8 uppercase tracking-[0.2em] text-[10px] font-bold">
            <Link href="/" className="hover:text-luxe-primary transition-colors">New Arrivals</Link>
            <Link href="/" className="hover:text-luxe-primary transition-colors">Collections</Link>
            <Link href="/" className="hover:text-luxe-primary transition-colors">Journal</Link>
            <Link href="/" className="hover:text-luxe-primary transition-colors">About</Link>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center border-b border-luxe-charcoal/20 pb-1">
            <span className="material-symbols-outlined text-xl text-luxe-charcoal/60">search</span>
            <input
              className="bg-transparent border-none focus:ring-0 text-sm py-0 placeholder:text-luxe-charcoal/40 placeholder:uppercase placeholder:tracking-widest"
              placeholder="Search"
              type="text"
            />
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth" className="hover:text-luxe-primary transition-colors flex items-center gap-1 group">
              <span className="material-symbols-outlined text-2xl">account_circle</span>
              <span className="text-[10px] font-bold uppercase tracking-widest hidden lg:inline">Login</span>
            </Link>
            <Link href="/checkout" className="relative hover:text-luxe-primary transition-colors">
              <span className="material-symbols-outlined text-2xl">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-luxe-primary text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

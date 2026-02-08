"use client";

import React from "react";
import { useCart } from "@/components/luxe/CartProvider";

export default function Checkout() {
  const { cart } = useCart();
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const taxes = subtotal * 0.08;
  const total = subtotal + taxes;

  return (
    <main className="flex-1 px-6 md:px-20 lg:px-40 py-10 mt-24">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-10">
          <nav className="flex items-center gap-2 text-sm font-medium text-gray-500">
            <button className="hover:text-luxe-primary transition-colors">Cart</button>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-neutral-900 font-bold">Payment</span>
          </nav>

          <section className="p-6 bg-white border border-gray-100 rounded-xl">
            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4 text-center">Express Checkout</h2>
            <div className="flex gap-4">
              <button className="flex-1 flex items-center justify-center gap-2 bg-black text-white py-3 rounded-lg hover:opacity-90 transition-opacity font-bold">Apple Pay</button>
              <button className="flex-1 flex items-center justify-center gap-2 bg-[#4285F4] text-white py-3 rounded-lg hover:opacity-90 transition-opacity font-bold">Google Pay</button>
            </div>
          </section>

          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-luxe-gold">mail</span>
                Contact Information
              </h2>
              <input className="w-full p-4 bg-white border border-gray-100 rounded-lg focus:ring-luxe-primary focus:border-luxe-primary" placeholder="Email address" type="email" />
            </div>

            <div>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-luxe-gold">payments</span>
                Payment Method
              </h2>
              <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-luxe-primary/5 p-4 border-b border-gray-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-neutral-900">Credit Card</span>
                  <div className="flex gap-2 opacity-50">
                    <div className="w-8 h-5 bg-gray-200 rounded-sm"></div>
                    <div className="w-8 h-5 bg-gray-200 rounded-sm"></div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="p-4 rounded-lg border border-gray-100 flex items-center justify-between bg-white">
                    <input className="w-full border-none focus:ring-0 p-0 text-base" placeholder="Card number" type="text" />
                    <span className="material-symbols-outlined text-gray-400">credit_card</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              className="w-full bg-luxe-primary hover:bg-luxe-primary/90 text-white font-bold py-5 rounded-lg shadow-xl shadow-luxe-primary/20 transition-all flex items-center justify-center gap-3 group"
              onClick={() => alert("Purchase Confirmed")}
            >
              COMPLETE PURCHASE
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="sticky top-24 p-8 bg-white border border-gray-100 rounded-2xl space-y-8">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-luxe-gold">shopping_bag</span>
              Order Summary
            </h2>
            <div className="space-y-6">
              {cart.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="relative size-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img className="w-full h-full object-cover" src={item.product.image} alt={item.product.name} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-neutral-900">{item.product.name}</h3>
                    <p className="text-[12px] text-gray-500">Size {item.size}</p>
                  </div>
                  <div className="text-sm font-bold">${item.product.price.toLocaleString()}</div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Shipping</span>
                <span className="text-luxe-primary font-bold uppercase text-[11px]">Complimentary Premium</span>
              </div>
              <div className="flex justify-between pt-4 text-xl font-extrabold border-t border-gray-100 mt-4">
                <span>Total</span>
                <span className="flex flex-col items-end">
                  <span className="text-xs font-normal text-gray-500 uppercase tracking-widest mb-1">USD</span>
                  ${total.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

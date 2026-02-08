"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/luxe/CartProvider";

const PRODUCT_DATA = {
  id: "3",
  name: "Lustrous Mulberry Silk Slip Dress",
  price: 850,
  category: "Dresses",
  images: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAOA-8-5tvCAYVn13JYgBw5vDyFpfUWgPEDjxOU_u9eeBHnb25ajj44VcnfQ1m8h8LNi7PRjWWmdcqeUCznca-1olwOlAyBzqMWceveREiAWp4x-429tBHJiwcZ2boqs71b8ohbRxxr4LS-7GX-C-KpdIIRcSlaEH1s0unzzNsgjsuvrrDfgK4I4DhVjyUyiO3EfEp39VoRtODs2R9spOTonsEkptin01kw6bqVz-VEmyT7pavIgud1wMkayQbzN5rEANv_Oy5Qaw",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAGLNcOLI1Oxy4K9cLHcn-8tHDaNLvJRMa9m2Ax4FP1tJA7vXMtALC84Tj_k3YXFLJEHBeWVOEMkOdYD4QI6TeBlrGeW6W-XHlN5NLayse_2dJqyrFX7At13TY0404nyYCbtbnamVpuM0uOx_FCIQQ51a8stprETFiwWGpj496ciyBFWx-ohcpbejMap6VxdTYFhM4v1m_zpdw-OBfA-zFbR7aq0j68WotC53b3TLH50UsRZ38bVYM630BXsEmdK9FdWOCBgrw16Q",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDFkb4HqCQemCtxI6z2xgL7xBwZeAVNH078JQ7tRt828rCPljL1hFGMsR1NMUvtAvi8gg480occRECd8U_kQOwj0eyZC7HHO_oPVLjbfeHik_E1SwzkwP5ZGHcHJMNKQ61pzNgMXV_uI8VO-dODKzwCJLO6ph2iYm_q20hQjtsouEv-0IsTEWQ9eVHfrOisq-wAHUO9VZGIcDrxdkkWS-HrlwN2B3fSvTpP3bgdTzU8dU1wq0onUfMTEoA4fkxXrR8wlfbWLDOgOw",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAbeUPG9-gh0XlFBOG4MLE5x-TJPpQAjfBv5xmZr-BR4M0CGNjdgfRaOfHKdvGYFjfZJePE5fMSJQRT9qSzDjh0eYD7MByyLvdqYiWa2R8z_USOUA1KFAgsDJYO_Rp3d4fMl1SWEfuk2u0NN6W-aVtwdxDwuTujYM0d9H20K7FSmbWagDmqa3UFAlg8vF9LmzMm6qi0voQS6QnNcWEyVkpBz0bbJhe6P7jhKYNrXbnbO7IowcIhahjns_GcUFDy6GQ9mNdRvsZBmA",
  ],
};

export default function ProductDetail() {
  const { setCart } = useCart();
  const [selectedSize, setSelectedSize] = useState("S");
  const [openAccordion, setOpenAccordion] = useState<string | null>("craft");

  const addToBag = () => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === PRODUCT_DATA.id && item.size === selectedSize
      );
      if (existing) {
        return prev.map((item) =>
          item === existing ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          product: {
            ...PRODUCT_DATA,
            image: PRODUCT_DATA.images[0],
            description: "",
          },
          quantity: 1,
          size: selectedSize,
        },
      ];
    });
    alert("Added to Bag");
  };

  return (
    <div className="max-w-[1440px] mx-auto min-h-screen pt-24">
      <div className="px-6 md:px-12 py-6 flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-gray-400">
        <Link className="hover:text-luxe-primary" href="/">Home</Link>
        <span className="material-symbols-outlined text-[10px]">chevron_right</span>
        <button className="hover:text-luxe-primary">Clothing</button>
        <span className="material-symbols-outlined text-[10px]">chevron_right</span>
        <span className="text-[#181116]">{PRODUCT_DATA.name}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 px-6 md:px-12 pb-24">
        {/* Gallery */}
        <div className="w-full lg:w-2/3 flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PRODUCT_DATA.images.map((img, i) => (
              <div key={i} className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden group">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={img} alt={`Gallery ${i}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="w-full lg:w-1/3">
          <div className="lg:sticky lg:top-32 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="inline-block px-2 py-1 bg-luxe-primary/10 text-luxe-primary text-[10px] font-black uppercase tracking-widest rounded w-fit">New Season</span>
              <h1 className="text-4xl font-extrabold tracking-tight text-[#181116] leading-tight">{PRODUCT_DATA.name}</h1>
              <div className="flex items-center gap-4 mt-2">
                <p className="text-2xl font-light text-gray-900">${PRODUCT_DATA.price.toFixed(2)}</p>
                <span className="text-xs text-gray-400 font-medium">Duty included</span>
              </div>
            </div>

            <div className="h-px bg-luxe-primary/10"></div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest">Select Size</span>
                <button className="text-xs font-bold uppercase tracking-widest text-luxe-primary underline underline-offset-4 decoration-luxe-primary/30 hover:decoration-luxe-primary transition-all">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {["XS", "S", "M", "L"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 border rounded-md flex items-center justify-center text-sm font-medium transition-all ${selectedSize === size ? "border-2 border-luxe-primary bg-luxe-primary/5 font-bold" : "border-gray-200 hover:border-luxe-primary"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button
                onClick={addToBag}
                className="w-full bg-luxe-primary text-white h-14 rounded-lg font-bold uppercase tracking-widest text-sm hover:opacity-90 transition-all flex items-center justify-center gap-3 shadow-lg shadow-luxe-primary/20"
              >
                Add to Bag
                <span className="material-symbols-outlined text-lg">shopping_bag</span>
              </button>
              <div className="flex flex-col items-center gap-3 p-4 bg-luxe-primary/5 rounded-xl border border-luxe-primary/10">
                <div className="flex items-center gap-2 opacity-60">
                  <span className="material-symbols-outlined text-sm">lock</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">Secure Checkout Powered by Stripe</span>
                </div>
              </div>
            </div>

            {/* Accordions */}
            <div className="flex flex-col divide-y divide-luxe-primary/10">
              <div className="py-4">
                <button
                  className="flex items-center justify-between w-full"
                  onClick={() => setOpenAccordion((prev) => (prev === "craft" ? null : "craft"))}
                >
                  <span className="text-sm font-bold uppercase tracking-widest">Craftsmanship</span>
                  <span className={`material-symbols-outlined transition-transform ${openAccordion === "craft" ? "rotate-180" : ""}`}>expand_more</span>
                </button>
                {openAccordion === "craft" && (
                  <div className="pt-4 text-sm text-gray-600 leading-relaxed space-y-3 font-light">
                    <p>Expertly crafted from 22-momme 100% Mulberry silk, the highest grade available.</p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Hand-stitched French seams</li>
                      <li>Bias-cut for a natural, elegant drape</li>
                      <li>Adjustable delicate spaghetti straps</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

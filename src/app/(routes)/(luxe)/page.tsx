"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product, Hotspot } from "@/types/luxe";

const FEATURED_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Tailored Linen Blazer",
    price: 1200,
    category: "Outerwear",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrZA4aj9CU4Ysyrqq4axcwbfdlyFEZ56loA1Zmz3h7_WsfTBFKuLC0eZXZpe4uTZMng0yOxpEQcquxXvwo0Y8JHNBqdBrJmNP4iynfYA9UQsvK9Nv9TY55R9yidT9mwOHHyzmp5uoeIuvtjqTwMBhpVIL0Ev5SHumd8Nk1yHypRga_3f5km8NTnoVok-cIe7JynBtjNQC9dJahMyCmbHLfEM1khy4TyVfUc06GrNjnlFgGTpXnXN-6zYzSIwnSAR5VAFP4wreD3A",
    description: "Minimalist tailored cream blazer.",
  },
  {
    id: "2",
    name: "Signature Sculpted Tote",
    price: 850,
    category: "Accessories",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFgo2X7-Xic6rqGlDlWCMAiLwxD23TZKCtTr4U8PnbM6F60T072GbB5bBsKHC6KMnLQNNbW1mA6_P7gMNwSAtPYwAw7ljzhddKOkPbGKf2hPCjTtQX1MIL4FWqQ7j85VMTvLceTP8LNR___nWTwJsLhKRSsjIuOEpbSbKtld6C6sAtYEEY6MJmng2RxH6wSKuzv2za4kSU4Dkn9pD6cD6F-8XddC3GgTcJSO4XCEv2gHVX_AONVfnNBqVZ1ruCYohULBPuAzFAvg",
    description: "Designer leather tote bag.",
    isLimited: true,
  },
  {
    id: "3",
    name: "Bias-Cut Silk Gown",
    price: 2400,
    category: "Dresses",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAls1tkfVPO2MmDqzWxaAB8uo-OY9xEpwHvMiV1xc14af8nVLckXQOXzzITB2TaZ8g1IKQGpjYa5k-rujI8vT8siWHRktOvSo84atMdpNmTRIRJy91G5vnHpAhE7-BfFNGKM9Es4d6CNs8k5fzqqj3M6CtxFbbonREKLXuxqzRRigdWqv95gcvLZMpJlv_DNhkzp8--Ik4tJ7Nex7Kdfq7cZn531UMVLtRireD4aT_LZFR1QWVtBbnIP1xSNG-hL8QRXZNI4iBbAw",
    description: "Elegant silk evening gown.",
  },
  {
    id: "4",
    name: "Luna Gold Drop Earrings",
    price: 450,
    category: "Jewelry",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKr5slpgdZDFSiWo-QfIzF30h4HY8DlMjTqMEbR77jMbJV40--RGX7gkFVPcNKbJAhF-zTMsTpxmgeNzi_I8E5uIb3L9PB_lUaktccCZOXQ0gNULnqP0FmtnJYT5b4lBRIF0UB0WhRURsNCo3uUiwpB04ep5fXFFiUYq4eodqB9jAMmuiM0WHKuWLE96WtWZdacK33NrdOdea7y6KN4Mrmt3aRj_vNQ98aBY9liZ5VBL5OFQbiELUvK9brdVGFscVBTwD8kaLOnA",
    description: "Artistic gold earrings.",
  },
];

const HOTSPOTS: Hotspot[] = [
  { id: "h1", top: "25%", left: "50%", label: "Outerwear", productName: "Heritage Trench Coat", price: "$3,200", type: "add" },
  { id: "h2", top: "66%", left: "33%", label: "Accessories", productName: "Crocodile Clutch", price: "$1,850", type: "add" },
];

export default function Home() {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  return (
    <div className="pt-[72px]">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCd-sF4CGQRafXadkmIMLhacNX0mNUpztVqYvv77PcgiYsnsr13j4hhjaYGO7N8RqR73uYiU9kffnr7N8g4AMgcDp9-zZE2bu5isLbLxH8Mpd27K3yd3-U9EPiX4CqXAigtUifoZOUaZskWJFMn42gdjVTN9yde30tpbg0g0-FstPJ9H2H1AgxJL8ErTQtzjST4qw8FqYmVG7ZzGXkJAFoHUicbtvZkKUyrteQoP5n3ocsW6RIjjrRLCLt75I_cNdXv6n2RTMwAsw')` }}
        />
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <span className="block uppercase tracking-[0.5em] text-xs mb-4 font-bold opacity-90">Spring / Summer 2024</span>
          <h2 className="font-serif text-5xl md:text-8xl mb-8 italic">A Symphony of Silk &amp; Structure</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-luxe-charcoal px-10 py-4 uppercase tracking-[0.2em] text-xs font-bold rounded-none hover:bg-luxe-primary hover:text-white transition-all duration-300">
              Explore Collection
            </button>
            <button className="border border-white/50 backdrop-blur-sm text-white px-10 py-4 uppercase tracking-[0.2em] text-xs font-bold rounded-none hover:bg-white/10 transition-all duration-300">
              View Film
            </button>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-[10px] uppercase tracking-[0.3em] text-white">Scroll</span>
          <div className="w-px h-12 bg-white/50"></div>
        </div>
      </section>

      {/* Featured Arrivals */}
      <section className="py-24 px-6 lg:px-20 bg-luxe-cream">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h3 className="font-serif text-4xl mb-2 italic">The New Arrivals</h3>
              <p className="text-luxe-charcoal/60 text-sm uppercase tracking-widest font-medium">Curated pieces for the modern visionary</p>
            </div>
            <Link href="/" className="text-xs font-bold uppercase tracking-widest border-b border-luxe-primary text-luxe-primary pb-1">Shop All</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURED_PRODUCTS.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group cursor-pointer">
                <div className="relative aspect-[3/4] overflow-hidden mb-4">
                  <img
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={product.image}
                  />
                  {product.isLimited && (
                    <span className="absolute top-4 left-4 bg-luxe-primary text-white text-[10px] px-3 py-1 font-bold uppercase tracking-widest">Limited</span>
                  )}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="bg-white/90 backdrop-blur-sm px-6 py-3 text-[10px] font-bold uppercase tracking-tighter">Quick View</button>
                  </div>
                </div>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-1">{product.name}</h4>
                <p className="text-luxe-primary text-xs font-bold">${product.price.toLocaleString()}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Lookbook */}
      <section className="py-24 px-6 lg:px-20 bg-white border-y border-luxe-charcoal/5">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                alt="Editorial model"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe9v01EOiMnJaxWmothA_F-AbxU0LDIts5gKhn1sCnmqUVwhPB7F6ND-xdvnRgnbaKovU_Glh_37EgdkoAAyX7sFDnNCoi24Db_5mpnUmVZOHAarmNBoMBb3Z3EfkX9RQt4h4dLjqdQSttgQN4RmJdgW5LmWp6ws50k9HRJf81DqUoEpbmHbpWGeByfqQnu43L77XVzcIj5A0tj-ZKOJPUxfseNx7UrLE-P85vMJ7IR3TmYex-3iPOs2NY6e286dUsTaD004uD6w"
              />
            </div>

            {HOTSPOTS.map((hs) => (
              <div
                key={hs.id}
                className="absolute w-8 h-8 group"
                style={{ top: hs.top, left: hs.left }}
                onMouseEnter={() => setActiveHotspot(hs.id)}
                onMouseLeave={() => setActiveHotspot(null)}
              >
                <div className="absolute inset-0 bg-luxe-primary/40 rounded-full animate-ping"></div>
                <div className="relative w-full h-full bg-luxe-primary rounded-full border-2 border-white flex items-center justify-center cursor-pointer shadow-lg">
                  <span className="material-symbols-outlined text-white text-xs">add</span>
                </div>
                {/* Flyout */}
                <div className={`absolute left-10 top-0 w-48 bg-white p-4 shadow-xl transition-opacity duration-300 pointer-events-none z-20 ${activeHotspot === hs.id ? "opacity-100" : "opacity-0"}`}>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-luxe-charcoal/60 mb-1">{hs.label}</p>
                  <p className="text-xs font-bold uppercase tracking-wider mb-2">{hs.productName}</p>
                  <p className="text-luxe-primary font-bold text-xs">{hs.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-5 space-y-8">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-luxe-primary">Interactive Lookbook</span>
            <h2 className="font-serif text-5xl md:text-6xl italic leading-tight">Effortless Sophistication</h2>
            <p className="text-luxe-charcoal/70 leading-relaxed font-light text-lg">
              Discover the architectural precision of our Spring capsule. Each piece is designed to harmonize with the body&apos;s natural movement, crafted from sustainably sourced Italian textiles.
            </p>
            <div className="pt-6 border-t border-luxe-charcoal/10 flex flex-col gap-4">
              <Link href="/product/1" className="flex items-center gap-4 group cursor-pointer">
                <div className="w-16 h-20 bg-background-light overflow-hidden">
                  <img
                    alt="Trench coat"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpdWmTiGA8fJNXFsFtGjMcybWs3Rk_xaVMFmFqpCVqj6Ypcq7GCqRCPE4l245f4LkGGs1IoQ1YEf3Wuy2jrOO3L4J8imX5H66wuJW-ucUxmtl0V0eTb27URGOjiiT8wy6x-tLRleRUNzqTNTjaL0rpk_7q2pKAoL-fymV09JTYM_3U6MfzjppWIaLo6qpCS56F2wj5hRqTAoYwW-QcSqUfLh-Z-4KeuYkU3KRpjwDdZksWC_rDQgyLoIEwcrZ6Bs_xr3yMNS7s1Q"
                  />
                </div>
                <div className="flex-grow">
                  <p className="text-[10px] font-bold uppercase tracking-widest">Heritage Trench</p>
                  <p className="text-xs text-luxe-primary">$3,200</p>
                </div>
                <span className="material-symbols-outlined text-luxe-charcoal/40 group-hover:text-luxe-primary transition-colors">arrow_forward</span>
              </Link>
            </div>
            <button className="w-full bg-luxe-charcoal text-white py-5 uppercase tracking-[0.2em] text-xs font-bold hover:bg-luxe-primary transition-colors">
              Shop The Look
            </button>
          </div>
        </div>
      </section>

      {/* Journal / Editorial Teaser */}
      <section className="py-24 bg-luxe-charcoal text-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="text-center mb-20">
            <span className="text-[10px] uppercase tracking-[0.5em] opacity-60">The Journal</span>
            <h2 className="font-serif text-5xl italic mt-4">Editorial Perspectives</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-16">
            <div className="group cursor-pointer">
              <div className="overflow-hidden aspect-video mb-8">
                <img
                  alt="Editorial"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8J_0peJ2O6o4dYba4bRPG6j2v48-Xv2M5gXK4yPx8zuxAcIY4aPiYlZbXnvl7VRg1Wf3V3tz1BktN4I6MerHYfbXBlKr3n6fDcdJX4-O_r98Qf_Iz9rr4fYy2mnUbJku0r6TgkjrLjWTq_ZAUDP5fCdUiOB5khlFhK-CBKgm4iFGKQmGYQMcrvdG3NUonZvDZ-t3ekQZz18z13Sc-AnSTLIcmVkLXWboxWEcXo_joG3HYX9HrckKrbzuvHOcPB5tbIe3EvnY4nA"
                />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-luxe-primary mb-4 block">Craftsmanship</span>
              <h3 className="font-serif text-3xl mb-4 italic">The Art of the Drape: From Sketch to Runway</h3>
              <p className="text-white/60 font-light leading-relaxed mb-6">An intimate look at the 400-hour process behind our signature sculptural gowns...</p>
              <button className="text-[10px] font-bold uppercase tracking-widest border-b border-white/30 pb-1 hover:border-luxe-primary transition-all">Read Story</button>
            </div>
            <div className="group cursor-pointer">
              <div className="overflow-hidden aspect-video mb-8">
                <img
                  alt="Editorial"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7Bf6FdRlTeftTZi9ZrhWLusoaxjwmcQqY0l1Qd-3Kh7zd1ggs03-LcHRI742U2Yt1XgBF0mPYiurF1azKETFxUoF5mg_XN0-Sj7vIy2wy0btgqxzlydEaCJCnH3_4oVzS2geiEWlJJxDx9J866A-UsWgATtTERzhXkf9caAuIHegIVXhNjinoz4_sKMRF6ZSSCMKrksGaeucHw3PE8uplRATc3MYWIJhpQrXbEHIXyBRjmz0bqRmFL3a8xo_-UYV-j7Su08qiSA"
                />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-luxe-primary mb-4 block">Sustainability</span>
              <h3 className="font-serif text-3xl mb-4 italic">Ethical Elegance: Our Sourcing Manifesto</h3>
              <p className="text-white/60 font-light leading-relaxed mb-6">Discover the regenerative silk farms of Lake Como providing our foundation...</p>
              <button className="text-[10px] font-bold uppercase tracking-widest border-b border-white/30 pb-1 hover:border-luxe-primary transition-all">Read Story</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

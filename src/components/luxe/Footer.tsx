import React from "react";

export default function Footer() {
  return (
    <footer className="bg-background-light px-6 lg:px-20 py-20 border-t border-luxe-charcoal/10">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <h4 className="font-serif text-2xl mb-6 italic">LUXE</h4>
            <p className="text-luxe-charcoal/60 text-sm leading-relaxed mb-8 max-w-xs">
              Defining the intersection of contemporary edge and timeless refinement since 1994.
            </p>
            <div className="flex gap-4">
              <button className="w-10 h-10 border border-luxe-charcoal/10 rounded-full flex items-center justify-center hover:bg-luxe-primary hover:border-luxe-primary hover:text-white transition-all">
                <span className="material-symbols-outlined text-lg">share</span>
              </button>
              <button className="w-10 h-10 border border-luxe-charcoal/10 rounded-full flex items-center justify-center hover:bg-luxe-primary hover:border-luxe-primary hover:text-white transition-all">
                <span className="material-symbols-outlined text-lg">camera_alt</span>
              </button>
            </div>
          </div>
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-widest mb-8">Client Services</h5>
            <ul className="space-y-4 text-sm text-luxe-charcoal/60">
              <li><button className="hover:text-luxe-primary transition-colors">Contact Us</button></li>
              <li><button className="hover:text-luxe-primary transition-colors">Shipping &amp; Returns</button></li>
              <li><button className="hover:text-luxe-primary transition-colors">Gift Cards</button></li>
              <li><button className="hover:text-luxe-primary transition-colors">Size Guide</button></li>
              <li><button className="hover:text-luxe-primary transition-colors">Order Tracker</button></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-widest mb-8">The House</h5>
            <ul className="space-y-4 text-sm text-luxe-charcoal/60">
              <li><button className="hover:text-luxe-primary transition-colors">Our Story</button></li>
              <li><button className="hover:text-luxe-primary transition-colors">Sustainability</button></li>
              <li><button className="hover:text-luxe-primary transition-colors">Careers</button></li>
              <li><button className="hover:text-luxe-primary transition-colors">Press</button></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-widest mb-8">Newsletter</h5>
            <p className="text-sm text-luxe-charcoal/60 mb-6 leading-relaxed">Join the inner circle for exclusive collection previews and private events.</p>
            <form className="flex border-b border-luxe-charcoal/20 pb-2" onSubmit={(e) => e.preventDefault()}>
              <input className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-luxe-charcoal/40 placeholder:uppercase placeholder:tracking-widest" placeholder="Email Address" type="email" />
              <button className="text-luxe-primary hover:translate-x-1 transition-transform" type="submit">
                <span className="material-symbols-outlined">arrow_right_alt</span>
              </button>
            </form>
          </div>
        </div>
        <div className="pt-10 border-t border-luxe-charcoal/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6 opacity-40 grayscale hover:grayscale-0 transition-all cursor-default">
            <span className="text-[10px] font-bold uppercase tracking-tighter mr-2">Secure Payments by Stripe</span>
            <span className="material-symbols-outlined">credit_card</span>
            <span className="material-symbols-outlined">payments</span>
            <span className="material-symbols-outlined">account_balance</span>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-luxe-charcoal/40">&copy; 2024 Luxe Fashion House. All Rights Reserved.</p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-luxe-charcoal/60">
            <button className="hover:text-luxe-primary transition-colors">Privacy Policy</button>
            <button className="hover:text-luxe-primary transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

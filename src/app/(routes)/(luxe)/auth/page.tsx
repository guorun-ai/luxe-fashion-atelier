"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth/client";

export default function Auth() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    setLoading(true);
    const { error } = await signIn.email({ email, password });
    setLoading(false);

    if (error) {
      alert(error.message || "Sign in failed");
      return;
    }
    router.push("/");
  };

  const handleGoogleSignIn = async () => {
    await signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/10 z-10"></div>
        <img
          alt="Lifestyle Background"
          className="h-full w-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWzhm9tlEYRrbVAVKdJ4NMmJMqg0hLik1xHGI8ey2jd22f3wNRcOpJ3kJJ9XitKtKyr8o5ZKJdZqP32x4Vz382JC4AaWltEZyuZHfchHZbML7aJED6l0C8Q2JtEzl2Ier-wapl4T5_YPu_TmFtImV9zfbtuqTDCEjQaobkCoYX9QADJO19gSenN2HXQ_8s5bwIKfzjHIEGOKs8PG7n98xc-WqnnNk3r9OYPjZjnrIzymB2RCBw77H_XLDTJwDZeQyCtVanl8xHXQ"
        />
      </div>

      <main className="relative z-20 w-full max-w-[440px] px-6">
        <div className="glass-effect p-10 rounded-xl shadow-2xl border border-white/40">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold tracking-tight mb-2">Welcome to the Atelier</h1>
            <p className="text-sm text-[#181116]/60">Your private curated collection awaits.</p>
          </div>

          <div className="mb-6">
            <button onClick={handleGoogleSignIn} className="w-full flex items-center justify-center gap-3 bg-white border border-[#181116]/10 hover:border-luxe-primary/30 transition-all py-3.5 rounded-lg shadow-sm">
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
              <span className="text-sm font-semibold text-[#181116]/80">Continue with Google</span>
            </button>
          </div>

          <div className="relative flex items-center mb-8">
            <div className="flex-grow border-t border-[#181116]/10"></div>
            <span className="flex-shrink mx-4 text-xs font-medium uppercase tracking-widest text-[#181116]/40">or</span>
            <div className="flex-grow border-t border-[#181116]/10"></div>
          </div>

          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#181116]/70 mb-1.5 ml-1" htmlFor="email">Email Address</label>
              <input className="w-full bg-white/50 border-0 ring-1 ring-[#181116]/10 focus:ring-2 focus:ring-luxe-primary rounded-lg py-3 px-4 text-sm outline-none transition-all placeholder:text-[#181116]/30" id="email" placeholder="clara@atelier.com" type="email" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5 ml-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#181116]/70" htmlFor="password">Password</label>
                <button className="text-[10px] font-bold uppercase tracking-widest text-luxe-primary hover:opacity-80 transition-opacity" type="button">Forgot?</button>
              </div>
              <input className="w-full bg-white/50 border-0 ring-1 ring-[#181116]/10 focus:ring-2 focus:ring-luxe-primary rounded-lg py-3 px-4 text-sm outline-none transition-all placeholder:text-[#181116]/30" id="password" placeholder="••••••••" type="password" />
            </div>
            <button className="w-full bg-luxe-primary text-white font-bold py-3.5 rounded-lg shadow-lg shadow-luxe-primary/20 hover:bg-luxe-primary/90 transition-all text-sm uppercase tracking-widest mt-2 disabled:opacity-60" type="submit" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
          <div className="mt-8 text-center">
            <p className="text-sm text-[#181116]/60">
              New to the Atelier?
              <button className="text-luxe-primary font-bold hover:underline ml-1">Apply for Membership</button>
            </p>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 pt-6 border-t border-[#181116]/5">
            <span className="material-symbols-outlined text-[16px] text-[#181116]/40">lock</span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-[#181116]/40">Secure Checkout powered by Stripe</span>
          </div>
        </div>
      </main>
    </div>
  );
}

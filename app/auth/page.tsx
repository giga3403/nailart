"use client";

import React, { useEffect } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function AuthPage() {
  const { signInWithGoogle, user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  const handleGoogleLogin = async () => {
    await signInWithGoogle();
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-neutral-950 flex select-none">
      
      {/* ── Left Panel (3 ratio) ── */}
      <div className="relative hidden lg:flex flex-[3] flex-col justify-between bg-neutral-900 border-r border-white/10">
        {/* Transparent Black Overlay */}
        <div className="absolute inset-0 bg-black/60 z-10 pointer-events-none" />
        
        {/* Top Video */}
        <div className="relative z-20 w-full pt-20 px-16 flex justify-center">
          <div className="w-full max-w-4xl aspect-video rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)] border border-white/5 bg-black">
            <iframe 
              width="100%" 
              height="100%" 
              src="https://www.youtube.com/embed/6MYZ7fMhKPY?start=7&autoplay=1&mute=1&loop=1&playlist=6MYZ7fMhKPY" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen>
            </iframe>
          </div>
        </div>

        {/* Bottom Oversized Text */}
        <div className="relative z-20 pb-12 px-12 overflow-hidden flex items-end">
          <h1 className="text-[12vw] font-black text-transparent bg-clip-text bg-gradient-to-b from-white/90 to-white/30 leading-[0.8] tracking-tighter uppercase select-none drop-shadow-2xl translate-y-4">
            NAILART
          </h1>
        </div>
      </div>

      {/* ── Right Panel (2 ratio) - Auth Card ── */}
      <div className="relative flex-[2] flex flex-col justify-center items-center px-6 py-12 w-full lg:max-w-none bg-neutral-950">
        
        {/* Background Gradients */}
        <div className="absolute top-[-10%] left-[-20%] w-[80%] h-[80%] rounded-full bg-sky-500/15 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-20%] w-[80%] h-[80%] rounded-full bg-indigo-500/15 blur-[120px] pointer-events-none" />

        {/* Home Link */}
        <div className="absolute top-8 left-8 z-20">
          <a 
            href="/" 
            className="flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to Home
          </a>
        </div>
        
        {/* Main Auth Card Container */}
        <motion.div
          className="w-full max-w-[420px] z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="w-full bg-neutral-900/60 backdrop-blur-3xl border border-white/[0.08] rounded-3xl p-10 sm:p-12 shadow-[0_24px_80px_rgba(0,0,0,0.8)] flex flex-col items-center relative overflow-hidden">
            
            {/* Subtle inner highlight */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none rounded-3xl" />

            {/* Logo & Title */}
            <div className="flex flex-col items-center text-center mb-10 w-full relative z-10">
              <a href="/" className="flex items-center gap-3 group mb-6">
                <div className="relative h-12 w-12 overflow-hidden rounded-2xl ring-1 ring-white/10 group-hover:ring-white/30 transition-all duration-300 shadow-xl">
                  <Image
                    src="/nailart.png"
                    alt="Nailart logo"
                    fill
                    sizes="48px"
                    className="object-cover"
                    priority
                  />
                </div>
                <span className="text-white font-bold text-2xl tracking-tight">
                  nailart<span className="text-sky-400">.</span>ai
                </span>
              </a>
              
              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight leading-snug">
                Welcome back
              </h2>
              <p className="text-sm text-neutral-400 mt-2.5 font-medium">
                Sign in to continue to your dashboard.
              </p>
            </div>

            {/* Single Google Login Button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="relative z-10 w-full flex items-center justify-center gap-3 py-4 px-4 rounded-xl text-[15px] font-semibold text-white bg-white/[0.06] border border-white/[0.1] hover:bg-white/[0.12] hover:border-white/[0.2] active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-lg group"
            >
              <svg className="w-5 h-5 shrink-0 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>

            {/* Footer Link */}
            <div className="text-center mt-8 w-full relative z-10">
              <p className="text-xs text-neutral-500/80 leading-relaxed font-medium">
                By continuing, you agree to our{" "}
                <br className="hidden sm:block" />
                <a href="#terms" className="text-neutral-400 hover:text-white transition-colors">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#privacy" className="text-neutral-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
                .
              </p>
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}

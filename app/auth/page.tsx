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
      router.push("/");
    }
  }, [user, loading, router]);

  const handleGoogleLogin = async () => {
    await signInWithGoogle();
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-neutral-950 flex flex-col justify-center items-center px-4 py-12 select-none">
      
      {/* ── Background Gradients ── */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-sky-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />

      {/* ── Home Link (Top Left) ── */}
      <div className="absolute top-6 left-6 z-20">
        <a 
          href="/" 
          className="flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-200 text-sm font-medium"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to Home
        </a>
      </div>

      {/* ── Main Auth Card Container ── */}
      <motion.div
        className="w-full max-w-[400px] z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="w-full bg-neutral-900/40 backdrop-blur-2xl border border-white/[0.06] rounded-2xl p-8 sm:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.6)] flex flex-col items-center">
          
          {/* ── Logo & Title ── */}
          <div className="flex flex-col items-center text-center mb-8 w-full">
            <a href="/" className="flex items-center gap-2 group mb-4">
              <div className="relative h-9 w-9 overflow-hidden rounded-lg ring-1 ring-white/10 group-hover:ring-white/30 transition-all duration-300">
                <Image
                  src="/nailart.png"
                  alt="Nailart logo"
                  fill
                  sizes="36px"
                  className="object-cover"
                  priority
                />
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                nailart<span className="text-sky-400">.</span>ai
              </span>
            </a>
            
            <h2 className="text-2xl font-semibold text-white tracking-tight leading-snug">
              Welcome to nailart.ai
            </h2>
            <p className="text-xs text-neutral-400 mt-2">
              Create click-worthy thumbnails in seconds.
            </p>
          </div>

          {/* ── Single Google Login Button ── */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-xl text-sm font-semibold text-white bg-neutral-900 border border-white/[0.08] hover:bg-neutral-800 hover:border-white/15 active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
          >
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          {/* ── Footer Link ── */}
          <div className="text-center mt-8 w-full">
            <p className="text-[10px] text-neutral-500 leading-normal">
              By continuing, you agree to our{" "}
              <a href="#terms" className="underline hover:text-neutral-400">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#privacy" className="underline hover:text-neutral-400">
                Privacy Policy
              </a>
              .
            </p>
          </div>

        </div>
      </motion.div>
    </div>
  );
}

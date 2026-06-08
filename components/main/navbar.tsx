"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-neutral-950/80 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_1px_32px_0_rgba(0,0,0,0.5)]"
          : "bg-transparent"
      )}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">

        {/* ── Left : Logo + Brand Name ── */}
        <a href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="relative h-8 w-8 overflow-hidden rounded-lg ring-1 ring-white/10 group-hover:ring-white/30 transition-all duration-300">
            <Image
              src="/nailart.png"
              alt="Nailart logo"
              fill
              sizes="32px"
              className="object-cover"
              priority
            />
          </div>
          <span className="text-white font-semibold text-[15px] tracking-tight select-none">
            nailart<span className="text-sky-400">.</span>ai
          </span>
        </a>

        {/* ── Center : Nav Links (desktop) ── */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="relative px-4 py-2 text-sm font-medium text-white/60 hover:text-white rounded-lg transition-colors duration-200
                           hover:bg-white/[0.06] active:bg-white/10"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* ── Right : CTA Button ── */}
        <div className="flex items-center gap-3">
          <a
            href={user ? "/dashboard" : "/auth"}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold
                       bg-gradient-to-r from-sky-500 to-indigo-500
                       text-white shadow-[0_0_16px_rgba(56,189,248,0.35)]
                       hover:shadow-[0_0_28px_rgba(56,189,248,0.55)] hover:brightness-110
                       active:scale-95 transition-all duration-200 select-none"
          >
            {user ? "Dashboard" : "Get Started"}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>

          {/* ── Mobile Hamburger ── */}
          <button
            type="button"
            aria-label="메뉴 열기"
            className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-[5px] rounded-lg hover:bg-white/[0.06] transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span
              className={cn(
                "block h-[2px] w-5 bg-white/70 rounded-full transition-transform duration-300",
                mobileOpen && "translate-y-[7px] rotate-45"
              )}
            />
            <span
              className={cn(
                "block h-[2px] w-5 bg-white/70 rounded-full transition-opacity duration-300",
                mobileOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block h-[2px] w-5 bg-white/70 rounded-full transition-transform duration-300",
                mobileOpen && "-translate-y-[7px] -rotate-45"
              )}
            />
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <motion.div
          className="md:hidden border-t border-white/[0.06] bg-neutral-950/95 backdrop-blur-xl px-5 pb-5 pt-3 flex flex-col gap-1"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25 }}
        >
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-white/70 hover:text-white hover:bg-white/[0.06] rounded-lg transition-colors duration-200"
            >
              {label}
            </a>
          ))}
          <a
            href={user ? "/dashboard" : "/auth"}
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold
                       bg-gradient-to-r from-sky-500 to-indigo-500 text-white active:scale-95 transition-all duration-200"
          >
            {user ? "Dashboard" : "Get Started"}
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}

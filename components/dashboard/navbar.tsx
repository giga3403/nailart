"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";

export default function DashboardNavbar() {
  const { user, signOut } = useAuth();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-start pointer-events-none">
      {/* Left Logo - Floating Button */}
      <a 
        href="/" 
        className="pointer-events-auto flex items-center gap-2 px-4 py-2 bg-[#181818]/70 backdrop-blur-xl border border-white/[0.08] rounded-2xl shadow-lg hover:bg-[#202020] hover:border-white/[0.15] transition-all"
      >
        <div className="relative h-8 w-8 overflow-hidden rounded-lg">
          <Image src="/nailart.png" alt="Logo" fill className="object-cover" />
        </div>
        <span className="text-white font-semibold tracking-tight text-lg pr-2 select-none">
          nailart<span className="text-sky-400">.</span>ai
        </span>
      </a>

      {/* Right Profile Popover - Floating Button */}
      <div 
        className="pointer-events-auto relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <button className="flex items-center justify-center p-1 bg-[#181818]/70 backdrop-blur-xl border border-white/[0.08] rounded-full shadow-lg hover:border-white/[0.15] transition-all cursor-pointer">
          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center text-white font-bold shadow-inner overflow-hidden uppercase">
             {user?.email?.charAt(0) || "U"}
          </div>
        </button>

        {/* Hover Dropdown */}
        {isHovered && (
          <div className="absolute top-full mt-2 right-0 w-48 bg-[#181818]/90 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-2 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="px-3 py-2 border-b border-white/[0.08] mb-2">
              <p className="text-sm font-medium text-white truncate">{user?.email}</p>
            </div>
            <button 
              onClick={signOut}
              className="w-full text-left px-3 py-2 text-sm font-medium text-red-400 hover:bg-white/5 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              Sign out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

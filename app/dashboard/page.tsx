"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import DashboardNavbar from "@/components/dashboard/navbar";
import { PromptBox } from "@/components/dashboard/prompt-box";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#181818] flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-white/10 border-t-sky-400 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#181818] text-white flex flex-col items-center justify-center relative overflow-hidden dark">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Navbar */}
      <DashboardNavbar />

      {/* Main Content Area - Just the Prompt Box */}
      <main className="relative z-10 w-full max-w-3xl px-6 flex flex-col items-center">
        <div className="mb-12 text-center select-none">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white mb-4">
            What do you want to create?
          </h1>
          <p className="text-neutral-400 text-lg">
            Describe your idea and let AI generate the perfect thumbnail.
          </p>
        </div>

        <div className="w-full relative shadow-2xl rounded-[28px]">
           <div className="absolute -inset-1 bg-gradient-to-r from-sky-500/30 via-indigo-500/30 to-purple-500/30 rounded-[32px] blur-lg opacity-50" />
           <PromptBox />
        </div>
      </main>
    </div>
  );
}

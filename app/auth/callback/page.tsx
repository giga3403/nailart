"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          router.push("/dashboard");
        } else {
          router.push("/auth");
        }
      } catch (err) {
        console.error("Callback error:", err);
        router.push("/auth");
      }
    };

    handleCallback();
  }, [router]);

  return (
    <div className="min-h-screen w-full bg-neutral-950 flex flex-col items-center justify-center select-none text-center">
      {/* ── Background Gradients ── */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-sky-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />

      {/* ── Glowing Spinner loader ── */}
      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-white/10 border-t-sky-400 rounded-full animate-spin" />
        <p className="text-sm text-neutral-400 font-medium tracking-wide">
          Connecting to your account...
        </p>
      </div>
    </div>
  );
}

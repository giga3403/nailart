"use client";

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const Navbar = dynamic(() => import('@/components/main/navbar'), { ssr: false });

const Hero = dynamic(() => import('@/components/main/hero'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen w-full bg-neutral-950 flex items-center justify-center text-zinc-500">
      Loading...
    </div>
  ),
});

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-neutral-950 flex items-center justify-center text-zinc-500">
        <div className="w-8 h-8 border-2 border-white/10 border-t-sky-400 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="flex-1 flex flex-col">
      <Navbar />
      <Hero />
    </main>
  );
}
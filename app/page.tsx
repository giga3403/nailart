"use client";

import dynamic from 'next/dynamic';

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
  return (
    <main className="flex-1 flex flex-col">
      <Navbar />
      <Hero />
    </main>
  );
}
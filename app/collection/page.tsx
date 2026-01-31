"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

import WatchScroll from "@/components/WatchScroll";
import PageTransition from "@/components/PageTransition";
import CollectionGrid from "@/components/CollectionGrid";

export default function CollectionPage() {
  const router = useRouter();
  const [transitioning, setTransitioning] = useState(false);

  return (
    <>
      {/* FADE TO BLACK */}
      <PageTransition show={transitioning} />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative min-h-screen text-white overflow-hidden"
      >
        {/* ================= BACKGROUND ================= */}
        <div className="fixed inset-0 -z-20">
          {/* Base gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0b] via-[#050505] to-black" />

          {/* Soft radial light */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_55%)]" />

          {/* Optional grain (safe if file missing) */}
          <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay bg-[url('/noise.png')]" />
        </div>

        {/* ================= STATIC HERO WATCH ================= */}
        <WatchScroll staticFrame={120} />

        {/* ================= BACK BUTTON ================= */}
        <button
          onClick={() => {
            setTransitioning(true);
            setTimeout(() => {
              router.push("/");
            }, 600);
          }}
          className="fixed top-6 left-6 z-30 text-xs tracking-[0.35em] text-white/60 hover:text-white transition"
        >
          BACK
        </button>

        {/* ================= COLLECTION SECTION ================= */}
<section className="relative z-10 pt-32 sm:pt-44 pb-40 bg-black/40 backdrop-blur-[1px] flex justify-center">

 <div className="max-w-3xl mx-auto px-6">
  <h1 className="text-center font-light uppercase tracking-[0.3em]
    text-[clamp(1.8rem,6vw,3.2rem)]">
    The Collection
  </h1>

  <p className="mt-4 text-center text-sm sm:text-base text-white/60 leading-relaxed">
    Crafted for moments that endure
  </p>
</div>


  <div className="w-24 h-px bg-white/20 mx-auto mt-6 mb-24" />

  <CollectionGrid />
</section>

      </motion.main>
    </>
  );
}

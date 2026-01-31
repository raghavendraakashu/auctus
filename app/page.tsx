"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useMotionValueEvent,
} from "framer-motion";
import { useRouter } from "next/navigation";

import WatchScroll from "@/components/WatchScroll";
import PageTransition from "@/components/PageTransition";
import { useWatch } from "@/components/WatchContext";

const FRAME_COUNT = 240;

export default function HomePage() {
  /* ───────── STATE ───────── */
  const [enteredCollection, setEnteredCollection] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const router = useRouter();
  const { setFrame } = useWatch();

  /* ───────── FORCE HERO ON REFRESH ───────── */
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    setEnteredCollection(false);
  }, []);

  /* ───────── SCROLL ───────── */
  const { scrollYProgress } = useScroll();

  /* ───────── FRAME (0–239) ───────── */
  const frame = useTransform(scrollYProgress, (v) =>
    Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(v * (FRAME_COUNT - 1))))
  );

  useMotionValueEvent(frame, "change", (v) => {
    setFrame(v); // shared watch frame
  });

  /* ───────── LOGO (0–30) ───────── */
  const logoOpacity = useTransform(frame, [0, 20], [0, 1]);
  const logoY = useTransform(frame, [0, 20], [-10, 0]);

  /* ───────── LEFT TEXT (20–90) ───────── */
  const leftOpacity = useTransform(frame, [20, 40, 90], [0, 1, 0]);
  const leftY = useTransform(frame, [20, 40, 90], [60, 0, -60]);
  const leftBlur = useTransform(frame, [20, 40, 90], [12, 0, 12]);
  const leftFilter = useMotionTemplate`blur(${leftBlur}px)`;

  /* ───────── RIGHT TEXT (90–160) ───────── */
  const rightOpacity = useTransform(frame, [90, 115, 160], [0, 1, 0]);
  const rightY = useTransform(frame, [90, 115, 160], [60, 0, -60]);
  const rightBlur = useTransform(frame, [90, 115, 160], [12, 0, 12]);
  const rightFilter = useMotionTemplate`blur(${rightBlur}px)`;

  /* ───────── CTA (160–220) ───────── */
  const ctaOpacity = useTransform(frame, [160, 190], [0, 1]);
  const ctaY = useTransform(frame, [160, 190], [40, 0]);
  const ctaBlur = useTransform(frame, [160, 190], [10, 0]);
  const ctaFilter = useMotionTemplate`blur(${ctaBlur}px)`;

  return (
    <>
      {/* FADE TO BLACK */}
      <PageTransition show={transitioning} />

      <main className="bg-[#050505] text-white overflow-x-hidden">
        {/* ───────── HERO SCENE ───────── */}
        <div className="relative h-[500vh]">
          {/* WATCH (shared across pages) */}
          <WatchScroll />

          {/* LOGO */}
          <motion.div
            style={{ opacity: logoOpacity, y: logoY }}
            className="fixed top-6 left-6 md:top-8 md:left-10 z-[100]"
          >
            <h1 className="mono tracking-[0.35em]">AUCTUS</h1>
          </motion.div>

          {/* LEFT TEXT */}
          <motion.div
            style={{ opacity: leftOpacity, y: leftY, filter: leftFilter }}
            className="fixed left-8 md:left-16 top-[42%] -translate-y-1/2 z-10 max-w-sm"
          >
            <h2 className="text-3xl font-semibold mb-4">
              Mechanical Perfection.
            </h2>
            <p className="text-white/70 text-sm">
              The watch begins to separate — every component moving with intent.
            </p>
          </motion.div>

          {/* RIGHT TEXT */}
          <motion.div
            style={{ opacity: rightOpacity, y: rightY, filter: rightFilter }}
            className="fixed right-8 md:right-16 top-[42%] -translate-y-1/2 z-10 max-w-sm text-right"
          >
            <h2 className="text-3xl font-semibold mb-4">
              Engineered to the Micron.
            </h2>
            <p className="text-white/70 text-sm">
              Gears, balance wheel, mainspring — horological beauty revealed.
            </p>
          </motion.div>

          {/* CTA */}
          {!enteredCollection && (
            <motion.div
              style={{ opacity: ctaOpacity, y: ctaY, filter: ctaFilter }}
              className="fixed bottom-16 w-full text-center z-10"
            >
              <h2 className="text-xl md:text-2xl font-medium">
                Own Every Second.
              </h2>

              <button
                onClick={() => {
                  setEnteredCollection(true);
                  setTransitioning(true);

                  setTimeout(() => {
                    router.push("/collection");
                  }, 600);
                }}
                className="group mt-6 inline-flex flex-col items-center"
              >
                <span className="text-[11px] tracking-[0.35em] text-white/60 group-hover:text-white transition">
                  EXPLORE THE COLLECTION
                </span>
                <span className="mt-2 h-[1px] w-16 bg-white/40 group-hover:w-24 transition-all duration-300" />
              </button>
            </motion.div>
          )}
        </div>
      </main>
    </>
  );
}

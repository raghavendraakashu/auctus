"use client";

import { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";

const FRAME_COUNT = 240;

let currentFrame = 0;
export const getCurrentFrame = () => currentFrame;

export default function WatchScroll({
  staticFrame,
}: {
  staticFrame?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const readyRef = useRef(false);

  const { scrollYProgress } = useScroll();

  const getFrameSrc = (i: number) =>
    `/frames/frame_${String(i).padStart(3, "0")}_delay-0.04s.jpg`;

  // 1️⃣ Preload frames
  useEffect(() => {
    const images: HTMLImageElement[] = [];
    let loaded = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFrameSrc(i);

      img.onload = () => {
        loaded++;

        // first frame preview
        if (loaded === 1) {
          imagesRef.current = images;
          draw(staticFrame ?? 0);
        }

        // all frames ready
        if (loaded === FRAME_COUNT) {
          readyRef.current = true;
          console.log("✅ All frames loaded");
        }
      };

      images.push(img);
    }
  }, [staticFrame]);

  // 2️⃣ Draw frame
  const draw = (frame: number) => {
    if (!readyRef.current && imagesRef.current.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[frame];
    if (!img) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    canvas.width = vw;
    canvas.height = vh;

    const imgRatio = img.width / img.height;
    const viewRatio = vw / vh;

    let w: number, h: number;

    if (viewRatio > imgRatio) {
      w = vw;
      h = vw / imgRatio;
    } else {
      h = vh;
      w = vh * imgRatio;
    }

    ctx.clearRect(0, 0, vw, vh);
    ctx.drawImage(img, (vw - w) / 2, (vh - h) / 2, w, h);
  };

  // 3️⃣ Scroll → frame (homepage only)
  useEffect(() => {
    if (staticFrame !== undefined) return;

    const unsub = scrollYProgress.on("change", (v) => {
      const frame = Math.min(
        FRAME_COUNT - 1,
        Math.floor(v * (FRAME_COUNT - 1))
      );

      currentFrame = frame;
      draw(frame);
    });

    return () => unsub();
  }, [scrollYProgress, staticFrame]);

  return (
   <canvas
  ref={canvasRef}
  className="fixed inset-0 z-0 pointer-events-none"
/>
  );
}

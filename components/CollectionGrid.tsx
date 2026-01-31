"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { watches } from "@/components/catalogueData";

export default function CollectionGrid() {
  return (
    <section className="relative z-10 px-12 pb-32">

      {/* 3 × 3 GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
        {watches.slice(0, 6).map((watch) => (
          <motion.div
            key={watch.id}
            whileHover="hover"
            initial="rest"
            animate="rest"
            className="group cursor-pointer"
          >
            {/* CARD */}
            <div className="relative rounded-2xl bg-gradient-to-b from-[#141414] to-[#0a0a0a] overflow-hidden shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)]">
              {/* SHINE */}
              <motion.div
                variants={{
                  rest: { x: "-120%" },
                  hover: { x: "120%" },
                }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute inset-0 z-10 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
              />

              {/* IMAGE */}
              <div className="relative aspect-square">
  <Image
    src={watch.image}
    alt={watch.name}
    fill
    sizes="(max-width: 1024px) 50vw, 33vw"
    className="object-cover scale-90 transition-transform duration-700 ease-out group-hover:scale-100"
  />
</div>

            </div>

            {/* TEXT */}
            <div className="mt-6 text-center tracking-wide transition-colors duration-500 group-hover:text-white">

              <p className="text-base font-medium tracking-wide">
  {watch.name}
</p>
              <p className="mt-2 text-[11px] uppercase tracking-widest text-white/30 group-hover:text-white/50">
  {watch.category} &nbsp;·&nbsp; {watch.color}
</p>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

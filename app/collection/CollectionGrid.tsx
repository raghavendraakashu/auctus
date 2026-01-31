"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { watches } from "@/components/catalogueData";

export default function CollectionGrid() {
  return (
    <section className="relative z-10 px-12 pb-32">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
        {watches.map((watch) => (
          <motion.div
            key={watch.id}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="group cursor-pointer"
          >
            {/* CARD */}
            <div className="relative aspect-square bg-[#0b0b0b] rounded-xl overflow-hidden border border-white/5 shadow-lg">
              <Image
                src={watch.image}
                alt={watch.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain transition-transform duration-700 group-hover:scale-110"
              />

              {/* SOFT GLOW */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* TEXT */}
            <div className="mt-6 text-sm tracking-wide">
              <p className="text-white font-medium">
                {watch.name}
              </p>
              <p className="text-white/50 mt-1">
                {watch.category} · {watch.color}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

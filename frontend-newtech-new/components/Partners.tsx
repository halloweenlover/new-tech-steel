"use client";
import legacyCompany from "@/data/legacyCompany.json";
import Image from "next/image";
import { motion } from "framer-motion";

const logos = legacyCompany.partners;

const rows = [
  { offset: 0, direction: "left", duration: 70 },
  { offset: 7, direction: "right", duration: 84 },
  { offset: 14, direction: "left", duration: 63 },
] as const;

function MarqueeRow({ offset, direction, duration }: (typeof rows)[number]) {
  const ordered = [...logos.slice(offset), ...logos.slice(0, offset)];

  return (
    <div className="overflow-hidden">
      <div
        className="partner-track flex w-max gap-4 pr-4"
        style={{
          animation: `partner-scroll ${duration}s linear infinite`,
          animationDirection: direction === "right" ? "reverse" : "normal",
        }}
      >
        {[...ordered, ...ordered].map((src, i) => (
          <div
            key={i}
            aria-hidden={i >= ordered.length}
            className="flex h-[90px] w-40 shrink-0 items-center justify-center rounded-2xl bg-white p-3"
          >
            <Image
              src={src}
              alt={`Partner ${(i % ordered.length) + 1}`}
              width={136}
              height={66}
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Partners() {
  return (
    <section
      className="relative overflow-hidden bg-[#081d36] py-12"
      style={{
        backgroundImage: "radial-gradient(ellipse at top center, #173f70, transparent 75%)",
      }}
    >
      <style>{`
        @keyframes partner-scroll { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @media (prefers-reduced-motion: reduce) {
          .partner-track { animation-play-state: paused !important; }
        }
      `}</style>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center px-6 mb-12">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="text-blue-400 font-bold text-[11px] tracking-[5px] uppercase mb-3"
          >
            Trusted By Industry Leaders
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: -24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="text-[clamp(30px,5vw,50px)] font-black uppercase leading-[0.9] tracking-[-2px] text-white"
          >
            Our Clients &<br />
            <span className="text-blue-400">Partners</span>
          </motion.h2>
          <motion.div
            className="h-1 bg-blue-500 mx-auto mt-4"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: false }}
            transition={{ delay: 0.4, duration: 0.8 }}
          />
        </div>

        {/* 3 Marquee Rows */}
        <div className="flex flex-col gap-5 py-2 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          {rows.map(row => <MarqueeRow key={row.offset} {...row} />)}
        </div>

        {/* Bottom text */}
        <motion.div
          className="text-center mt-10 px-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <p className="text-gray-300 text-sm tracking-wide">
            Join <span className="text-blue-400 font-bold">500+</span> companies who trust us to deliver excellence
          </p>
        </motion.div>
      </div>
    </section>
  );
}
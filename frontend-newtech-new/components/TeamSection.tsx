"use client";

import { useState } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Building2, Factory, Minus, Plus } from "lucide-react";
import legacyCompany from "@/data/legacyCompany.json";

const poster = getImageProps({
  src: "/wp-content/uploads/2024/01/1-1.jpg",
  width: 640,
  height: 427,
  alt: "",
}).props.src;

const stages = [
  {
    title: "Site assessment",
    detail: "We review what you plan to store, how much capacity you need and the space available for delivery and assembly.",
  },
  {
    title: "Storage design",
    detail: "Our engineers plan the tank or silo dimensions, materials and access points around your site layout.",
  },
  {
    title: "Manufacturing",
    detail: "Our Ghaziabad team fabricates the components and checks them against the project drawings before dispatch.",
  },
  {
    title: "On-site installation",
    detail: "We coordinate delivery, assemble the tank or silo on site and inspect the installation with you before handover.",
  },
];

const locations = [
  {
    title: "Noida Office",
    icon: Building2,
    address: "816, 8th Floor, Tower A, IThum Tower, Sector 62, Noida 201309",
  },
  {
    title: "Ghaziabad Factory",
    icon: Factory,
    address: "G 482–483, Phase II, MG Road, Masuri, Ghaziabad 201015",
  },
];

export default function TeamSection() {
  const [openStep, setOpenStep] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="work-heading" className="bg-slate-50 py-14 text-[#0B2545] lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 lg:mb-10">
          <div>
            <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-blue-600">
              <span className="h-0.5 w-9 bg-blue-600" /> How we work
            </p>
            <h2 id="work-heading" className="text-balance text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              From design <span className="inline-block text-blue-600">to installation</span>
            </h2>
          </div>
          <Link href="/contact/" className="group inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700">
            Discuss your project
            <ArrowUpRight aria-hidden="true" size={18} className="motion-safe:transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12"
        >
          <div className="min-w-0 overflow-hidden rounded-2xl bg-[#0B2545] text-white shadow-lg shadow-blue-950/10">
            <video
              controls
              playsInline
              preload="none"
              aria-label="NewTech Steels project video"
              poster={poster}
              src={legacyCompany.additionalVideo}
              className="block aspect-video w-full bg-black object-contain"
            />
            <div className="grid divide-y divide-white/15 px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-0 sm:py-6">
              {locations.map(({ title, icon: Icon, address }) => (
                <div key={title} className="py-5 sm:px-6 sm:py-0">
                  <h3 className="flex items-center gap-2 font-bold">
                    <Icon size={19} aria-hidden="true" className="text-blue-400" /> {title}
                  </h3>
                  <address className="mt-2 text-sm not-italic leading-6 text-slate-300">{address}</address>
                </div>
              ))}
            </div>
          </div>

          <ol className="divide-y divide-slate-200 border-y border-slate-200">
            {stages.map(({ title, detail }, index) => {
              const open = openStep === index;
              const ToggleIcon = open ? Minus : Plus;
              return (
                <li key={title}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`work-step-${index}`}
                      onClick={() => setOpenStep(open ? null : index)}
                      className="flex w-full items-center gap-4 py-5 text-left hover:text-blue-600 sm:py-6"
                    >
                      <span className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold ${open ? "bg-blue-600 text-white" : "bg-blue-100 text-blue-700"}`}>
                        0{index + 1}
                      </span>
                      <span className="flex-1 text-lg font-bold tracking-tight sm:text-xl">{title}</span>
                      <ToggleIcon size={20} aria-hidden="true" className="shrink-0 text-blue-600" />
                    </button>
                  </h3>
                  <div
                    id={`work-step-${index}`}
                    aria-hidden={!open}
                    className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pl-14 text-sm leading-6 text-slate-600 sm:pr-6 sm:text-base sm:leading-7">{detail}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}

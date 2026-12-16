import { findLegacyRecord, getLegacySeo } from "@/data/legacyContent";
import Image from "next/image";
import { getSeoMetadataByPath } from "@/lib/seo";

const factoryGallery = [
  {
    id: "01",
    name: "Zinc Aluminium Water Tanks",
    location: "Ghaziabad, Uttar Pradesh",
    image: "/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-24-at-12.28.00_efa759b3-1004x1024.jpg",
    accent: "from-blue-500 via-blue-400 to-blue-200",
    summary:
      "Bolted panel tanks designed for dependable water storage across industrial and infrastructure applications.",
    focus: ["Customised capacity", "Corrosion-resistant materials", "Professional installation"],
  },
  {
    id: "02",
    name: "Overhead Water Tanks",
    location: "NewTech Steels Storage Solutions",
    image: "/wp-content/uploads/2025/05/4-3.jpg",
    accent: "from-blue-400 via-blue-400 to-slate-200",
    summary:
      "Elevated storage systems planned around site conditions, capacity requirements and water supply needs.",
    focus: ["Site-specific planning", "Water supply storage", "Turnkey execution"],
  },
  {
    id: "03",
    name: "Industrial Fire Water Tanks",
    location: "Fire Protection Applications",
    image: "/wp-content/uploads/2025/05/Industrial-Fire-Water-Tank-post-1004x1024.webp",
    accent: "from-blue-500 via-blue-400 to-zinc-200",
    summary:
      "Dedicated storage solutions planned to support fire protection systems at industrial and commercial sites.",
    focus: ["Fire water storage", "Project-specific design", "Quality assurance"],
  },
  {
    id: "04",
    name: "Liquid Storage Tanks",
    location: "Industrial Process Applications",
    image: "/wp-content/uploads/2023/05/WhatsApp-Image-2023-05-09-at-12.21.47-PM.jpeg",
    accent: "from-blue-300 via-blue-400 to-stone-200",
    summary:
      "Configurable storage systems for treated water and suitable industrial liquid applications.",
    focus: ["ETP and STP", "RO and DM water", "Custom configurations"],
  },
  {
    id: "05",
    name: "Grain Storage Silos",
    location: "Agricultural Storage Applications",
    image: "/wp-content/uploads/2023/05/hopper_bottom_silos.jpg",
    accent: "from-blue-500 via-blue-300 to-white",
    summary:
      "Silo storage systems designed to serve short-term and long-term grain storage requirements.",
    focus: ["Bulk material storage", "Hopper and flat bottom", "Capacity planned to order"],
  },
];

const gallery = findLegacyRecord("/gallery/");
const photoStrip = [...(gallery?.content.matchAll(/(?:<a\b[^>]*>\s*)?<img\b[^>]*>/g) || [])]
  .map(([tag]) => ({
    src: tag.match(/\bsrc="([^"]+)"/)?.[1] || "",
    alt: tag.match(/\balt="([^"]*)"/)?.[1] || "",
    href: tag.match(/\bhref="([^"]*)"/)?.[1] || "",
  })).filter((image) => image.src);


export async function generateMetadata() {
  return getLegacySeo("/gallery/") || getSeoMetadataByPath("/gallery", {
    title: "Gallery | NewTech Steels",
    description: "Explore NewTech Steels storage tank and silo solutions.",
  });
}

export default function GalleryPage() {
  return (
    <main className="bg-[#0B2545] text-white overflow-hidden">
      <section className="relative isolate min-h-[88vh] flex items-end">
        <Image
          src="/wp-content/uploads/2024/02/DPS-Tank.jpg"
          alt="NewTech Steels storage tank installation"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.28),transparent_35%),linear-gradient(180deg,rgba(0,0,0,0.25),rgba(0,0,0,0.88))]" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-4xl">
            <p className="text-[11px] uppercase tracking-[0.45em] text-blue-300 mb-5 font-black">
              Factory Gallery
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.9] tracking-tight">
              Engineered Storage.
              <br />
              Built For Your Project.
            </h1>
            <p className="mt-6 max-w-2xl text-sm md:text-lg text-white/75 leading-relaxed">
              Explore NewTech Steels storage tank and silo solutions for water, industrial liquid, fire protection and grain storage applications.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl">
            {[
              { label: "Product Range", value: "Tanks & Silos" },
              { label: "Project Support", value: "Design to Installation" },
              { label: "Built For", value: "Your Storage Needs" },
            ].map((item) => (
              <div
                key={item.label}
                className="border border-white/10 bg-white/5 backdrop-blur-md px-5 py-5"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/55 font-bold">
                  {item.label}
                </p>
                <p className="mt-3 text-xl md:text-2xl font-black uppercase text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 py-20 md:py-28">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(249,115,22,0.08),transparent_30%,transparent_70%,rgba(255,255,255,0.02))]" />
        <div className="relative max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
            <div className="max-w-2xl">
              <p className="text-[10px] uppercase tracking-[0.4em] text-blue-300 font-black mb-4">
                Storage Solutions
              </p>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
                Designed For Different Applications
              </h2>
            </div>
            <p className="max-w-xl text-sm text-white/60 leading-relaxed">
              NewTech Steels offers customised storage solutions for industrial, commercial and infrastructure projects.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {factoryGallery.map((factory, index) => (
              <article
                key={factory.id}
                className={`group relative overflow-hidden border border-white/10 bg-[#0b0b0b] ${
                  index === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${factory.accent}`} />
                <div className={`grid ${index === 0 ? "lg:grid-cols-[1.3fr_0.9fr]" : "md:grid-cols-[1.1fr_0.9fr]"} gap-0`}>
        <div className="relative min-h-[320px] md:min-h-[380px]">
                <img
                  src={factory.image}
                      alt={`${factory.name} gallery image`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
                    <div className="absolute left-6 bottom-6">
                      <p className="text-6xl md:text-8xl font-black text-white/20 leading-none">
                        {factory.id}
                      </p>
                    </div>
                  </div>

                  <div className="p-7 md:p-9 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.35em] text-blue-300 font-black">
                        {factory.location}
                      </p>
                      <h3 className="mt-4 text-2xl md:text-4xl font-black uppercase tracking-tight">
                        {factory.name}
                      </h3>
                      <p className="mt-5 text-sm md:text-base text-white/68 leading-relaxed">
                        {factory.summary}
                      </p>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-3">
                      {factory.focus.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-3 border border-white/8 bg-white/[0.03] px-4 py-3"
                        >
                          <span className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${factory.accent}`} />
                          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-white/82">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-blue-300 font-black mb-4">
                Detail Frames
              </p>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
                Inside The Production Atmosphere
              </h2>
            </div>
            <p className="max-w-xl text-sm text-white/60 leading-relaxed">
              A tighter sequence of factory moments, built to show scale, surfaces,
              movement, and the industrial character behind your operation.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
            {photoStrip.map((image, index) => (
              <a
                href={image.href || image.src}
                key={`${image.src}-${index}`}
                className={`relative overflow-hidden border border-white/10 bg-white/5 ${
                  index === 0 || index === 5 ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <Image
                  fill
                  sizes="(max-width: 767px) 50vw, 33vw"
                  src={image.href || image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

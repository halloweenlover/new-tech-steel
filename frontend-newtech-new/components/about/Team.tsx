import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaBuilding, FaIndustry } from "react-icons/fa";

const locations = [
  {
    title: "Ghaziabad Factory",
    address: "G 482–483, Phase II, MG Road, Masuri, Ghaziabad, Uttar Pradesh 201015",
    icon: FaIndustry,
  },
  {
    title: "Noida Office",
    address: "816, 8th Floor, Tower A, IThum Tower, Sector 62, Noida, Uttar Pradesh 201309",
    icon: FaBuilding,
  },
];

export default function Team() {
  return (
    <section aria-labelledby="team-heading" className="bg-slate-50 px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-blue-600">
              <span className="h-0.5 w-9 bg-blue-600" /> NewTech Steels
            </p>
            <h2 id="team-heading" className="text-3xl font-black uppercase tracking-tight text-[#0B2545] sm:text-4xl lg:text-5xl">
              Our Team <span className="text-blue-600">&amp; Facilities</span>
            </h2>
          </div>
          <Link href="/exhibition-events/" className="group inline-flex items-center gap-3 text-sm font-bold text-blue-700 hover:text-blue-900">
            View exhibition photos
            <FaArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid overflow-hidden rounded-2xl bg-[#0B2545] shadow-xl shadow-slate-900/10 lg:grid-cols-[1.3fr_1fr]">
          <figure className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[480px]">
            <Image
              src="/wp-content/uploads/2024/04/20240301_131206-Medium.jpg"
              alt="NewTech Steels team at the company exhibition booth beside a steel storage tank"
              fill
              sizes="(min-width: 1344px) 724px, (min-width: 1024px) 56vw, 100vw"
              className="object-cover"
            />
          </figure>

          <div className="flex flex-col justify-center px-6 py-8 text-white sm:px-10 sm:py-10 xl:px-14">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Our locations</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Talk to our Noida team about your storage needs or arrange a visit to our manufacturing facility in Ghaziabad.
            </p>
            <ul className="my-7 divide-y divide-white/15 border-y border-white/15">
              {locations.map(({ title, address, icon: Icon }) => (
                <li key={title} className="flex gap-4 py-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-500/20 text-blue-300">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="text-lg font-bold">{title}</h4>
                    <address className="mt-1 text-sm not-italic leading-6 text-slate-300">{address}</address>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/contact/" className="inline-flex items-center justify-center gap-4 self-start rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-bold transition-colors hover:bg-blue-700">
              Request a factory visit <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

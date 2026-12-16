import Image from "next/image";
import Link from "next/link";

interface AboutHeroProps {
  title: string;
  subtitle: string;
  imagePath: string;
}

export default function AboutHero({ title, subtitle, imagePath }: AboutHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b2545] text-white">
      <div className="mx-auto max-w-7xl px-6 pt-28 sm:px-10 md:pb-20 md:pt-40 lg:pb-24 lg:pt-52">
        <div className="md:w-1/2">
          <nav aria-label="Breadcrumb" className="mb-5 flex gap-3 text-xs font-semibold uppercase tracking-widest">
            <Link href="/" className="hover:text-blue-300">Home</Link>
            <span aria-hidden="true" className="text-blue-400">/</span>
            <span aria-current="page" className="text-blue-200">About Us</span>
          </nav>
          <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <div className="my-5 h-1 w-16 bg-blue-500" />
          <p className="max-w-md text-base leading-relaxed text-slate-100 lg:text-xl">{subtitle}</p>
        </div>
      </div>
      <div className="relative -z-10 aspect-[3/2] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[60%]">
        <Image
          src={imagePath}
          alt="Three NewTech Steels storage tanks at an industrial site"
          fill
          priority
          sizes="(min-width: 768px) 60vw, 100vw"
          className="object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b2545] via-transparent to-transparent md:bg-gradient-to-r md:via-[#0b2545]/25" />
        <div className="absolute inset-x-0 top-0 hidden h-40 bg-gradient-to-b from-[#0b2545]/95 to-transparent md:block lg:h-56" />
      </div>
    </section>
  );
}

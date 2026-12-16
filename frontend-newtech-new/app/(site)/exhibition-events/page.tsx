import Image from "next/image";

export const metadata = { title: "Exhibition & Events | NewTech Steels" };

const photos = [
  "04/20240301_131206-Medium.jpg",
  "05/2.jpg",
  "04/20240301_160042-Medium.jpg",
  "05/1.jpg",
  "05/3.jpg",
  "04/20240228_153249-Medium.jpg",
];

export default function ExhibitionEventsPage() {
  return (
    <main className="min-h-screen bg-[#0B2545] px-6 pb-20 pt-32 text-white lg:pt-52">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-10 text-4xl font-black tracking-tight md:text-6xl">
          Exhibition <span className="text-blue-400">&amp;</span> Events
        </h1>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((file, index) => {
            const src = `/wp-content/uploads/2024/${file}`;
            return (
              <a key={file} href={src} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white/5">
                <Image
                  src={src}
                  alt={`NewTech Steels exhibition photo ${index + 1}`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 420px"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </a>
            );
          })}
        </div>
      </div>
    </main>
  );
}

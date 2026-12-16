"use client";
import Image from "next/image";
import legacyCompany from "@/data/legacyCompany.json";
import { motion, Variants } from "framer-motion";

const projectPhotos = [
  { src: "/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-24-at-12.28.00_efa759b3-1004x1024.jpg", label: "Zinc Aluminium Water Tank", width: 1004, height: 1024 },
  { src: "/wp-content/uploads/2025/05/4-3.jpg", label: "Overhead Water Tank", width: 695, height: 709 },
  { src: "/wp-content/uploads/2023/05/WhatsApp-Image-2023-05-09-at-12.21.47-PM.jpeg", label: "Liquid Storage Tank", width: 612, height: 408 },
  { src: "/wp-content/uploads/2023/05/hopper_bottom_silos.jpg", label: "Grain Storage Silo", width: 852, height: 568 },
];

const AboutSection = () => {
  const slideFromLeft: Variants = {
    hidden: { opacity: 0, x: -80 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const slideFromRight: Variants = {
    hidden: { opacity: 0, x: 80 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="pt-10 pb-5 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-start">

          {/* Left Side: Heading Section */}
          <div className="lg:w-1/3">
            <motion.p
              variants={slideFromLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.8 }}
              className="text-blue-500 font-bold text-xs tracking-[3px] uppercase mb-4"
            >
              About Us
            </motion.p>

            <motion.h2
              variants={slideFromRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.8 }}
              className="text-3xl md:text-3xl font-black uppercase leading-tight tracking-tighter text-black"
            >
              Greetings From <br /> <span className="text-3xl md:text-2xl" >NewTech Steels </span> <br />
              <span className="text-blue-500 text-2xl md:text-3xl"> Engineered Storage Solutions</span>
            </motion.h2>

            <motion.div
              className="w-20 h-1 bg-blue-500 mt-6"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>

          {/* Right Side: Description Section */}
          <motion.div
            className="lg:w-2/3"
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.8 }}
          >
            <p className="text-gray-500 font-bold text-sm leading-relaxed mb-6 uppercase tracking-wider italic border-l-4 border-blue-500 pl-4">
  {legacyCompany.intro[0]}
</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-400 text-[13px] leading-7 font-medium">
              <div className="space-y-4">
                <p>
                 {legacyCompany.intro[1]}
                </p>
              </div>
              <div className="space-y-4">
                <p dangerouslySetInnerHTML={{ __html: legacyCompany.linkedIntro }} />
              </div>
            </div>

            {/* Stats Section */}
            {/* <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12 border-t border-gray-100 pt-8">
              <div>
                <h3 className="text-3xl font-black text-black">6+</h3>
                <p className="text-blue-500 text-[10px] uppercase tracking-widest font-bold">Years of Team Experience</p>
              </div>
              <div>
                <h3 className="text-3xl font-black text-black">36K</h3>
                <p className="text-blue-500 text-[10px] uppercase tracking-widest font-bold">Sq. Ft. Factory</p>
              </div>
              <div className="col-span-2 md:col-span-1">
                <h3 className="text-3xl font-black text-black">100%</h3>
                <p className="text-blue-500 text-[10px] uppercase tracking-widest font-bold">Quality Assured</p>
              </div>
            </div> */}
          </motion.div>
        </div>

        {/* Image Section */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 relative"
        >
          <div className="grid gap-3 lg:grid-cols-[1.28fr_1fr]">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-slate-100 lg:aspect-auto">
              <Image
                src="/wp-content/uploads/2025/06/IMG_1573.webp"
                alt="Three NewTech Steels storage tanks installed side by side"
                fill
                sizes="(min-width: 1280px) 750px, (min-width: 1024px) 60vw, 100vw"
                className="object-contain"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {projectPhotos.map(({ src, label, width, height }) => (
                <Image
                  key={src}
                  src={src}
                  alt={label}
                  width={width}
                  height={height}
                  sizes="(min-width: 1280px) 240px, (min-width: 1024px) 20vw, 50vw"
                  className="h-auto w-full rounded-lg"
                />
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-col overflow-hidden rounded-xl text-white sm:flex-row">
            <h4 className="flex flex-1 items-center bg-blue-600 px-6 py-5 text-xl font-black uppercase leading-tight md:text-2xl">
              Engineering in Every Tank.
            </h4>
            <div className="bg-[#0B2545] px-6 py-4 sm:text-right">
              <p className="text-xs uppercase tracking-widest">NewTech Steels</p>
              <p className="text-xl font-black text-blue-400">BUILT TO LAST</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutSection;

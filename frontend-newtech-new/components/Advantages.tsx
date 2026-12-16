"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    text: "Fine finished tank quality is top-notch and the service was exceptional.",
    author: "Sushant Rai",
  },
  {
    text: "Best supply and service of water tanks. Timely delivery, professional and supportive staff, and excellent tank quality.",
    author: "Deepak Sharma",
  },
  {
    text: "Highly technical team with a smooth installation experience.",
    author: "Akhilesh Shah",
  },
  {
    text: "We have installed multiple tanks over the last two years and are very happy with the service and installation.",
    author: "Vikas Kamboj",
  }
];

export default function AdvantagesSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full bg-white overflow-hidden">
      {/* --- TOP SECTION: Cards --- */}
      {/* Desktop style wahi rakha hai (inset-y classes ke sath), Mobile ke liye stack kiya hai */}
      <div className="max-w-7xl mx-auto px-6 pb-12 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-4 relative z-20">
        
        {/* Left Card */}
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative h-[450px] md:inset-y-64 rounded-2xl group overflow-hidden"
        >
          <Image src="/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-24-at-12.28.00_efa759b3-1004x1024.jpg" alt="NewTech Steels zinc aluminium tank" fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
          
        </motion.div>

        {/* Middle Card */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="relative h-[450px] md:inset-y-44 rounded-2xl group overflow-hidden"
        >
          <Image src="/wp-content/uploads/2025/05/4-3.jpg" alt="NewTech Steels overhead water tank" fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
          
        </motion.div>

        {/* Right Card */}
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative h-[450px] group rounded-2xl md:inset-y-28 overflow-hidden"
        >
          <Image src="/wp-content/uploads/2025/05/Industrial-Fire-Water-Tank-post-1004x1024.webp" alt="NewTech Steels fire water tank" fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
       
        </motion.div>
      </div>

      {/* --- MIDDLE SECTION: Testimonials --- */}
      <div className="relative w-full min-h-[500px] lg:h-[800px] pt-24 flex justify-center lg:justify-end items-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <Image src="/wp-content/uploads/2024/02/DPS-Tank.jpg" alt="NewTech Steels installed tank" fill className="object-cover" />
          <div className="absolute inset-0 bg-blue-500/50 mix-blend-multiply"></div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}     
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-10 w-full lg:w-1/2 p-8 md:p-12 lg:p-24 text-white"
        >
          <span className="text-8xl font-serif opacity-30 leading-none">“</span>
          <p className="text-[15px] uppercase font-bold tracking-[4px] mb-4 -mt-6">Testimonials</p>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter mb-8 leading-tight">
            What Our <br /> Clients Say
          </h2>
          
          <div className="min-h-[160px]"> 
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <p className="italic text-lg leading-relaxed mb-6 opacity-90 max-w-md">
                  "{testimonials[current].text}"
                </p>
                <p className="font-bold text-sm uppercase tracking-widest text-white/80">
                  — {testimonials[current].author}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${current === index ? "bg-white w-8" : "bg-white/40"}`}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* --- BOTTOM SECTION: Black Overlap --- */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-30 bg-[#0B2545] text-white w-full lg:w-[52%] py-6 px-8 md:px-6 lg:pl-16 mt-[-50px] lg:mt-[-350px]"
      >
        <p className="text-gray-500 font-bold text-[10px] tracking-[4px] uppercase mb-4">Advantages</p>
        <h2 className="text-2xl lg:text-4xl font-black uppercase tracking-tighter mb-8 leading-tight">
          Working on <br /> Exclusive Projects
        </h2>
        
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: 64 }}
          viewport={{ once: false }}
          transition={{ duration: 1, delay: 0.5 }}
          className="h-1 bg-blue-500 mb-8"
        ></motion.div>
        
        <p className="text-gray-500 text-xs leading-6 max-w-sm mb-2">
          Designing sustainable, high-performance buildings requires an integration of architectural and engineered systems into a balanced design.
        </p>
      </motion.div>
    </section>
  );
}

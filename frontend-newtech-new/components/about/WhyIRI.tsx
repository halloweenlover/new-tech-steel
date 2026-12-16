"use client";
import legacyCompany from "@/data/legacyCompany.json";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const whyPoints = [
  legacyCompany.technology[1],
  "Zinc aluminium tanks for dependable water storage.",
  "Solutions for potable, fire, raw and treated water applications.",
  "Storage systems for industrial liquid applications.",
  "ETP and STP tank solutions for water management projects.",
  "Experienced engineering and installation teams.",
  "Quality checks throughout fabrication and installation.",
  "Responsive support through project execution.",
  "Coordinated delivery to support customer timelines."
];

const WhyIRI = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          
          {/* Right Side: Showcase Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <div className="relative rounded-sm overflow-hidden shadow-2xl">
              <Image 
                src="/wp-content/uploads/2025/05/Industrial-Fire-Water-Tank-post-1004x1024.webp"
                alt="NewTech Steels fire water storage tank"
                width={600}
                height={700}
                className="object-cover w-full h-auto"
              />
            </div>
          </motion.div>

          {/* Left Side: Animated List */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-4">
                 <div className="w-8 h-[2px] bg-blue-500" />
                 <span className="text-blue-500 font-bold text-xs tracking-widest uppercase">
                   Consistency Meets Deadline
                 </span>
              </div>
              <h2 className="text-4xl font-black text-black uppercase mb-4 tracking-tighter">
                Our Technology
              </h2>
              <p className="text-gray-800 font-bold text-lg mb-8">
                {legacyCompany.technology[0]}
              </p>
            </motion.div>

            <div className="space-y-4">
              {whyPoints.map((point, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 group"
                >
                  <FaCheckCircle className="text-blue-500 mt-1 shrink-0 group-hover:scale-125 transition-transform" />
                  <p className="text-gray-600 font-medium text-sm leading-relaxed">{point}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyIRI;

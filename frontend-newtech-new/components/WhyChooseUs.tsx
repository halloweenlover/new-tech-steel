"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaCogs, FaAward, FaMicrochip, FaSmile } from "react-icons/fa";

const features = [
  {
    title: "Unmatched Expertise",
    desc: "Our team brings practical experience in designing, manufacturing and installing engineered storage tanks.",
    icon: <FaGraduationCap />,
    delay: 0.1
  },
  {
    title: "Reliable Performance",
    desc: "Tanks are configured around your application, capacity and site requirements for dependable long-term storage.",
    icon: <FaCogs />,
    delay: 0.2
  },
  {
    title: "Superior Quality",
    desc: "Quality checks throughout fabrication help ensure every project meets its specified requirements.",
    icon: <FaAward />,
    delay: 0.3
  },
  {
    title: "Customised Solutions",
    desc: "From water storage to ETP and STP applications, solutions are tailored to the demands of each project.",
    icon: <FaMicrochip />,
    delay: 0.4
  },
  {
    title: "Customer Satisfaction",
    desc: "Our project teams coordinate engineering, delivery and on-site installation to support customer timelines.",
    icon: <FaSmile />,
    delay: 0.5
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-12 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-end justify-between mb-10 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <p className="text-blue-500 font-bold text-[10px] tracking-[4px] uppercase mb-4">Core Values</p>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
              Why <span className="text-blue-500">Choose</span> Us?
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            className="hidden lg:block w-24 h-24 border-b-2 border-r-2 border-blue-500 opacity-30"
          />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: item.delay }}
              className="group relative p-10 bg-[#12395F] border border-white/5 hover:border-blue-500/50 transition-all duration-500"
            >
              {/* Animated Icon Container */}
              <div className="w-16 h-16 bg-[#1B446A] flex items-center justify-center text-blue-500 text-3xl mb-8 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 transform group-hover:rotate-[360deg]">
                {item.icon}
              </div>

              <h3 className="text-xl font-black uppercase tracking-tight mb-4 group-hover:text-blue-500 transition-colors">
                {item.title}
              </h3>
              
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                {item.desc}
              </p>

              {/* Decorative Corner Element */}
              <div className="absolute top-0 right-0 w-0 h-0 border-t-2 border-r-2 border-blue-500 opacity-0 group-hover:opacity-100 group-hover:w-8 group-hover:h-8 transition-all duration-500" />
            </motion.div>
          ))}
          
          {/* Static CTA Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            className="flex flex-col items-center justify-center p-10 bg-blue-500 text-center"
          >
            <h3 className="text-2xl font-black uppercase tracking-tight mb-4 text-white">
              Ready to <br /> Start?
            </h3>
              <p className="text-white/80 text-xs mb-8">Get in touch for custom water tank and storage solutions.</p>
            <button className="bg-white text-black px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-[#0B2545] hover:text-white transition-all">
              Contact Now
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

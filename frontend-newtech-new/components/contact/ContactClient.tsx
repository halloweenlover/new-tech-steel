"use client";
import Link from "next/link";
import legacyCompany from "@/data/legacyCompany.json";
import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaIndustry, FaPaperPlane, FaBuilding, FaGlobe } from "react-icons/fa";
import Image from "next/image";
import api from "@/lib/axios";
import Captcha from "@/components/Captcha";
import { verifyCaptchaToken } from "@/lib/verifyCaptcha";

// --- EXISTING ANIMATIONS ---
const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -100, rotate: -5 },
  visible: { opacity: 1, x: 0, rotate: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 100, rotate: 5 },
  visible: { opacity: 1, x: 0, rotate: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 50, rotateX: -15 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0, 
    rotateX: 0, 
    transition: { type: "spring", stiffness: 100, damping: 12, duration: 0.8 } 
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const plants = [
  { id: "01", name: "NewTech Steels Factory", address: "G 482–483, Phase II, MG Road, Masuri, Ghaziabad 201015", phone: "+91 92050 66671", img: legacyCompany.factoryImage },
  { id: "02", name: "NewTech Steels Office", address: "8th Floor, Tower A, IThum Tower, 816, Sector 62, Noida, U.P. 201309", phone: "+91 92050 66656", img: "/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-24-at-12.28.00_efa759b3-1004x1024.jpg" },
];

export default function ContactClient() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    location: "",
    interest: "",
    quantity: "",
    message: "",
  });
  const [submitState, setSubmitState] = useState<"idle" | "saving" | "success" | "error">("idle");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaError, setCaptchaError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!captchaToken) {
      setCaptchaError("Please complete the captcha.");
      return;
    }

    setSubmitState("saving");
    setCaptchaError("");

    try {
      const captchaVerified = await verifyCaptchaToken(captchaToken);
      if (!captchaVerified) {
        setCaptchaToken(null);
        setCaptchaError("Captcha verification failed. Please try again.");
        setSubmitState("error");
        return;
      }

      await api.post("/enquiries", {
        name: form.name,
        phone: form.phone,
        email: form.email,
        message: `Company: ${form.company} | Location: ${form.location} | Qty: ${form.quantity} | Note: ${form.message}`,
        sourceType: "contact",
        formName: "Detailed Inquiry",
        metadata: {
          interest: form.interest,
          company: form.company,
          location: form.location,
          quantity: form.quantity
        },
      });

      setForm({ name: "", phone: "", email: "", company: "", location: "", interest: "", quantity: "", message: "" });
      setCaptchaToken(null);
      setSubmitState("success");
    } catch {
      setSubmitState("error");
    }
  }

  return (
    <main className="bg-white overflow-hidden text-sm md:text-base font-sans">
      
      {/* --- HERO SECTION WITH VIDEO --- */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center text-white overflow-hidden">
        <video poster={legacyCompany.aboutImage}
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover grayscale-[40%]"
        >
          <source src={legacyCompany.contactVideo} type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 z-10 bg-[#0B2545]/60" /> 
        <div className="absolute inset-0 z-20 bg-blue-500/10 skew-y-3 origin-right transform scale-110" />

        <div className="max-w-6xl mx-auto px-6 relative z-30">
          <motion.div
            initial={{ opacity: 0, y: 50, skewX: -10 }}
            animate={{ opacity: 1, y: 0, skewX: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-blue-500 font-bold text-[10px] tracking-[6px] uppercase mb-4 underline underline-offset-8">
              World Class Manufacturing
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
              Get In <span className="text-blue-500">Touch</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* --- SPLIT SECTION: Form vs Map --- */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: false, amount: 0.2 }} 
          variants={slideFromLeft}
          className="bg-[#12395F] p-10 md:p-16 lg:p-20 text-white relative"
        >
          <div className="absolute top-0 left-0 w-full h-1.5 bg-blue-500" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-4 leading-tight">
            Detailed <span className="text-blue-500">Inquiry</span>
          </h2>
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-8 font-bold">{legacyCompany.contactIntro}</p>
          
          <form className="space-y-6 lg:space-y-8" onSubmit={handleSubmit}>
            {/* Row 1: Name & Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              <div className="relative group">
                <input type="text" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} className="w-full bg-transparent border-b border-white/20 p-3 outline-none focus:border-blue-500 transition-all peer" placeholder=" " required />
                <label className="absolute left-0 top-3 text-gray-400 transition-all peer-focus:-top-4 peer-focus:text-blue-500 peer-focus:text-[10px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-blue-500 peer-[:not(:placeholder-shown)]:text-[10px] uppercase font-bold tracking-widest">Your Name *</label>
              </div>
              <div className="relative group">
                <input type="tel" value={form.phone} onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))} className="w-full bg-transparent border-b border-white/20 p-3 outline-none focus:border-blue-500 transition-all peer" placeholder=" " required />
                <label className="absolute left-0 top-3 text-gray-400 transition-all peer-focus:-top-4 peer-focus:text-blue-500 peer-focus:text-[10px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-blue-500 peer-[:not(:placeholder-shown)]:text-[10px] uppercase font-bold tracking-widest">Phone Number *</label>
              </div>
            </div>

            {/* Row 2: Email & Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              <div className="relative group">
                <input type="email" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} className="w-full bg-transparent border-b border-white/20 p-3 outline-none focus:border-blue-500 transition-all peer" placeholder=" " required />
                <label className="absolute left-0 top-3 text-gray-400 transition-all peer-focus:-top-4 peer-focus:text-blue-500 peer-focus:text-[10px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-blue-500 peer-[:not(:placeholder-shown)]:text-[10px] uppercase font-bold tracking-widest">Email Address *</label>
              </div>
              <div className="relative group">
                <input type="text" value={form.company} onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))} className="w-full bg-transparent border-b border-white/20 p-3 outline-none focus:border-blue-500 transition-all peer" placeholder=" " />
                <label className="absolute left-0 top-3 text-gray-400 transition-all peer-focus:-top-4 peer-focus:text-blue-500 peer-focus:text-[10px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-blue-500 peer-[:not(:placeholder-shown)]:text-[10px] uppercase font-bold tracking-widest">Company Name</label>
              </div>
            </div>

            {/* Row 3: Product Interest & Quantity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                <div className="relative group">
                <select value={form.interest} onChange={(event) => setForm((current) => ({ ...current, interest: event.target.value }))} className="w-full bg-transparent border-b border-white/20 p-3 outline-none focus:border-blue-500 transition-all peer appearance-none text-gray-400 focus:text-white cursor-pointer" required>
                    <option value="" disabled className="bg-[#12395F]">Interested In?</option>
                    <option value="zinc-aluminium-tank" className="bg-[#12395F]">Zinc Aluminium Water Tank</option>
                    <option value="liquid-storage" className="bg-[#12395F]">Liquid Storage Tank</option>
                    <option value="grain-silo" className="bg-[#12395F]">Grain Storage Silo</option>
                    <option value="other" className="bg-[#12395F]">Other Storage Solution</option>
                </select>
                <div className="absolute right-2 top-4 pointer-events-none text-blue-500">▼</div>
                </div>
                <div className="relative group">
                <input type="text" value={form.quantity} onChange={(event) => setForm((current) => ({ ...current, quantity: event.target.value }))} className="w-full bg-transparent border-b border-white/20 p-3 outline-none focus:border-blue-500 transition-all peer" placeholder=" " />
                <label className="absolute left-0 top-3 text-gray-400 transition-all peer-focus:-top-4 peer-focus:text-blue-500 peer-focus:text-[10px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-blue-500 peer-[:not(:placeholder-shown)]:text-[10px] uppercase font-bold tracking-widest">Est. Quantity</label>
                </div>
            </div>

            {/* Row 4: Location */}
            <div className="relative group">
              <input type="text" value={form.location} onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))} className="w-full bg-transparent border-b border-white/20 p-3 outline-none focus:border-blue-500 transition-all peer" placeholder=" " />
              <label className="absolute left-0 top-3 text-gray-400 transition-all peer-focus:-top-4 peer-focus:text-blue-500 peer-focus:text-[10px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-blue-500 peer-[:not(:placeholder-shown)]:text-[10px] uppercase font-bold tracking-widest">City / State / Country</label>
            </div>

            <div className="relative group">
              <textarea rows={2} value={form.message} onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))} className="w-full bg-transparent border-b border-white/20 p-3 outline-none focus:border-blue-500 transition-all peer resize-none" placeholder=" " />
              <label className="absolute left-0 top-3 text-gray-400 transition-all peer-focus:-top-4 peer-focus:text-blue-500 peer-focus:text-[10px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-blue-500 peer-[:not(:placeholder-shown)]:text-[10px] uppercase font-bold tracking-widest">Specific Specifications or Notes</label>
            </div>

            <Captcha error={captchaError} onChange={(token) => {
              setCaptchaToken(token);
              if (token) setCaptchaError("");
            }} />

            <div className="grid grid-cols-1 gap-3">
              <button type="submit" disabled={submitState === "saving"} className="w-full py-4 md:py-5 bg-blue-500 font-black uppercase tracking-[3px] text-sm hover:bg-white hover:text-black transition-all duration-500 flex items-center justify-center gap-4 group disabled:opacity-70 disabled:cursor-not-allowed">
                Send Detailed Request <FaPaperPlane className="group-hover:translate-x-2 transition-transform" />
              </button>
              <Link href="/products/" className="w-full py-4 md:py-5 border border-blue-500 text-blue-500 font-black uppercase tracking-[3px] text-sm hover:bg-blue-500 hover:text-white transition-all duration-500 text-center">
                View Products
              </Link>
            </div>
            {submitState === "success" ? (
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
                Inquiry submitted successfully.
              </p>
            ) : null}
            {submitState === "error" ? (
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
                Submission failed. Please try again.
              </p>
            ) : null}
          </form>
        </motion.div>

        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: false, amount: 0.2 }} 
          variants={slideFromRight}
          className="h-[400px] lg:h-auto bg-gray-900 relative"
        >
          <iframe 
            src="https://www.google.com/maps?q=IThum+Tower+Sector+62+Noida&output=embed"
            className="w-full h-full border-0 "
            allowFullScreen={true}
            title="NewTech Steels Location Map"
          />
        </motion.div>
       
      </section>

      {/* --- FOOTPRINT SECTION WITH UNIT IMAGES --- */}
      <section className="py-16 md:py-24 bg-gray-50 relative">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: false }} variants={scaleIn}
            className="text-center mb-16 md:mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-black uppercase text-black">Our Global Footprint</h2>
            <div className="w-24 h-1.5 bg-blue-500 mx-auto mt-3" />
          </motion.div>

          <div className="space-y-24 md:space-y-32">
            {plants.map((unit, i) => (
              <motion.div 
                key={unit.id}
                variants={i % 2 === 0 ? slideFromLeft : slideFromRight}
                initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}
                className={`flex flex-col lg:flex-row items-center gap-10 md:gap-16 ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="lg:w-1/2 w-full h-[300px] md:h-[400px] relative group overflow-hidden shadow-2xl rounded-sm">
                    <Image 
                        src={unit.img} 
                        alt={unit.name} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-blue-500/10 group-hover:bg-transparent transition-all duration-500" />
                </div>

                <div className="lg:w-1/2 group relative w-full">
                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-white p-8 md:p-10 shadow-[12px_12px_0px_0px_rgba(249,115,22,1)] border border-gray-100"
                  >
                    <span className="text-6xl md:text-7xl font-black text-gray-100 absolute -top-6 -right-3 z-0 select-none opacity-50 tracking-tighter">{unit.id}</span>
                    <div className="relative z-10">
                      <h3 className="text-xl md:text-2xl font-black uppercase mb-4 flex items-center gap-3 text-blue-500">
                        <FaIndustry /> {unit.name}
                      </h3>
                      <p className="text-gray-500 font-medium mb-5 leading-relaxed text-sm md:text-base italic">{unit.address}</p>
                      <a href={`tel:${unit.phone}`} className="inline-flex items-center gap-3 text-black font-black text-base hover:text-blue-500 transition-colors">
                        <div className="w-10 h-10 bg-[#0B2545] text-white rounded-full flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                          <FaPhoneAlt size={14} />
                        </div>
                        {unit.phone}
                      </a>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- QUICK LINKS --- */}
      <motion.section 
        variants={staggerContainer} 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: false, amount: 0.1 }}
        className="bg-[#0B2545] py-24 md:py-16 relative overflow-hidden"
      >
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-black via-[#080808] to-black" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 ">
            {[
              { label: "GET AN EMAIL", val: "info@newtechsteels.com", icon: <FaEnvelope />, color: "from-blue-500 to-blue-700" },
              { label: "MAKE A CALL", val: "+91 92050 66671", icon: <FaPhoneAlt />, color: "from-blue-400 to-blue-500" },
              { label: "SALES ENQUIRIES", val: "sales@newtechsteels.com", icon: <FaEnvelope />, color: "from-blue-400 to-blue-600" },
              { label: "GO FOR LOCATION", val: "Sector 62, Noida, U.P., India", icon: <FaMapMarkerAlt />, color: "from-blue-400 to-blue-600" }
            ].map((item, i) => (
              <motion.div key={i} variants={scaleIn} className="relative group cursor-default">
                <div className="relative h-72 w-full bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all duration-500 group-hover:border-blue-500/50 group-hover:bg-white/10 shadow-2xl z-20">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-2xl mb-6 shadow-[0_0_20px_rgba(0,0,0,0.3)]`}>
                    {item.icon}
                  </div>
                  <p className="text-blue-400 font-black text-[9px] tracking-[4px] mb-3 uppercase">{item.label}</p>
                  <div className="text-white font-bold text-sm leading-snug whitespace-pre-line tracking-tight">{item.val}</div>
                </div>
                <div 
                  className="absolute -bottom-[65%] left-0 w-full h-[60%] opacity-20 pointer-events-none select-none scale-y-[-1] blur-[3px] transition-all duration-500 group-hover:opacity-30"
                  style={{ maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)', WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)' }}
                >
                  <div className="w-full h-full bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </main>
  );
}

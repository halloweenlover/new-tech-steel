"use client";
import legacyCompany from "@/data/legacyCompany.json";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import InquiryModal from "../modals/InquiryModal";
import { productCategories } from "@/data/siteContent";
import { 
  FaPhoneAlt, FaEnvelope, FaFacebookF, FaBars, FaTimes,
  FaChevronDown, FaLinkedinIn, FaYoutube
} from "react-icons/fa";

import {
  LuCylinder, LuWarehouse, LuShieldCheck, LuDroplets, LuRecycle, LuArrowUpFromLine, LuArrowDownToLine, LuFlame,
  LuFactory, LuWaves, LuLayers, LuDroplet, LuFlaskConical, LuShield, LuFilter, LuBox
} from "react-icons/lu";

const productIcons: Record<string, typeof LuCylinder> = {
  "zinc-aluminium-tanks": LuCylinder,
  "silos": LuWarehouse,
  "fusion-bond-epoxy-tanks": LuShieldCheck,
  "liquid-storage-tanks": LuDroplets,
  "etp-stp-storage-tanks": LuRecycle,
  "overhead-water-tanks": LuArrowUpFromLine,
  "underground-water-storage-tanks": LuArrowDownToLine,
  "industrial-fire-water-tanks": LuFlame,
  "industrial-overhead-tanks": LuFactory,
  "water-tanks": LuWaves,
  "zinc-aluminium-storage-tanks": LuLayers,
  "aluminium-water-tanks": LuDroplet,
  "dm-water-tanks": LuFlaskConical,
  "galvanised-steel-water-tanks": LuShield,
  "hopper-bottom-silos": LuFilter,
  "flat-bottom-silos": LuBox,
};

function ProductIcon({ slug }: { slug: string }) {
  const Icon = productIcons[slug] ?? LuCylinder;
  return (
    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-blue-500/20 text-blue-300 group-hover:bg-blue-600 group-hover:text-white">
      <Icon size={23} />
    </span>
  );
}

const pageLinks = [
  { label: "Exhibition & Events", href: "/exhibition-events/" },
  { label: "Blog", href: "/blogs" },
  { label: "Career", href: "/career/" },
  { label: "Contact", href: "/contact" },
];

const mobileLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  ...pageLinks,
];

const Navbar = () => {
  const isHome = usePathname() === "/";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showProducts, setShowProducts] = useState(false);
  const [mobileProductOpen, setMobileProductOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const categories = productCategories;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const megaMenuVars: Variants = {
    initial: { opacity: 0, y: 20, rotateX: -15 },
    animate: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.5, ease: "easeOut" } },
    exit: { opacity: 0, y: 15, rotateX: -10, transition: { duration: 0.3 } }
  };

  const closeMenus = () => {
    setShowProducts(false);
    setIsMenuOpen(false);
    setMobileProductOpen(false);
  };

  return (
    <header className="w-full fixed top-0 left-0 z-[100] font-sans">
      {/* --- TOP BAR --- */}
      <div className={`${isHome ? "bg-transparent" : "bg-[#0B2545]/60"} text-white px-6 hidden lg:block border-b border-white/10 transition-all duration-500 ease-in-out overflow-hidden ${
        isScrolled ? "h-0 opacity-0 border-none" : "h-[45px] py-3 opacity-100"
      }`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[12px] opacity-80 uppercase tracking-widest font-bold">
          <div className="flex gap-8 ml-10">
          <Link href="tel:+919205066671" className="flex items-center gap-2 hover:text-blue-500 transition"><FaPhoneAlt className="text-blue-500"/>+91 92050 66671</Link>
            <Link href="mailto:info@newtechsteels.com" className="flex items-center gap-2 hover:text-blue-500 transition"><FaEnvelope className="text-blue-500"/> info@newtechsteels.com</Link>
          </div>
          <div className="flex gap-5 text-lg">
            <Link href="https://facebook.com" target="_blank"><FaFacebookF className="text-[#1877F2] hover:opacity-80 transition-opacity cursor-pointer" /></Link>
            <Link href="https://linkedin.com" target="_blank"><FaLinkedinIn className="text-[#0A66C2] hover:opacity-80 transition-opacity cursor-pointer" /></Link>
            <Link href="https://youtube.com" target="_blank"><FaYoutube className="text-[#FF0000] hover:opacity-80 transition-opacity cursor-pointer" /></Link>
          </div>
        </div>
      </div>

      {/* --- MAIN NAV --- */}
      <nav 
        onMouseLeave={() => setShowProducts(false)} 
        className={`transition-all duration-500 px-6 w-full ${
          isScrolled ? "bg-[#0B2545]/90 backdrop-blur-md shadow-2xl" : isHome ? "bg-transparent" : "backdrop-blur-[4px]"
        }`}
      >
        <div className={`max-w-[1400px] mx-auto flex justify-between items-center transition-all duration-500 ${
          isScrolled ? "h-[75px]" : "h-[80px] md:h-[100px]"
        }`}>
          <motion.div 
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-[110] lg:max-w-[20vw] xl:max-w-[23vw]"
          >
            <Link href="/" onClick={closeMenus}>
              <Image 
                src={legacyCompany.logo} 
                alt="NewTech Steels Logo" 
                width={180} 
                height={50} 
                className={`transition-all duration-500 w-auto object-contain ${isScrolled ? "h-10 md:h-12" : "h-10 md:h-16"}`}
              />
            </Link>
          </motion.div>

          <div className="hidden lg:flex gap-4 xl:gap-6 2xl:gap-8 items-center font-black text-[12px] xl:text-[14px] tracking-wide text-white uppercase whitespace-nowrap">
            <Link href="/" className="hover:text-blue-500 transition-colors">HOME</Link>
            <Link href="/about" className="hover:text-blue-500 transition-colors">ABOUT</Link>
            <div onMouseEnter={() => setShowProducts(true)} className="flex items-center gap-1 cursor-pointer hover:text-blue-500 transition-colors py-2 uppercase">
              Products <FaChevronDown className={`text-[10px] transition-transform duration-300 ${showProducts ? 'rotate-180' : ''}`} />
            </div>
            {pageLinks.map(({ label, href }) => (
              <Link key={href} href={href} onClick={closeMenus} onMouseEnter={() => setShowProducts(false)} className="hover:text-blue-500 transition-colors">
                {label}
              </Link>
            ))}
            <motion.button 
              animate={{ rotate: [0, -12, 12, -12, 12, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.1, rotate: 0, transition: { duration: 0.2 } }}
              onClick={() => setIsPopupOpen(true)} 
              className="relative overflow-hidden bg-blue-600 hover:bg-white text-[11px] hover:text-black px-4 xl:px-6 py-3.5 transition-all duration-300 rounded-sm font-black uppercase tracking-widest shadow-[0_0_15px_rgba(234,88,12,0.3)] group"
            >
              <motion.span 
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear", repeatDelay: 0.5 }}
                className="absolute top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] pointer-events-none"
              />
              <span className="relative z-10">GET IN TOUCH</span>
            </motion.button>
          </div>

          <button aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isMenuOpen} className="lg:hidden text-white text-2xl relative z-[110] lg:max-w-[20vw] xl:max-w-[23vw]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <FaTimes className="text-blue-500" /> : <FaBars />}
          </button>
        </div>

        <AnimatePresence>
          {showProducts && (
            <motion.div variants={megaMenuVars} initial="initial" animate="animate" exit="exit" onMouseEnter={() => setShowProducts(true)} onMouseLeave={() => setShowProducts(false)} className="absolute left-0 top-full w-full bg-[#0B2545] border-t-2 border-blue-600 shadow-2xl hidden lg:block max-h-[calc(100dvh-145px)] overflow-y-auto overscroll-contain">
              <div className="mx-auto grid max-w-[1400px] grid-cols-4 gap-3 px-6 py-5 xl:gap-4 xl:py-7">
                {categories.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/products-${item.slug}`}
                    onClick={closeMenus}
                    className="group flex min-h-20 items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-white transition-colors hover:border-blue-400 hover:bg-blue-500/15 focus-visible:outline-blue-300 xl:px-4"
                  >
                    <ProductIcon slug={item.slug} />
                    <span className="text-[13px] font-semibold leading-snug xl:text-[15px]">{item.name}</span>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- MOBILE SIDEBAR WITH ENHANCED ANIMATION --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-[#0B2545] z-[150] lg:hidden flex flex-col overflow-hidden"
          >
            <div className="flex justify-between items-center px-6 py-5 border-b border-white/10 bg-[#12395F]">
              <Image src={legacyCompany.logo} alt="NewTech Steels Logo" width={140} height={40} className="w-auto h-8" />
              <button onClick={() => setIsMenuOpen(false)} className="text-blue-500 text-3xl transition-transform hover:rotate-90"><FaTimes /></button>
            </div>
            
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-6 sm:py-8 flex flex-col space-y-5 sm:space-y-6">
              {mobileLinks.map(({ label, href }, i) => (
                <motion.div
                  key={href}
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * i }}
                >
                  <Link 
                    href={href}
                    onClick={closeMenus} 
                    className="text-[clamp(2rem,9vw,3rem)] font-black text-white hover:text-blue-500 transition-colors italic uppercase tracking-tighter block"
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
              
              {/* Mobile Products Section with Slide */}
              <motion.div 
                 initial={{ x: 50, opacity: 0 }} 
                 animate={{ x: 0, opacity: 1 }} 
                 transition={{ delay: 0.4 }}
                 className="pt-6 border-t border-white/10"
              >
                 <button 
                   onClick={() => setMobileProductOpen(!mobileProductOpen)}
                   className="flex items-center justify-between w-full text-3xl sm:text-4xl font-black text-blue-500 italic uppercase tracking-tighter"
                 >
                   PRODUCTS <FaChevronDown className={`transition-transform duration-300 ${mobileProductOpen ? 'rotate-180' : ''}`} />
                 </button>
                 
                 <AnimatePresence>
                   {mobileProductOpen && (
                     <motion.div 
                       initial={{ height: 0, opacity: 0 }}
                       animate={{ height: "auto", opacity: 1 }}
                       exit={{ height: 0, opacity: 0 }}
                       className="overflow-hidden mt-4 space-y-3"
                     >
                        {categories.map((cat, idx) => (
                            <Link 
                            key={idx} 
                  href={`/products-${cat.slug}`} 
                            onClick={closeMenus}
                            className="flex items-center gap-3 p-3 bg-white/5 rounded-lg text-white text-sm font-semibold leading-snug"
                          >
                            <ProductIcon slug={cat.slug} />
                            {cat.name}
                          </Link>
                        ))}
                     </motion.div>
                   )}
                 </AnimatePresence>
              </motion.div>
            </div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="p-6 bg-[#12395F]"
            >
              <button 
                onClick={() => { setIsPopupOpen(true); setIsMenuOpen(false); }}
                className="w-full bg-blue-600 text-white font-black py-4 rounded-sm tracking-widest uppercase text-xs shadow-lg shadow-blue-600/20"
              >
                Get In Touch
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <InquiryModal isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </header>
  );
};

export default Navbar;

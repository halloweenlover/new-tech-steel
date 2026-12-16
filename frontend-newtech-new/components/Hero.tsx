"use client";
import legacyCompany from "@/data/legacyCompany.json";
import React, { useState, useEffect } from "react";

// ── MOBILE SLIDE TEXT CONFIG (NewTech Steels) ──
const mobileSlideTexts = [
  {
    tag: "NewTech Steels",
    heading: "Engineered\nStorage Tanks",
    sub: "Reliable Zinc Aluminium Water Storage Solutions",
    accent: "Built Around Your Project",
  },
  {
    tag: "Custom Solutions",
    heading: "Storage for\nEvery Need",
    sub: "Tanks and silos designed for demanding applications",
    accent: "Quality Assured",
  },
  {
    tag: "From Design to Installation",
    heading: "Precision in\nEvery Project",
    sub: "Water tanks, liquid storage systems and grain silos",
    accent: "Consistent. On Time.",
  },
];

const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const slide = mobileSlideTexts[0];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@600;700&family=Barlow:wght@300;400&family=Barlow+Condensed:wght@600;700&display=swap');

        @keyframes hero-bar {
          from { width: 0; opacity: 0; }
          to   { width: 40px; opacity: 1; }
        }
        @keyframes hero-tag {
          from { opacity: 0; transform: translateY(8px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes hero-head {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-sub {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-accent {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes newtech-hero-drift {
          from { transform: scale(1); }
          to { transform: scale(1.05); }
        }

        .hero-bar  { animation: hero-bar  0.4s cubic-bezier(.22,1,.36,1) both 0.05s; }
        .hero-tag  { animation: hero-tag  0.42s cubic-bezier(.22,1,.36,1) both 0.12s; }
        .hero-head { animation: hero-head 0.52s cubic-bezier(.22,1,.36,1) both 0.2s; }
        .hero-sub  { animation: hero-sub  0.48s cubic-bezier(.22,1,.36,1) both 0.32s; }
        .hero-acc  { animation: hero-accent 0.5s ease both 0.42s; }
        .newtech-hero-image { animation: newtech-hero-drift 18s ease-in-out infinite alternate; }
      `}</style>

      <section
        className="relative w-full flex items-center justify-center overflow-hidden bg-[#0B2545] h-[100svh] md:h-[90svh]"
      >
        <h1 className="sr-only">NewTech Steels Industries Private Limited</h1>
        {/* Responsive landing page video */}
        <video
          key={isMobile ? "portrait" : "wide"}
          autoPlay muted loop playsInline
          poster={legacyCompany.factoryImage}
          aria-label="NewTech Steels industrial storage solutions"
          className="absolute inset-0 z-[1] w-full h-full object-cover"
        >
          <source media="(max-width: 767px)" src={legacyCompany.mobileVideo} type="video/mp4" />
          <source src={legacyCompany.desktopVideo} type="video/mp4" />
        </video>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-32 bg-gradient-to-b from-black/60 to-transparent lg:h-56" />

        {/* ── MOBILE GRADIENT OVERLAY ── */}
        {isMobile && (
          <div
            className="absolute inset-0"
            style={{
              zIndex: 5,
              background:
                "linear-gradient(to top, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.48) 42%, rgba(0,0,0,0.0) 100%)",
            }}
          />
        )}

        {/* ── MOBILE TEXT SLIDER ── */}
        {isMobile && (
          <div
            className="absolute left-0 right-0 px-5"
            style={{
              bottom: "68px",
              zIndex: 10,
              transition: "opacity 0.32s ease, transform 0.32s ease",
            }}
          >
            {/* Orange gradient bar */}
            <div
              className="hero-bar"
              style={{
                height: "2px",
                background: "linear-gradient(90deg, #2563eb, rgba(37,99,235,0.25))",
                borderRadius: "2px",
                marginBottom: "12px",
              }}
            />

            {/* Tag badge */}
            <div
              className="hero-tag"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: "rgba(249,115,22,0.12)",
                border: "1px solid rgba(249,115,22,0.45)",
                color: "#2563eb",
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "4px 12px",
                borderRadius: "3px",
                marginBottom: "10px",
              }}
            >
              <svg width="9" height="9" viewBox="0 0 24 24" fill="#2563eb">
                <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
              </svg>
              {slide.tag}
            </div>

            {/* Main heading */}
            <h2
              className="hero-head"
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: "clamp(20px, 5.5vw, 28px)",
                fontWeight: 700,
                color: "#ffffff",
                lineHeight: 1.1,
                margin: "0 0 10px 0",
                whiteSpace: "pre-line",
                textTransform: "uppercase",
                textShadow: "0 2px 18px rgba(0,0,0,0.65)",
              }}
            >
              {slide.heading}
            </h2>

            {/* Subtitle */}
            <p
              className="hero-sub"
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "12px",
                fontWeight: 300,
                color: "rgba(255,255,255,0.65)",
                margin: "0 0 8px 0",
                lineHeight: 1.65,
                maxWidth: "280px",
              }}
            >
              {slide.sub}
            </p>

            {/* Accent caption */}
            <p
              className="hero-acc"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "10px",
                fontWeight: 600,
                color: "rgba(249,115,22,0.75)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              — {slide.accent}
            </p>
          </div>
        )}

      </section>
    </>
  );
};

export default Hero;

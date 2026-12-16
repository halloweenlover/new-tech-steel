"use client";

import { FaEnvelope, FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

const contactLinks = [
  { label: "Email us", href: "mailto:info@newtechsteels.com", icon: FaEnvelope, color: "bg-[#dc1015]" },
  { label: "Chat on WhatsApp", href: "https://wa.me/919205066671", icon: FaWhatsapp, color: "bg-[#00cf28]" },
  { label: "Call us", href: "tel:+919205066671", icon: FaPhoneAlt, color: "bg-[#104bcf]" },
];

export default function ContactWidget() {
  return (
    <div className="fixed bottom-3 right-3 z-50 flex flex-col gap-3">
      {contactLinks.map(({ label, href, icon: Icon, color }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...(href.startsWith("https") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={`flex h-10 w-10 items-center justify-center rounded-full text-[#d0d2df] transition-transform hover:scale-105 md:h-12 md:w-12 ${color}`}
        >
          <Icon className="h-5 w-5 md:h-6 md:w-6" />
        </a>
      ))}
    </div>
  );
}

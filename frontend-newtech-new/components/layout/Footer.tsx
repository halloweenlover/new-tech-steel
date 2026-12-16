import legacyCompany from "@/data/legacyCompany.json";
import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaYoutube, FaLinkedin, FaTwitter, FaInstagram, FaChevronRight, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const productLinks = [
  { label: "Grain Storage Silos", href: "/product/silos-storage-tank-manufacturer/" },
  { label: "Liquid Storage Tanks", href: "/product/liquid-storage-tanks-manufacturer/" },
  { label: "Water Tank Manufacturers", href: "/new/water-tank-manufacturers/" },
  { label: "DM Water Tank", href: "/new/dm-water-tank/" },
  { label: "Overhead Water Tank", href: "/new/overhead-water-tank/" },
  { label: "Zinc Aluminium Water Tank Manufacturer", href: "/new/zinc-aluminium-storage-tanks/" },
];
const importantLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Exhibition & Events", href: "/exhibition-events/" },
  { label: "Career", href: "/career/" },
  { label: "Blog", href: "/blogs" },
  { label: "Contact", href: "/contact" },
  { label: "Gallery", href: "/gallery" },
];
const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/newtechsteelsgzb", icon: FaFacebookF, color: "#1877F2" },
  { label: "Twitter", href: "https://x.com/infonewtec34282", icon: FaTwitter, color: "#1DA1F2" },
  { label: "YouTube", href: "https://www.youtube.com/@newtechsteels/featured", icon: FaYoutube, color: "#FF0000" },
  { label: "Instagram", href: "https://www.instagram.com/newtech.steels/", icon: FaInstagram, color: "#2563eb" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/newtech-steels-860bab285", icon: FaLinkedin, color: "#0A66C2" },
];

function SocialLinks({ boxed = false }: { boxed?: boolean }) {
  return (
    <div className={boxed ? "flex flex-wrap gap-3" : "flex gap-6"}>
      {socialLinks.map(({ label, href, icon: Icon, color }) => (
        <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer"
          className="rounded-sm transition-opacity hover:opacity-80"
          style={boxed ? { backgroundColor: color, padding: 12 } : { color }}>
          <Icon size={boxed ? 14 : 19} />
        </a>
      ))}
    </div>
  );
}

const Footer = () => {
  return (
    <footer className="bg-[#242424] text-white pt-16 font-sans border-t border-white/50">

      <div className="max-w-7xl mx-auto pl-6 pr-16 md:pr-24 2xl:pr-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">

        <div className="flex flex-col space-y-6">
          <h3 className="text-xl font-bold uppercase tracking-widest border-l-4 border-blue-500 pl-3">
            About Us
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            NewTech Steels Industries Private Limited manufactures bolted panel storage tanks,
            zinc aluminium tanks, PVC liners and grain silos.
          </p>
          <SocialLinks boxed />
        </div>

        <div className="flex flex-col space-y-6">
          <h3 className="text-xl font-bold uppercase tracking-widest border-l-4 border-blue-500 pl-3">
            Useful Links
          </h3>
          <div className="flex flex-wrap gap-2">
            {importantLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="border border-gray-700 px-4 py-2 text-[11px] font-bold uppercase tracking-wider hover:bg-blue-600 hover:border-blue-600 transition-all"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col space-y-6">
          <h3 className="text-xl font-bold uppercase tracking-widest border-l-4 border-blue-500 pl-3">
            Our Products
          </h3>
          <ul className="space-y-3">
            {productLinks.map((item) => (
              <li key={item.href} className="group">
                <Link
                  href={item.href}
                  className="text-gray-400 hover:text-blue-400 flex items-center gap-2 text-[13px] transition-all uppercase font-semibold tracking-tight"
                >
                  <FaChevronRight
                    size={10}
                    className="shrink-0 text-blue-400 group-hover:translate-x-1 transition-transform"
                  />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col space-y-6">
          <h3 className="text-xl font-bold uppercase tracking-widest border-l-4 border-blue-500 pl-3">
            Contact Detail
          </h3>
          <div className="space-y-4 text-sm text-gray-400">
            <div className="flex items-start gap-3">
              <FaPhoneAlt className="text-blue-400 mt-1 flex-shrink-0" />
              <div>
                {["+91 92050 66671", "+91 92050 66656", "+91 92050 66657"].map(phone => (
                  <a key={phone} href={`tel:${phone.replaceAll(" ", "")}`} className="block hover:text-blue-400">{phone}</a>
                ))}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FaEnvelope className="mt-1 shrink-0 text-blue-400" />
              <div>
                {["info@newtechsteels.com", "sales@newtechsteels.com"].map(email => (
                  <a key={email} href={`mailto:${email}`} className="block hover:text-blue-400">{email}</a>
                ))}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-blue-400" />
              <div className="space-y-3 leading-snug">
                <p>Factory, G 482-483, Phase II, MG Road, Masuri, Ghaziabad 201015</p>
                <p>Office 816, 8th Floor, Tower A, IThum, Sector 62, Noida 201309</p>
                <p>GST No. 09AAKCN1896Q1ZE</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black py-4 pl-6 pr-16 md:pr-24 2xl:pr-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-8 text-center lg:text-left">

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Link href="/" className="hover:opacity-80 transition-opacity">
              <Image
                src={legacyCompany.logo}
                alt="NewTech Steels"
                width={200}
                height={200}
                className="object-contain w-auto h-10"
              />
            </Link>
            <span className="text-gray-400 text-[11px] uppercase border-gray-800 sm:border-l sm:pl-6 py-1">
              © {new Date().getFullYear()}. All rights reserved.
            </span>
          </div>

          <SocialLinks />

          <div className="text-[11px] text-gray-400 uppercase tracking-widest">
            Developed By{" "}
            <Link href="https://jaikvik.com" target="_blank" className="text-blue-500 hover:underline">
              Jaikvik Technology India Pvt Ltd
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

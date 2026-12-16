import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://newtechsteels.com/#organization",
  name: "NewTech Steels Industries Private Limited",
  url: "https://newtechsteels.com/",
  logo: "https://newtechsteels.com/newtech-logo.svg",
  description: "NewTech Steels manufactures bolted panel storage tanks, zinc aluminium tanks, PVC liners and grain silos.",
  email: "info@newtechsteels.com",
  telephone: "+91-9205066671",
  address: {
    "@type": "PostalAddress",
    streetAddress: "G 482–483 Phase II, MG Road, Masuri",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
    postalCode: "201015",
  },
  brand: { "@type": "Brand", name: "NewTech Steels" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9205066671",
    email: "info@newtechsteels.com",
    contactType: "Sales",
    areaServed: "Worldwide",
    availableLanguage: ["English", "Hindi"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://newtechsteels.com/#localbusiness",
  name: "NewTech Steels Industries Private Limited",
  url: "https://newtechsteels.com/",
  logo: "https://newtechsteels.com/newtech-logo.svg",
  telephone: "+91-9205066671",
  email: "info@newtechsteels.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "G 482–483 Phase II, MG Road, Masuri",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201015",
    addressCountry: "IN",
  },
  areaServed: { "@type": "AdministrativeArea", name: "India" },
};

export const metadata: Metadata = {
  title: {
    default: "NewTech Steels | Storage Tanks & Silos",
    template: "%s | NewTech Steels",
  },
  description: "NewTech Steels manufactures zinc aluminium tanks, industrial liquid storage systems and grain silos.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-white" suppressHydrationWarning>
        {children}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-T2TXNH2DR7" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-T2TXNH2DR7');`}
        </Script>
        <script id="organization-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }} />
        <script id="localbusiness-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}

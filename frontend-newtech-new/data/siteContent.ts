export const productCategories = [
  { name: "Zinc Aluminium Tanks", slug: "zinc-aluminium-tanks", image: "/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-24-at-12.28.00_efa759b3-1004x1024.jpg" },
  { name: "Silos", slug: "silos", image: "/wp-content/uploads/2023/05/hopper_bottom_silos.jpg" },
  { name: "Fusion Bond Epoxy Tanks", slug: "fusion-bond-epoxy-tanks", image: "/wp-content/uploads/2024/02/DPS-Tank.jpg" },
  { name: "Liquid Storage Tanks", slug: "liquid-storage-tanks", image: "/wp-content/uploads/2023/05/WhatsApp-Image-2023-05-09-at-12.21.47-PM.jpeg" },
  { name: "ETP & STP Storage Tanks", slug: "etp-stp-storage-tanks", image: "/wp-content/uploads/2025/05/Industrial-Fire-Water-Tank-post-1004x1024.webp" },
  { name: "Overhead Water Tanks", slug: "overhead-water-tanks", image: "/wp-content/uploads/2025/05/4-3.jpg" },
  { name: "Underground Water Storage Tanks", slug: "underground-water-storage-tanks", image: "/wp-content/uploads/2025/05/Underground-Water-Storage-Tankpost-1004x1024.webp" },
  { name: "Industrial Fire Water Tanks", slug: "industrial-fire-water-tanks", image: "/wp-content/uploads/2025/05/Industrial-Fire-Water-Tank-post-1004x1024.webp" },
  { name: "Industrial Overhead Tanks", slug: "industrial-overhead-tanks", image: "/wp-content/uploads/2025/05/4-3.jpg" },
  { name: "Water Tanks", slug: "water-tanks", image: "/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-24-at-12.28.00_efa759b3-1004x1024.jpg" },
  { name: "Zinc Aluminium Storage Tanks", slug: "zinc-aluminium-storage-tanks", image: "/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-24-at-12.28.00_efa759b3-1004x1024.jpg" },
  { name: "Aluminium Water Tanks", slug: "aluminium-water-tanks", image: "/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-24-at-12.28.00_efa759b3-1004x1024.jpg" },
  { name: "DM Water Tanks", slug: "dm-water-tanks", image: "/wp-content/uploads/2023/05/WhatsApp-Image-2023-05-09-at-12.21.47-PM.jpeg" },
  { name: "Galvanised Steel Water Tanks", slug: "galvanised-steel-water-tanks", image: "/wp-content/uploads/2025/05/4-3.jpg" },
  { name: "Hopper Bottom Silos", slug: "hopper-bottom-silos", image: "/wp-content/uploads/2023/05/hopper_bottom_silos.jpg" },
  { name: "Flat Bottom Silos", slug: "flat-bottom-silos", image: "/wp-content/uploads/2023/05/hopper_bottom_silos.jpg" },
];

const productDescription = (name: string) => `<p>${name} from NewTech Steels are engineered to meet demanding industrial, commercial and infrastructure storage requirements. Each solution is planned around site conditions, storage capacity and the intended application.</p><p>NewTech Steels combines quality materials, precision manufacturing and experienced installation teams to deliver reliable storage systems. Our solutions support potable water, raw water, fire water, RO and demineralized water, rainwater harvesting, ETP, STP, WTP and suitable chemical storage.</p><p>Tank design, capacity and configuration can be customised to project requirements. Our team supports customers from planning and fabrication through installation and project handover.</p>`;

export const products = productCategories.map((category) => ({
  _id: category.slug,
  slug: category.slug,
  name: category.name,
  image: category.image,
  category: { name: category.name },
  shortDescription: `Reliable ${category.name.toLowerCase()} designed for project-specific storage needs.`,
  description: productDescription(category.name),
  benefits: ["Customised Design", "Quality Assured", "On-Time Delivery", "Professional Installation"],
  technicalSpecs: { "Design": "Project specific", "Applications": "Industrial and commercial storage", "Standards": "AS 1397:2002, ASTM A792M, IS 15961:2012, ISO 9364" },
}));

export const blogPosts = [
  { _id: "zinc-aluminium-storage", slug: "zinc-aluminium-storage", title: "Zinc Aluminium Tanks for Reliable Water Storage", category: "Storage Solutions", customDate: "2026-11-17", image: productCategories[0].image, metaDescription: "Explore corrosion-resistant bolted panel tank systems for dependable industrial and commercial water storage.", description: productDescription("Zinc Aluminium Water Tanks") },
  { _id: "industrial-fire-water", slug: "industrial-fire-water", title: "Planning Industrial Fire Water Storage", category: "Industrial Applications", customDate: "2026-11-17", image: productCategories[7].image, metaDescription: "Key considerations for dependable fire water storage capacity, installation and project planning.", description: productDescription("Industrial Fire Water Tanks") },
  { _id: "grain-storage-silos", slug: "grain-storage-silos", title: "Grain Storage Silos for Short and Long Term Needs", category: "Silos", customDate: "2026-11-17", image: productCategories[1].image, metaDescription: "NewTech Steels offers silo storage systems for short-term and long-term grain storage requirements.", description: productDescription("Grain Storage Silos") },
  { _id: "etp-stp-storage", slug: "etp-stp-storage", title: "Storage Tanks for ETP and STP Projects", category: "Water Treatment", customDate: "2026-11-17", image: productCategories[4].image, metaDescription: "Storage solutions for water treatment, effluent treatment and sewage treatment applications.", description: productDescription("ETP and STP Storage Tanks") },
];

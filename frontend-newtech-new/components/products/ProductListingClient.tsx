"use client";

import ProductCard from "./ProductCard";
import { productCategories } from "@/data/siteContent";
import { motion } from "framer-motion";

type CategoryBannerData = {
  name?: string;
  image?: string;
  banner?: {
    desktop?: string;
    mobile?: string;
    height?: string;
  };
} | null;

function resolveAssetUrl(value?: string) {
  if (!value) {
    return "";
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "";
  return value.startsWith("/uploads/") ? `${baseUrl}${value}` : value;
}

export default function ProductListingClient({
  categorySlug,
  initialProducts = [],
  category,
}: {
  categorySlug: string;
  initialProducts: any[];
  category?: CategoryBannerData;
}) {

  const categoryName = productCategories.find(({ slug }) => slug === categorySlug)?.name
    || category?.name || categorySlug.replace(/-/g, " ");
  const desktopBanner =
    resolveAssetUrl(category?.banner?.desktop) ||
    resolveAssetUrl(category?.image) ||
    "/wp-content/uploads/2025/06/TANK-BANNER.jpg";
  const mobileBanner =
    resolveAssetUrl(category?.banner?.mobile) ||
    resolveAssetUrl(category?.banner?.desktop) ||
    resolveAssetUrl(category?.image) ||
    "/wp-content/uploads/2025/06/TANK-BANNER.jpg";
  const bannerHeight = category?.banner?.height?.trim() || "450px";


  return (
    <main className="min-h-screen bg-white pb-16 selection:bg-blue-500/30">
      <header
        className="relative isolate flex min-h-[320px] items-center overflow-hidden bg-[#0B2545] px-6 pb-12 pt-32 md:min-h-[var(--category-banner-height)] md:pt-40 lg:pt-48 lg:pb-16"
        style={{ "--category-banner-height": bannerHeight } as React.CSSProperties}
      >
        <picture className="absolute inset-0 -z-20">
          <source media="(max-width: 767px)" srcSet={mobileBanner} />
          <img className="h-full w-full object-cover" src={desktopBanner} alt="" />
        </picture>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071d38]/95 via-[#0B2545]/75 to-[#0B2545]/35" />
        <div className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-[#071d38]/90 to-transparent" />
        <motion.div
          className="mx-auto w-full max-w-6xl"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-blue-200">
            <span className="h-0.5 w-9 bg-blue-400" /> Storage Solutions
          </p>
          <h1 className="max-w-4xl text-balance break-words text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {categoryName}
          </h1>
        </motion.div>
      </header>
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 lg:pt-14 xl:px-0">
        <h2 className="sr-only">Products in {categoryName}</h2>
        <div className={initialProducts.length === 1 ? "block" : "grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"}>
          {initialProducts.length > 0 ? (
            initialProducts.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={item} featured={initialProducts.length === 1} />
              </motion.div>
            ))
          ) : (
            <div className="py-32 text-center col-span-full bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-sm">
              <p className="text-gray-600 uppercase font-black tracking-[0.2em] italic text-xl">
                No products found in <span className="text-blue-500">{categoryName}</span>
              </p>
              <p className="text-gray-700 mt-2 text-sm font-bold uppercase">
                WE ARE UPDATING OUR INVENTORY. PLEASE CONTACT US FOR CUSTOM REQUIREMENTS.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

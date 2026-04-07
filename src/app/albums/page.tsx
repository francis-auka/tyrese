"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = ["All", "Events", "Portraits", "Brand", "BTS", "Commercial"];

const photos = [
  {
    id: 1,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594347/DSC01589_hbp0qt.jpg",
    alt: "DSC01589",
    category: "Events",
    title: "Event Coverage",
  },
  {
    id: 2,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594344/DSC01494_sksd6g.jpg",
    alt: "DSC01494",
    category: "Events",
    title: "Live Event",
  },
  {
    id: 3,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594342/DSC01377_pgpidc.jpg",
    alt: "DSC01377",
    category: "Brand",
    title: "Brand Shoot",
  },
  {
    id: 4,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594344/DSC01323_li1sgn.jpg",
    alt: "DSC01323",
    category: "Portraits",
    title: "Portrait Session",
  },
  {
    id: 5,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594330/DSC01395_nayfwa.jpg",
    alt: "DSC01395",
    category: "Commercial",
    title: "Commercial Shoot",
  },
  {
    id: 6,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594304/DSC00560_iehmam.jpg",
    alt: "DSC00560",
    category: "Events",
    title: "Event Moment",
  },
  {
    id: 7,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594303/DSC00439_yspc61.jpg",
    alt: "DSC00439",
    category: "Portraits",
    title: "Portrait",
  },
  {
    id: 8,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594295/DSC00422_koucei.jpg",
    alt: "DSC00422",
    category: "Brand",
    title: "Brand Content",
  },
  {
    id: 9,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775595015/DSC00451_ub0aao.jpg",
    alt: "DSC00451",
    category: "Events",
    title: "Event Shot",
  },
  {
    id: 10,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775595012/DSC00539_mw4rml.jpg",
    alt: "DSC00539",
    category: "Commercial",
    title: "Commercial",
  },
  {
    id: 11,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775595011/DSC00449_j1slrk.jpg",
    alt: "DSC00449",
    category: "Portraits",
    title: "Portrait",
  },
  {
    id: 12,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775595009/DSC00326_vz59lb.jpg",
    alt: "DSC00326",
    category: "Events",
    title: "Event Coverage",
  },
  {
    id: 13,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594966/DSC00310_hqvze7.jpg",
    alt: "DSC00310",
    category: "BTS",
    title: "Behind the Scenes",
  },
  {
    id: 14,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594877/DSC00304_jjkqru.jpg",
    alt: "DSC00304",
    category: "BTS",
    title: "BTS Coverage",
  },
  {
    id: 15,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594840/Discreet-carosel_01_v7blug.jpg",
    alt: "Discreet Carousel",
    category: "Brand",
    title: "Brand Campaign",
  },
  {
    id: 16,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775595009/Scroll-Recovered_01_k4qj4e.gif",
    alt: "Scroll Recovered 01",
    category: "Commercial",
    title: "Motion Content",
  },
  {
    id: 17,
    src: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775595007/Scroll-Recovered_02_yrxn4u.gif",
    alt: "Scroll Recovered 02",
    category: "Commercial",
    title: "Motion Content",
  },
];

export default function AlbumsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  const openLightbox = (id: number) => {
    const idx = filtered.findIndex((p) => p.id === id);
    setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i + 1) % filtered.length
    );
  }, [filtered.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, goPrev, goNext]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  const currentPhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Page Header */}
      <section className="pt-40 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm font-medium transition-colors mb-10 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <div className="max-w-2xl mb-12">
            <p className="text-white/30 text-xs font-bold uppercase tracking-widest mb-4">
              Portfolio
            </p>
            <h1 className="text-5xl md:text-7xl font-black leading-none mb-4">
              Albums
            </h1>
            <p className="text-white/50 text-lg leading-relaxed">
              A visual collection across events, portraits, brand campaigns, and
              commercial shoots. Click any photo to view it in full.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? "bg-white text-black"
                    : "bg-white/5 text-white/50 border border-white/10 hover:text-white hover:border-white/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Photo Grid */}
      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((photo) => (
            <div
              key={photo.id}
              onClick={() => openLightbox(photo.id)}
              className="group relative break-inside-avoid rounded-2xl overflow-hidden cursor-pointer mb-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <div className="flex items-end justify-between">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-1">
                      {photo.category}
                    </span>
                    <span className="block text-sm font-bold text-white">
                      {photo.title}
                    </span>
                  </div>
                  <div className="bg-white rounded-full p-2.5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <ZoomIn className="w-4 h-4 text-black" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />

      {/* ── LIGHTBOX ── */}
      {lightboxIndex !== null && currentPhoto && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          {/* Counter */}
          <span className="absolute top-6 left-6 text-white/40 text-sm font-bold">
            {lightboxIndex + 1} / {filtered.length}
          </span>

          {/* Prev */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-4 md:left-8 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          {/* Image — use <img> to support GIFs */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full mx-20 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              className="max-h-[78vh] max-w-full object-contain rounded-xl shadow-2xl"
            />
            {/* Caption */}
            <div className="mt-4 flex items-center justify-between w-full px-1">
              <div>
                <p className="text-white font-bold">{currentPhoto.title}</p>
                <p className="text-white/40 text-sm">{currentPhoto.category}</p>
              </div>
              <p className="text-white/20 text-xs">
                {lightboxIndex + 1} of {filtered.length}
              </p>
            </div>
          </div>

          {/* Next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-4 md:right-8 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>
      )}
    </main>
  );
}

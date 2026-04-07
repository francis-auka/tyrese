"use client";

import Link from "next/link";
import { ZoomIn } from "lucide-react";

const projects = [
  {
    title: "Event Coverage",
    description:
      "Full event coverage for a major Nairobi gala — candid moments, speeches, and atmosphere all captured in premium detail.",
    image: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594347/DSC01589_hbp0qt.jpg",
    category: "Events",
    location: "Nairobi, Kenya",
  },
  {
    title: "Brand Campaign",
    description:
      "High-impact brand photography for a commercial campaign — lifestyle and product shots crafted for digital and print.",
    image: "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594330/DSC01395_nayfwa.jpg",
    category: "Brand",
    location: "Nairobi, Kenya",
  },
];

const WorkGrid = () => {
  return (
    <section id="work" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-3">
            <p className="text-white/30 text-xs font-bold uppercase tracking-widest">
              Portfolio
            </p>
            <h2 className="text-4xl md:text-5xl font-black">
              Browse my latest work{" "}
              <span className="text-white/20">——</span>
            </h2>
          </div>
          <Link
            href="/albums"
            className="px-8 py-3 bg-[#1a1a1a] text-white/80 hover:text-white border border-white/10 rounded-full text-sm font-bold transition-all hover:bg-white/5"
          >
            Browse Albums
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <Link key={index} href="/albums" className="group cursor-pointer block">
              {/* Image container */}
              <div className="relative rounded-2xl overflow-hidden mb-5 bg-[#111]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Category Badge */}
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-white/80 text-[10px] font-bold uppercase tracking-widest rounded-full border border-white/10">
                    {project.category}
                  </span>
                </div>

                {/* Zoom icon */}
                <div className="absolute bottom-5 right-5 bg-white rounded-full p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 shadow-xl">
                  <ZoomIn className="w-5 h-5 text-black" />
                </div>

                {/* Location */}
                <div className="absolute bottom-5 left-5 text-[11px] font-bold uppercase tracking-widest text-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.location}
                </div>
              </div>

              {/* Text */}
              <div className="space-y-2">
                <h3 className="text-2xl font-bold group-hover:text-white/80 transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed max-w-xl">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkGrid;

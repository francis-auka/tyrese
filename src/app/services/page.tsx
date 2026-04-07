"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Video,
  Scissors,
  Smartphone,
  Clapperboard,
  Tv2,
  ArrowLeft,
  Check,
  Send,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const WHATSAPP_NUMBER = "254718856443";

const services = [
  {
    icon: Video,
    title: "Videography",
    tagline: "Events, Brand Content & Short Films",
    description:
      "Whether it's a corporate gala, a product launch, or a short narrative film — I bring cinematic vision to every shoot. Full-service coverage from planning to delivery, ensuring every frame tells the story the way it should.",
    includes: [
      "Pre-production planning & shot list",
      "On-site professional filming",
      "Multi-camera setups (where needed)",
      "Cinematic lighting & composition",
      "Same-day or rush turnaround available",
    ],
    accent: "border-violet-500/30 hover:border-violet-500/60",
    glow: "from-violet-500/10",
  },
  {
    icon: Scissors,
    title: "Video Editing",
    tagline: "Short-form & Long-form Post-Production",
    description:
      "Raw footage becomes compelling content through expert post-production. I handle everything from rough cuts to final exports — colour grading, sound design, motion graphics, and platform-optimised delivery.",
    includes: [
      "Colour grading & correction",
      "Sound design & audio mixing",
      "Motion graphics & lower thirds",
      "Subtitle & caption integration",
      "YouTube, Instagram & TikTok exports",
    ],
    accent: "border-blue-500/30 hover:border-blue-500/60",
    glow: "from-blue-500/10",
  },
  {
    icon: Smartphone,
    title: "Reels & Social Media Content",
    tagline: "Instagram, TikTok & YouTube Shorts",
    description:
      "Engaging short-form video designed to stop the scroll and drive action. I craft vertical content that is built for the algorithm — trending hook structures, punchy pacing, and strategic storytelling.",
    includes: [
      "Trending hook-based structure",
      "Vertical 9:16 format",
      "Licensed audio integration",
      "On-screen text & captions",
      "Batch content creation available",
    ],
    accent: "border-pink-500/30 hover:border-pink-500/60",
    glow: "from-pink-500/10",
  },
  {
    icon: Clapperboard,
    title: "BTS Production",
    tagline: "Behind-the-Scenes Coverage",
    description:
      "Give your audience an insider view of your world. BTS content builds brand trust, fuels engagement, and humanises your story. I document the process seamlessly — without disrupting the main shoot.",
    includes: [
      "Unobtrusive secondary filming",
      "Candid & directed moments",
      "Edited BTS reels or mini-documentaries",
      "Day-in-the-life style coverage",
      "Perfect for brand authenticity campaigns",
    ],
    accent: "border-amber-500/30 hover:border-amber-500/60",
    glow: "from-amber-500/10",
  },
  {
    icon: Tv2,
    title: "Promotional & Commercial Videos",
    tagline: "Advertising & Brand Campaigns",
    description:
      "High-impact promotional content that communicates your value proposition clearly and memorably. From concept development to final delivery, I produce commercials and brand videos that convert.",
    includes: [
      "Concept development & scripting",
      "Professional talent direction",
      "Product & lifestyle visuals",
      "Branded intro / outro animations",
      "TV & digital broadcast formats",
    ],
    accent: "border-emerald-500/30 hover:border-emerald-500/60",
    glow: "from-emerald-500/10",
  },
];

const serviceOptions = [
  "Videography – Event Coverage",
  "Videography – Brand Content",
  "Videography – Short Film",
  "Video Editing – Short-form",
  "Video Editing – Long-form",
  "Reels & Social Media Content",
  "BTS Production",
  "Promotional / Commercial Video",
  "Multiple Services (Bundle)",
  "Not Sure – Need Consultation",
];

type FormState = {
  name: string;
  email: string;
  service: string;
  date: string;
  budget: string;
  details: string;
};

export default function ServicesPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    service: "",
    date: "",
    budget: "",
    details: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = [
      `Hi Tyrese! I'd like to book a service. Here are my details:`,
      ``,
      `*Name:* ${form.name}`,
      `*Email:* ${form.email}`,
      `*Service Needed:* ${form.service}`,
      `*Preferred Date:* ${form.date || "Flexible"}`,
      `*Budget Range:* ${form.budget || "To be discussed"}`,
      `*Project Details:* ${form.details || "N/A"}`,
    ].join("\n");

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Page Hero */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm font-medium transition-colors mb-10 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          <div className="max-w-2xl">
            <p className="text-white/30 text-xs font-bold uppercase tracking-widest mb-4">
              What I Offer
            </p>
            <h1 className="text-5xl md:text-7xl font-black leading-none mb-6">
              Services
            </h1>
            <p className="text-white/50 text-lg leading-relaxed">
              From a single reel to a full commercial production — every service
              is delivered with precision, creativity, and a deep understanding
              of what makes content land.
            </p>
          </div>
        </div>
      </section>

      {/* Service Detail Cards */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto space-y-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className={`group relative rounded-2xl border bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300 overflow-hidden ${service.accent}`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                <div className="relative z-10 p-8 md:p-10 grid md:grid-cols-[1fr_2fr] gap-10">
                  {/* Left */}
                  <div className="space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-2xl font-black">{service.title}</h2>
                    <p className="text-white/30 text-xs font-bold uppercase tracking-widest">
                      {service.tagline}
                    </p>
                  </div>

                  {/* Right */}
                  <div className="space-y-6">
                    <p className="text-white/60 leading-relaxed">
                      {service.description}
                    </p>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-white/30 mb-3">
                        What's Included
                      </p>
                      <ul className="space-y-2">
                        {service.includes.map((item, j) => (
                          <li
                            key={j}
                            className="flex items-center gap-3 text-sm text-white/70"
                          >
                            <Check className="w-4 h-4 text-white/30 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Booking Form */}
      <section className="px-6 pb-32" id="booking">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-white/30 text-xs font-bold uppercase tracking-widest mb-3">
              Let's Work Together
            </p>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Book a Service
            </h2>
            <p className="text-white/50">
              Fill in your details and I'll receive your request instantly on
              WhatsApp. I'll get back to you within 24 hours.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 bg-white/[0.03] border border-white/10 rounded-2xl p-8 md:p-10"
          >
            {/* Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">
                  Your Name *
                </label>
                <input
                  required
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-white/40 transition-colors text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-white/40 transition-colors text-sm"
                />
              </div>
            </div>

            {/* Service Dropdown */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40">
                Service Required *
              </label>
              <select
                required
                name="service"
                value={form.service}
                onChange={handleChange}
                className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors text-sm appearance-none"
              >
                <option value="" disabled>
                  Select a service...
                </option>
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#0d0d0d]">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Date + Budget */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">
                  Preferred Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white/70 focus:outline-none focus:border-white/40 transition-colors text-sm [color-scheme:dark]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">
                  Budget Range
                </label>
                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors text-sm appearance-none"
                >
                  <option value="" className="bg-[#0d0d0d]">Select budget...</option>
                  <option className="bg-[#0d0d0d]">Below KES 10,000</option>
                  <option className="bg-[#0d0d0d]">KES 10,000 – 30,000</option>
                  <option className="bg-[#0d0d0d]">KES 30,000 – 60,000</option>
                  <option className="bg-[#0d0d0d]">KES 60,000 – 100,000</option>
                  <option className="bg-[#0d0d0d]">Above KES 100,000</option>
                  <option className="bg-[#0d0d0d]">Let's Discuss</option>
                </select>
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40">
                Project Details
              </label>
              <textarea
                name="details"
                value={form.details}
                onChange={handleChange}
                rows={5}
                placeholder="Tell me about your project — location, goals, style references, timeline..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-white/40 transition-colors text-sm resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 py-4 bg-white text-black font-bold rounded-xl hover:bg-white/90 active:scale-[0.98] transition-all text-sm"
            >
              <Send className="w-4 h-4" />
              Send to WhatsApp
            </button>

            <p className="text-center text-white/20 text-xs">
              Clicking submit opens WhatsApp with your details pre-filled. No
              data is stored.
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}

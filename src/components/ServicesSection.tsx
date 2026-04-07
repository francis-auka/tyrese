import Link from "next/link";
import { Video, Scissors, Smartphone, Clapperboard, Tv2, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Video,
    title: "Videography",
    short: "Events, Brand Content & Short Films",
    description:
      "Professional full-service videography for any occasion — corporate events, brand launches, weddings, and cinematic short films.",
    accent: "from-violet-500/20 to-transparent",
  },
  {
    icon: Scissors,
    title: "Video Editing",
    short: "Short-form & Long-form Content",
    description:
      "Precision post-production — colour grading, audio mixing, motion graphics, and storytelling edits that keep audiences watching.",
    accent: "from-blue-500/20 to-transparent",
  },
  {
    icon: Smartphone,
    title: "Reels & Social Content",
    short: "Instagram, TikTok & YouTube Shorts",
    description:
      "Scroll-stopping vertical content crafted for algorithm performance. Trending audio, punchy edits, and strong hooks.",
    accent: "from-pink-500/20 to-transparent",
  },
  {
    icon: Clapperboard,
    title: "BTS Production",
    short: "Behind-the-Scenes Coverage",
    description:
      "Comprehensive behind-the-scenes documentation of productions. Perfect for building brand authenticity and creator narratives.",
    accent: "from-amber-500/20 to-transparent",
  },
  {
    icon: Tv2,
    title: "Promotional Videos",
    short: "Commercial & Advertising",
    description:
      "High-impact promotional and commercial video production that communicates your brand message with clarity and style.",
    accent: "from-emerald-500/20 to-transparent",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-28 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4 max-w-xl">
            <p className="text-white/30 text-xs font-bold uppercase tracking-widest">
              What I Do
            </p>
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Services <span className="text-white/20">——</span>
            </h2>
            <p className="text-white/50 leading-relaxed">
              From pre-production planning to final delivery, I handle the full creative pipeline so your story lands the way it should.
            </p>
          </div>
          <Link
            href="/services"
            className="flex items-center gap-2 px-7 py-3 border border-white/20 text-white/70 hover:text-white hover:border-white rounded-full text-sm font-bold transition-all group"
          >
            All Services
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className="relative group p-7 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-white/20 hover:bg-white/[0.06] transition-all duration-300 cursor-default overflow-hidden"
              >
                {/* Gradient glow */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">{service.title}</h3>
                    <p className="text-white/30 text-xs font-semibold uppercase tracking-wider mb-3">
                      {service.short}
                    </p>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* CTA Card */}
          <Link
            href="/services"
            className="group p-7 rounded-2xl bg-white text-black flex flex-col justify-between hover:bg-white/90 transition-all duration-300"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-black/40 mb-3">
                Get started
              </p>
              <h3 className="text-2xl font-black leading-tight">
                Have a project in mind?
              </h3>
            </div>
            <div className="flex items-center gap-2 font-bold text-sm mt-6 group-hover:gap-4 transition-all">
              Book a Service
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

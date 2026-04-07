import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  name: string;
  title: string;
}

const Hero = ({ name, title }: HeroProps) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      {/* BACKGROUND DECOR */}
      <div className="absolute top-1/4 left-10 opacity-5 select-none pointer-events-none hidden lg:block">
        <h1 className="text-[20rem] font-black leading-none uppercase">TYRESE</h1>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8">
          <div className="w-20 h-1 bg-white animate-pulse" />
          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] text-white">
            I&apos;m {name}, a <span className="text-white/60">{title.split("|")[0].trim()}</span> from Nairobi
          </h1>
          <p className="text-white/50 max-w-md text-sm md:text-base leading-relaxed">
            I craft cinematic stories that elevate brands. Specializing in promotional video production, social media content, and professional event coverage.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              href="#work" 
              className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2 group"
            >
              Browse Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="#contact" 
              className="px-8 py-4 border border-white/20 hover:border-white text-white font-bold rounded-full hover:bg-white/5 transition-all"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="relative h-[500px] md:h-[700px] w-full rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594311/DSC00397_v89mli.jpg"
            alt={name}
            fill
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-50" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

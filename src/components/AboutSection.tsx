import Image from "next/image";
import Link from "next/link";

const TYRESE_PORTRAIT =
  "https://res.cloudinary.com/di5ga8z9i/image/upload/v1775594311/DSC00397_v89mli.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* SINGLE PORTRAIT */}
        <div className="relative h-[550px] md:h-[680px] w-full rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src={TYRESE_PORTRAIT}
            alt="Tyrese Ogollah Osore"
            fill
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        {/* CONTENT */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="w-12 h-0.5 bg-white/30" />
            <h2 className="text-4xl md:text-5xl font-black uppercase italic">
              About me
            </h2>
            <p className="text-white/60 text-lg leading-relaxed max-w-lg">
              I am Tyrese Ogollah Osore, a passionate videographer and editor
              dedicated to bringing stories to life through cinematic movement.
              Based in Nairobi, I work with brands and individuals to create
              impactful content that resonates.
            </p>
            <p className="text-white/40 text-sm leading-relaxed max-w-lg italic">
              Whether it&apos;s a high-energy event, a brand story, or intimate
              behind-the-scenes footage, I bring a unique eye and technical
              precision to every frame.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-block px-10 py-4 border border-white/20 hover:border-white text-white font-bold rounded-full hover:bg-white/5 transition-all text-sm uppercase tracking-widest"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import Link from "next/link";
import { Camera, Share2, Play, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-20 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-2xl font-bold uppercase tracking-tighter">Tyrese Portfolio</h2>
            <p className="text-white/40 text-sm max-w-xs leading-relaxed">
              Capturing moments, crafting stories. Professional videography and editing based in Nairobi.
            </p>
          </div>

          <div className="flex gap-8">
            <Link href="/" className="text-sm font-medium text-white/50 hover:text-white transition-colors">Home</Link>
            <Link href="#about" className="text-sm font-medium text-white/50 hover:text-white transition-colors">About</Link>
            <Link href="#work" className="text-sm font-medium text-white/50 hover:text-white transition-colors">Work</Link>
            <Link href="#contact" className="text-sm font-medium text-white/50 hover:text-white transition-colors">Contact</Link>
          </div>

          <div className="flex gap-4">
            <Link href="#" className="p-3 bg-white/5 rounded-full hover:bg-white text-white hover:text-black transition-all">
              <Camera className="w-5 h-5" />
            </Link>
            <Link href="#" className="p-3 bg-white/5 rounded-full hover:bg-white text-white hover:text-black transition-all">
              <Share2 className="w-5 h-5" />
            </Link>
            <Link href="#" className="p-3 bg-white/5 rounded-full hover:bg-white text-white hover:text-black transition-all">
              <Play className="w-5 h-5" />
            </Link>
            <a href="mailto:tyreseogollah@gmail.com" className="p-3 bg-white/5 rounded-full hover:bg-white text-white hover:text-black transition-all">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/30 font-bold">
          <p>© 2024 Tyrese Ogollah Osore. All rights reserved.</p>
          <p>Built with Passion in Nairobi</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

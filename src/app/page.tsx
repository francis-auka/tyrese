import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WorkGrid from "@/components/WorkGrid";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

export default function Home() {
  const userDetails = {
    name: "Tyrese Ogollah Osore",
    title: "Videographer | Video Editor | Content Creator",
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero name={userDetails.name} title={userDetails.title} />
      <WorkGrid />
      <ServicesSection />
      <AboutSection />
      <Footer />
    </main>
  );
}

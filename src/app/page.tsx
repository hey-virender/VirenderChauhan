import { AboutSection } from "@/sections/About";
import { ContactSection } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { Header } from "@/sections/Header";
import { HeroSection } from "@/sections/Hero";
import { ProjectsSection } from "@/sections/Projects";
import { ServicesSection } from "@/sections/Services";
import { TapeSection } from "@/sections/Tape";

export default function Home() {
  return (
    <>
      <div className="">
        <Header />
        <HeroSection />
        <ProjectsSection />
        <ServicesSection />
        <TapeSection />
        <AboutSection />
        <div className="contact-container z-0" id="contact">
          <ContactSection />
          <Footer />
        </div>
      </div>
    </>
  );
}

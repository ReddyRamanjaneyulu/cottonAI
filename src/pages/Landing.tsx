import Navbar from"../components/Navbar";
import Hero from"../components/Hero";
import Stats from"../components/Stats";
import Features from"../components/Features";
import DiseaseGallery from "../components/DiseaseGallery";
import UploadSection from "../components/UploadSection";

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <DiseaseGallery />
      <UploadSection />
    </div>
  );
}
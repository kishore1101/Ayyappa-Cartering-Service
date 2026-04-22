import { Hero } from "../components/sections/Hero";
import { About } from "../components/sections/About";
import { ServicesGrid } from "../components/sections/ServicesGrid";
import { Highlights } from "../components/sections/Highlights";
import { Reviews } from "../components/sections/Reviews";
import { Features } from "../components/sections/Features";
import { Contact } from "../components/sections/Contact";
import { MenuCatalog } from "../components/sections/MenuCatalog";
import { GallerySection } from "../components/sections/GallerySection";
import { VideoSection } from "../components/sections/VideoSection";

export function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <About />
      <ServicesGrid />
      <VideoSection />
      <Highlights />
      <Reviews />
      <Features />
      <Contact />
    </div>
  );
}

export function Heritage() {
  return (
    <div className="flex flex-col pt-20">
      <About />
      <Highlights />
    </div>
  );
}

export function Services() {
  return (
    <div className="flex flex-col pt-20">
      <ServicesGrid />
      <Features />
    </div>
  );
}

export function Menus() {
  return (
    <div className="flex flex-col pt-20">
      <div className="pt-20 pb-4 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
          <span className="font-label text-secondary text-sm uppercase tracking-widest mb-4 block">Gastronomy</span>
          <h1 className="font-headline text-4xl md:text-5xl text-primary font-bold mb-6">Our Heritage Menu</h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-lg leading-relaxed font-light">Explore the rich flavors, carefully sourced ingredients, and meticulous preparation behind our most beloved dishes. Click any item for details.</p>
        </div>
      </div>
      <MenuCatalog />
      <Highlights />
    </div>
  );
}

export function Gallery() {
  return (
    <div className="flex flex-col pt-20">
      <GallerySection />
    </div>
  );
}

export function ReviewsPage() {
  return (
    <div className="flex flex-col min-h-[70vh] justify-center pt-20 bg-[#49000a]">
      <Reviews />
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="flex flex-col pt-20 bg-surface">
      <Contact />
    </div>
  );
}

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote: "Awesome food especially veg fish and sweets. The attention to detail in their presentation is unmatched. Truly the best in Chennai!",
    author: "Rajesh Kumar",
    role: "Wedding Client",
    initials: "RK"
  },
  {
    id: 2,
    quote: "Good quality and taste. The traditional flavors were perfectly maintained. My family was thoroughly impressed.",
    author: "Meenakshi S.",
    role: "Private Event",
    initials: "MS"
  },
  {
    id: 3,
    quote: "Hygienic and polite service. Very professional team. They managed the crowd gracefully and the food was served hot.",
    author: "Arun V.",
    role: "Corporate Banquet",
    initials: "AV"
  }
];

export function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 md:py-32 bg-[#49000a] text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary-container via-transparent to-transparent"></div>
      <div className="relative max-w-5xl mx-auto px-6 text-center max-w-[100vw]">
        <Quote size={48} className="text-secondary-container mb-12 mx-auto fill-secondary-container/20 opacity-80" />
        
        <div className="relative min-h-[250px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -50, filter: "blur(4px)" }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute w-full px-4 md:px-12"
            >
              <p className="font-headline text-2xl md:text-4xl italic leading-relaxed mb-10 font-light tracking-wide text-white/90">
                "{testimonials[currentIndex].quote}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-lg shadow-lg">
                  {testimonials[currentIndex].initials}
                </div>
                <div className="text-left">
                  <div className="font-bold font-headline text-lg text-white">{testimonials[currentIndex].author}</div>
                  <div className="text-sm text-secondary-container/80 font-medium tracking-wide uppercase">{testimonials[currentIndex].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Custom Navigation */}
        <div className="flex items-center justify-center gap-6 mt-16">
          <button 
            onClick={handlePrev}
            className="p-3 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white hover:bg-white/10 transition-all active:scale-95"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? "bg-secondary-container w-8" : "bg-white/30 hover:bg-white/60"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          <button 
            onClick={handleNext}
            className="p-3 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white hover:bg-white/10 transition-all active:scale-95"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}

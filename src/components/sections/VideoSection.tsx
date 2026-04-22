import { motion } from "motion/react";

export function VideoSection() {
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-primary">
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-50"
          poster="https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2000&auto=format&fit=crop"
        >
          {/* Using a reliable placeholder stock video of a restaurant/cooking setup */}
          <source src="https://cdn.pixabay.com/video/2016/08/22/4762-178873733_large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent mix-blend-multiply"></div>
      </div>
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <span className="font-label text-secondary-container text-sm md:text-base uppercase tracking-[0.2em] mb-4 block">
            Premium Experience
          </span>
          <h2 className="font-headline text-4xl md:text-6xl text-white font-bold leading-tight mb-8 drop-shadow-xl">
            Experience Our<br />Quality & Service
          </h2>
        </motion.div>
      </div>
    </section>
  );
}

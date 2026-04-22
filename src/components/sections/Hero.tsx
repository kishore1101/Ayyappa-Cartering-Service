import { motion } from "motion/react";
import { Phone } from "lucide-react";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden py-32">
      <div className="absolute inset-0 z-0 bg-black">
        {/* Adds a slow scale animation to simulate a premium Ken Burns parallax effect */}
        <motion.div 
          initial={{ scale: 1 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 15, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
          className="w-full h-full hero-gradient" 
        />
        <div className="absolute inset-0 bg-black/30 border-none"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 border-none"></div>
      </div>
      <div className="relative z-10 text-center px-4 sm:px-6 w-full max-w-6xl mx-auto mt-10 md:mt-20 flex flex-col items-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block font-label text-secondary-container text-xs md:text-sm uppercase tracking-[0.2em] mb-4 md:mb-6"
        >
          Established Tradition
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-headline text-white font-bold leading-[1.1] tracking-tight mb-6 md:mb-8 w-full"
          style={{ 
            textShadow: '0 4px 12px rgba(0,0,0,0.3)',
            fontSize: 'clamp(2.5rem, 8vw, 5.5rem)' 
          }}
        >
          Authentic Taste. <br className="hidden sm:block" />
          <span className="text-secondary-container">Premium Catering.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-surface-variant text-base sm:text-lg md:text-xl font-light tracking-wide mb-10 md:mb-12 max-w-3xl mx-auto italic px-4"
        >
          Tasty, Healthy, Quality and Perfect Service. Especially curated for Chennai's finest events.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center w-full px-4 sm:w-auto"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
            <a 
              href="tel:+919566010302"
              className="w-full sm:w-auto bg-secondary-container text-on-secondary-container px-8 md:px-10 py-4 min-h-[44px] rounded-full font-semibold flex items-center justify-center gap-3 shadow-lg text-base"
            >
              <Phone size={20} />
              Call Now
            </a>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
            <Link 
              to="/menus"
              className="w-full sm:w-auto border border-outline-variant/30 text-white backdrop-blur-md px-8 md:px-10 py-4 min-h-[44px] rounded-full font-semibold hover:bg-white/10 transition-all inline-flex justify-center text-base"
            >
              View Menu
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

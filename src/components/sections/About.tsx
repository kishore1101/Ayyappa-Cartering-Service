import { motion } from "motion/react";
import { BadgeCheck } from "lucide-react";

export function About() {
  return (
    <section className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl bg-white flex items-center justify-center border border-outline-variant/10">
            <img 
              src="/logo.webp" 
              alt="Sri Ayyappa Catering Service Logo" 
              className="w-4/5 h-4/5 object-contain"
            />
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-10 -right-10 w-64 h-64 bg-surface-container rounded-xl p-8 hidden md:block border border-outline-variant/20 shadow-xl"
          >
            <div className="text-primary font-headline text-4xl font-bold mb-2">24h</div>
            <div className="text-on-surface-variant font-label text-xs uppercase tracking-widest leading-relaxed">
              Round the clock service across Chennai city boundaries
            </div>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8"
        >
          <div className="h-px w-20 bg-secondary"></div>
          <h2 className="font-headline text-4xl md:text-5xl text-primary font-bold leading-tight">
            A Legacy of Pure Vegetarian Excellence
          </h2>
          <p className="text-on-surface-variant text-lg leading-relaxed font-light">
            Located in the heart of Sowcarpet, Sri Ayyappa Catering Service brings the soul of South Indian tradition to your doorstep. We curate gastronomic experiences that blend uncompromising hygiene with inherited family recipes.
          </p>
          <p className="text-on-surface-variant text-lg leading-relaxed font-light">
            Whether it's a grand wedding or an intimate family gathering, our commitment to "The Heritage Curator" ensures every morsel is a celebration of flavor and health.
          </p>
          <div className="flex items-center gap-4 text-tertiary font-medium">
            <BadgeCheck className="text-tertiary" size={24} />
            <span>100% Traditional Hygiene Standards</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

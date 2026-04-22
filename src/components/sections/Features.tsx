import { BadgeCheck, ShieldCheck, Wallet, Users } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: BadgeCheck,
    title: "Supreme Quality",
    desc: "Finest ingredients sourced daily for pure taste."
  },
  {
    icon: ShieldCheck,
    title: "Immaculate Hygiene",
    desc: "Strict sanitization protocols in our ISO-grade kitchen."
  },
  {
    icon: Wallet,
    title: "Luxury Affordability",
    desc: "Premium experiences tailored to your budget."
  },
  {
    icon: Users,
    title: "Expert Team",
    desc: "Passionate chefs with decades of heritage expertise."
  }
];

export function Features() {
  return (
    <section className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {features.map((feature, idx) => (
          <motion.div 
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="text-center group"
          >
            <div className="w-20 h-20 bg-surface-container rounded-[2rem] md:rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-container group-hover:text-white transition-colors shadow-sm">
              <feature.icon size={32} />
            </div>
            <h5 className="font-headline text-xl text-primary mb-3 font-bold">{feature.title}</h5>
            <p className="text-on-surface-variant text-sm font-light leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

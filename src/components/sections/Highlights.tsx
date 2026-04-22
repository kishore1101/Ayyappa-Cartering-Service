import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const highlights = [
  {
    title: "Signature Sambar Rice",
    desc: "Slow-cooked for 4 hours with hand-ground spices.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9d1A6cX7RRt8dj0KDEYO-YZGray2uHWY6vm3GOpurabmnRHYnNELK33-CJLQ2rhfRltEkZ0PykePIwbCPViQ3rWZRoDzpJFwj_M2u0UOzx2zdjkZEVCRONNNv8mrjNwew2fscPICddNKHP18-7OqaK5LOUPuenC7WgGt6PSeVqlI27fc7-HdBlB7LNHQjsQWX7QkV2bFvsn6e0q9GzGcRfzh4Df_8-IWGEGy2UvM0wMmL_5ZWdmSrUu-O1NPYyUAWe-dlDTzB2nCa"
  },
  {
    title: "Traditional Sweets",
    desc: "Ghee-rich delicacies that melt in your mouth.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQhhFb-qLYjx2r3rp_LRqf_oa6w22si2_flehmo5FFp_1H4ZF-6JAKA4xkvML937uTdCS3w-cPuACvu_TsAvPxS3v-Zt36_6gx9uv-XhlzIqRy05GnHXdOMQ6h07nygFerpE4KazvgkEF3vW-8x-hjYYdppAe_2hvEwDXiVBGyRDFG7rBX-muNpNOpAqe0jM58TgHpOfi7TLbSRe4JqCfoPVbAhbnUweFufwiNSYaI1paauPW4nK2p47OGozTU2K6qtNadnTx0aDsd"
  },
  {
    title: "Heritage Meals",
    desc: "The complete banana leaf experience redefined.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWHirxPaaSrQQ_3G2jDyIim50s10_9JDrP9YCPB_72bvsQ0Xrdn-D8rcO1agzNJop7EWTYfzSxasfSJzEEhDcezHiKk4-jvi9i6GDI7vR0DvvXHybt1Q1nCXXYngLib7DabQXGQblaCPG_q2SIds_UZm-8drflxr504iFLf3B6idq_sZemY8g2yUtRsLwdUtipyNdSPcnNEVPWDWXveR9xPgNgh-9oM6uOv2N5XmgoyMMGupTX0RVdeZUxNDHSKFIatNTnm_C2OdeI"
  }
];

export function Highlights() {
  return (
    <section className="py-32 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-end mb-16">
          <div className="max-w-xl">
            <h2 className="font-headline text-4xl text-primary font-bold mb-4">Culinary Highlights</h2>
            <p className="text-on-surface-variant">A glimpse into our most requested heritage recipes.</p>
          </div>
          <div className="hidden md:block">
            <Link to="/menus" className="text-primary font-semibold flex items-center gap-2 hover:translate-x-2 transition-transform group">
              Explore Full Menu <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {highlights.map((item, index) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: index === 1 ? 48 : 0 }} // Center item translated down based on the translation-y-12 in original
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`space-y-6 ${index === 1 ? 'md:translate-y-12' : ''}`}
            >
              <div className="aspect-square rounded-[2rem] md:rounded-full overflow-hidden border-[12px] border-surface-container-low shadow-xl">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-center">
                <h4 className="font-headline text-2xl text-primary mb-2">{item.title}</h4>
                <p className="text-on-surface-variant italic font-light">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

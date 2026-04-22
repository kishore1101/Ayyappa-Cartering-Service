import { motion } from "motion/react";

export function ServicesGrid() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <span className="font-label text-secondary text-sm uppercase tracking-widest mb-4 block">Our Offerings</span>
          <h2 className="font-headline text-4xl text-primary font-bold">Curated Event Catering</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto">
          {/* Wedding */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 group relative overflow-hidden rounded-xl bg-primary text-white h-[400px]"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJge-VUrOwpp64j5MGbKX1_yI_ipnJ9xkw1Q5GBiEaLQNK1rBE5ykreGB1oYvTLI-WpbXowKNZ19W4DICZHY0_1IJeTJ--rm9L_wKKtkD5iHJ-vgyvffqJy760xddEuXpNcDPdXXmTdubHkI4FxY8hZVhABakMG1ENlZaq5UI0NQPoXIXcBedymrEJpBuHJx1OZJ_CIH6xytDm8bdFWX61LjPLiaClxFegxhthdb1eBadDhaMT4F0fgm8ovK5Kt2eK4vaE_HRF2-rc" 
              alt="Grand traditional wedding hall" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"></div>
            <div className="absolute bottom-0 p-10">
              <h3 className="font-headline text-3xl mb-2">Wedding Excellence</h3>
              <p className="text-surface-variant/80 font-light max-w-md">The pinnacle of cultural celebration with bespoke menus and royal service.</p>
            </div>
          </motion.div>

          {/* Corporate */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 group relative overflow-hidden rounded-xl bg-surface-container-highest h-[400px]"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbd-KI9ha0neylPdLRtvtXVc8vGl-BTQ7cIp3GUIrBgJFHd7jf8pPxE7luknIArz1FBeQiOLB_PYAUZBGN1ft7WXSSnarJ6vm0TUTmR-q6SJsDQRLhSGJS8eDpfEz9zSSNKxT1GZseCu2TAdtqxxnv4_qY15TH8fHu4uT9ujOEgDbY3JN4bwHguOoU1acBWVeETcBSOEr58sJdjAs1ZlQPo-i9VxLFKivgMY1ScBUAR5GAlEjwJGevd-Iy7cYBA4Dv-wuOmsnjXkVr" 
              alt="Modern corporate dinner setup" 
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700" 
              referrerPolicy="no-referrer"
            />
            <div className="relative p-10 flex flex-col h-full justify-end">
              <h3 className="font-headline text-2xl text-primary mb-2">Corporate Dinners</h3>
              <p className="text-on-surface-variant text-sm">Professional service for board meetings and galas.</p>
            </div>
          </motion.div>

          {/* Family */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-4 group relative overflow-hidden rounded-xl bg-[#735c00] h-[400px]"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCA7QFxcetFp657M9jqgHrT-PhrMVskhNjtvTPlwlUhfDXcf_eoxG4nlODY2-id55CBaYooKtbXXOXO4LH_wfkctlZvu11kg20JqsZVzk6AIfxBFh62-gj9NhQhWLSsb7EmBgphZbGOuUI9fQ6oWp3ZXV0Yomsny4ef6DmBZZ_wuR2DGp6ePcFGHI_KDeFA_IzZuVSZxsbY4YRMqZAb6ATdMQ84eJsILVuBmt-BslL23pN2saLrb4rWoYqN5QU_zHSUlHBB0vqE3jPx" 
              alt="Intimate family gathering" 
              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-110 transition-transform duration-700 mix-blend-overlay" 
              referrerPolicy="no-referrer"
            />
            <div className="relative p-10 flex flex-col h-full justify-end text-white">
              <h3 className="font-headline text-2xl mb-2">Family Traditions</h3>
              <p className="text-white/80 text-sm">Housewarmings, birthdays, and festive family reunions.</p>
            </div>
          </motion.div>

          {/* Special Veg */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-8 group relative overflow-hidden rounded-xl bg-tertiary text-white h-[400px]"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCneeMAzZs9e6qmcQSoZxe_OkTkXd4k-L-5O9i0gJ8f8mZQbw2lErt9pnFBrZagQT6gin486Pdpm9ASXY0f-wpvXa9fKU2rAv0mXLFAww5g5F8QaYl137kJw2O96zSDpe_FW9Iq4qwZ6WBMzls0_HJLfYUaIKEuUTgNm3JCQLmGQn3GMuX-x7FliXWp_Q2KBI6UpuM1oCYbnrjrnUMWPxm3Vypw9OYI4SPp87CGdgriFpYKpJ_37IXA30rX0fBc2z4if-qKWUtSaVv" 
              alt="Special Veg meals" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-tertiary via-transparent to-transparent opacity-80"></div>
            <div className="absolute bottom-0 p-10 z-10">
              <h3 className="font-headline text-3xl mb-2">Special Veg Meals</h3>
              <p className="text-surface-variant/80 font-light max-w-md">Our signature gourmet vegetarian platters featuring exclusive delicacies.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

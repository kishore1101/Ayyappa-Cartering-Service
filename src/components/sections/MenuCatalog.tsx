import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { X, ChefHat, LeafyGreen } from "lucide-react";

type MenuItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  ingredients: string[];
  preparationNotes: string;
  image: string;
  price?: string;
};

const menuData: MenuItem[] = [
  {
    id: "sambar-rice",
    title: "Signature Sambar Rice",
    category: "Meals",
    description: "Our legendary rice dish cooked with hand-ground spices.",
    ingredients: ["Toor Dal", "Sona Masoori Rice", "Tamarind Extract", "Drumsticks", "Madras Onions", "Heritage Spice Blend", "Pure Cow Ghee"],
    preparationNotes: "Slow-cooked for 4 hours in traditional brass vessels to ensure the spices deeply infuse into the rice grains. Tempered with pure ghee, mustard seeds, and fresh curry leaves just before serving to release aromatics.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9d1A6cX7RRt8dj0KDEYO-YZGray2uHWY6vm3GOpurabmnRHYnNELK33-CJLQ2rhfRltEkZ0PykePIwbCPViQ3rWZRoDzpJFwj_M2u0UOzx2zdjkZEVCRONNNv8mrjNwew2fscPICddNKHP18-7OqaK5LOUPuenC7WgGt6PSeVqlI27fc7-HdBlB7LNHQjsQWX7QkV2bFvsn6e0q9GzGcRfzh4Df_8-IWGEGy2UvM0wMmL_5ZWdmSrUu-O1NPYyUAWe-dlDTzB2nCa",
    price: "₹350 / head"
  },
  {
    id: "heritage-thali",
    title: "Heritage Banana Leaf Meal",
    category: "Meals",
    description: "The complete South Indian feast experience redefined with over 24 distinct items.",
    ingredients: ["Ponni Rice", "Paruppu (Dal)", "Sambar", "Rasam", "Poriyal (Dry Veg)", "Kootu", "Pachadi", "Appalam", "Pickle", "Payasam"],
    preparationNotes: "A meticulously curated symphony of flavors balancing the six tastes (Arusuvai). Served sequentially on a fresh plantain leaf, ensuring each dish complements the next.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWHirxPaaSrQQ_3G2jDyIim50s10_9JDrP9YCPB_72bvsQ0Xrdn-D8rcO1agzNJop7EWTYfzSxasfSJzEEhDcezHiKk4-jvi9i6GDI7vR0DvvXHybt1Q1nCXXYngLib7DabQXGQblaCPG_q2SIds_UZm-8drflxr504iFLf3B6idq_sZemY8g2yUtRsLwdUtipyNdSPcnNEVPWDWXveR9xPgNgh-9oM6uOv2N5XmgoyMMGupTX0RVdeZUxNDHSKFIatNTnm_C2OdeI",
    price: "₹1,200 / head"
  },
  {
    id: "traditional-sweets",
    title: "Assorted Royal Sweets",
    category: "Sweets",
    description: "Ghee-rich, melt-in-your-mouth delicacies crafted by our master confectioners.",
    ingredients: ["Besan (Gram Flour)", "Pure Ghee", "Sugar", "Cardamom", "Cashews", "Almonds", "Edible Silver Foil", "Saffron"],
    preparationNotes: "Our Mysore Pak is porous, honeycombed, and dripping with ghee. Made using a rigorous temperature-controlled roasting process. The Badam Halwa is slow-stirred for hours until it reaches a translucent, golden perfection.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQhhFb-qLYjx2r3rp_LRqf_oa6w22si2_flehmo5FFp_1H4ZF-6JAKA4xkvML937uTdCS3w-cPuACvu_TsAvPxS3v-Zt36_6gx9uv-XhlzIqRy05GnHXdOMQ6h07nygFerpE4KazvgkEF3vW-8x-hjYYdppAe_2hvEwDXiVBGyRDFG7rBX-muNpNOpAqe0jM58TgHpOfi7TLbSRe4JqCfoPVbAhbnUweFufwiNSYaI1paauPW4nK2p47OGozTU2K6qtNadnTx0aDsd",
    price: "₹800 / kg"
  },
  {
    id: "special-veg",
    title: "Grand Banquet Sides",
    category: "Special Items",
    description: "Vibrant, textural preparations of seasonal vegetables.",
    ingredients: ["Seasonal Gourds", "Carrots", "Beans", "Fresh Coconut", "Cumin", "Green Chillies", "Coconut Oil", "Curd"],
    preparationNotes: "Vegetables are flash-steamed to retain their vibrant colors and crisp texture. Bound together with a coarse paste of fresh coconut and cumin, then finished with a drizzle of pure, unprocessed coconut oil and fresh curry leaves.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCneeMAzZs9e6qmcQSoZxe_OkTkXd4k-L-5O9i0gJ8f8mZQbw2lErt9pnFBrZagQT6gin486Pdpm9ASXY0f-wpvXa9fKU2rAv0mXLFAww5g5F8QaYl137kJw2O96zSDpe_FW9Iq4qwZ6WBMzls0_HJLfYUaIKEuUTgNm3JCQLmGQn3GMuX-x7FliXWp_Q2KBI6UpuM1oCYbnrjrnUMWPxm3Vypw9OYI4SPp87CGdgriFpYKpJ_37IXA30rX0fBc2z4if-qKWUtSaVv",
    price: "Custom Quote"
  },
  {
    id: "ghee-roast",
    title: "Crispy Ghee Roast Dosa",
    category: "Special Items",
    description: "Paper-thin, golden perfection served with a trio of heritage chutneys.",
    ingredients: ["Fermented Rice & Dal Batter", "Uthukuli Butter/Ghee", "Fenugreek Seeds", "Salt"],
    preparationNotes: "The batter is stone-ground and fermented naturally overnight. Spread paper-thin on specialized heavy cast-iron griddles and roasted with copious amounts of clarified butter until it shatters to the touch.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?q=80&w=2000&auto=format&fit=crop",
    price: "₹180 / plate"
  },
  {
    id: "filter-coffee",
    title: "Madras Filter Coffee",
    category: "Special Items",
    description: "The quintessential ending to any South Indian feast, frothy and aromatic.",
    ingredients: ["Peaberry Coffee Beans", "Chicory (15%)", "Full Cream Milk", "Cane Sugar"],
    preparationNotes: "Freshly roasted Peaberry beans are ground every morning. The decoction is slowly dripped using traditional brass filters, then mixed rigorously with boiling, full-fat milk to create a frothy crown. Served in traditional dabara sets.",
    image: "https://images.unsplash.com/photo-1596450514735-111a2fe02935?q=80&w=2000&auto=format&fit=crop",
    price: "₹60 / cup"
  }
];

export function MenuCatalog() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [activeTab, setActiveTab] = useState<string>("All");
  const [orderedItems, setOrderedItems] = useState<Set<string>>(new Set());

  const tabs = ["All", "Meals", "Sweets", "Special Items"];

  const filteredData = activeTab === "All" 
    ? menuData 
    : menuData.filter(item => item.category === activeTab);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedItem]);

  const toggleOrderItem = (e: React.MouseEvent, itemId: string) => {
    e.stopPropagation();
    const newOrdered = new Set(orderedItems);
    if (newOrdered.has(itemId)) {
      newOrdered.delete(itemId);
    } else {
      newOrdered.add(itemId);
    }
    setOrderedItems(newOrdered);
  };

  return (
    <section className="py-12 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* Categories Tab */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${
                activeTab === tab 
                  ? "bg-primary text-white shadow-md scale-105" 
                  : "bg-surface-container text-on-surface-variant hover:bg-primary/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence>
            {filteredData.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => setSelectedItem(item)}
                className="cursor-pointer group bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl transition-all duration-300 border border-outline-variant/10 flex flex-col"
              >
                <div className="h-56 md:h-64 overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-primary shadow-sm border border-white/20">
                    {item.price}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-xs font-label text-secondary uppercase tracking-widest block mb-2">{item.category}</span>
                    <h3 className="font-headline text-2xl text-primary font-bold mb-2 leading-tight">{item.title}</h3>
                    <p className="text-on-surface-variant font-light text-sm line-clamp-2 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant/20">
                    <div className="text-primary font-bold text-sm flex items-center justify-between">
                      <span className="flex items-center gap-1 group-hover:text-secondary transition-colors" onClick={() => setSelectedItem(item)}>
                        Explore Details <span className="text-lg translate-x-0 group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
                      </span>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => toggleOrderItem(e, item.id)}
                      className={`w-full py-2.5 rounded-xl font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2 ${
                        orderedItems.has(item.id)
                          ? "bg-secondary-container text-on-secondary-container hover:bg-secondary/40"
                          : "bg-primary/10 text-primary hover:bg-primary/20"
                      }`}
                    >
                      {orderedItems.has(item.id) ? "Added ✓" : "Add to Order"}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Overlay */}
        <AnimatePresence>
          {selectedItem && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedItem(null)}
                className="absolute inset-0 bg-on-surface/60 backdrop-blur-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-5xl max-h-[90vh] bg-surface rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row z-10 border border-white/20"
              >
                {/* Image side */}
                <div className="md:w-5/12 h-64 md:h-auto relative shrink-0">
                  <img 
                    src={selectedItem.image} 
                    alt={selectedItem.title} 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface/40 hidden md:block border-r border-outline-variant/20"></div>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-4 right-4 md:hidden bg-surface/80 backdrop-blur-md p-2 rounded-full text-primary shadow-sm"
                  >
                    <X size={20} />
                  </button>
                  <div className="absolute bottom-4 left-4 bg-surface/90 backdrop-blur-md px-4 py-2 rounded-full font-bold text-primary shadow-lg border border-white/20 text-sm">
                    {selectedItem.price}
                  </div>
                </div>
                
                {/* Content side */}
                <div className="md:w-7/12 p-6 md:p-12 overflow-y-auto flex flex-col custom-scrollbar">
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="hidden md:flex absolute top-6 right-6 bg-surface-container hover:bg-surface-variant p-2 rounded-full text-primary transition-colors hover:rotate-90 duration-300 shadow-sm"
                  >
                    <X size={24} />
                  </button>
                  
                  <div className="mb-6 md:mb-8 mt-2 md:mt-0">
                    <span className="text-sm font-label text-secondary uppercase tracking-widest block mb-2">{selectedItem.category}</span>
                    <h3 className="font-headline text-3xl md:text-4xl text-primary font-bold mb-4 leading-tight">{selectedItem.title}</h3>
                    <p className="text-on-surface-variant font-light text-lg md:text-xl italic leading-relaxed">{selectedItem.description}</p>
                  </div>
                  
                  <div className="space-y-8 mt-auto pt-6 border-t border-outline-variant/30">
                    <div>
                      <div className="flex items-center gap-3 mb-4 text-primary">
                        <LeafyGreen size={20} />
                        <h4 className="font-headline text-lg md:text-xl font-bold">Key Ingredients</h4>
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                        {selectedItem.ingredients.map(ing => (
                          <li key={ing} className="flex items-start gap-3 text-on-surface-variant font-light text-sm md:text-base">
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary-container inline-block mt-2 shrink-0"></span>
                            <span className="leading-snug">{ing}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-3 mb-4 text-primary">
                        <ChefHat size={20} />
                        <h4 className="font-headline text-lg md:text-xl font-bold">Preparation Notes</h4>
                      </div>
                      <p className="text-on-surface-variant font-light text-sm md:text-base leading-relaxed p-5 bg-surface-container-low rounded-2xl border border-secondary/10 shadow-sm">
                        {selectedItem.preparationNotes}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

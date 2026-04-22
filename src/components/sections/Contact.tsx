import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export function Contact() {
  const [formState, setFormState] = useState<'idle' | 'focus' | 'submitted'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitted');
    
    // Extract form data
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const eventType = formData.get('eventType');
    const guestCount = formData.get('guestCount');
    const message = formData.get('message');

    // Format WhatsApp message
    const whatsappMessage = `*New Catering Enquiry*%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Event Type:* ${eventType}%0A*Guest Count:* ${guestCount}%0A*Message:* ${message}`;
    
    // Open WhatsApp with pre-filled text
    const whatsappUrl = `https://wa.me/919566010302?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-24 bg-surface-container border-t border-outline-variant/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-10"
          >
            <div>
              <span className="font-label text-secondary text-sm uppercase tracking-widest mb-4 block">Reach Out</span>
              <h2 className="font-headline text-3xl md:text-5xl text-primary font-bold mb-6">Serving Chennai & Nearby Areas</h2>
              <p className="text-on-surface-variant text-base md:text-lg font-light leading-relaxed">
                Whether diagnosing a grand wedding or an intimate gathering, our team is ready to curate your perfect menu. 
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-surface shadow-sm border border-outline-variant/10">
                <div className="bg-primary/5 p-3 rounded-full text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h6 className="font-bold text-primary font-headline text-lg">Central Kitchen</h6>
                  <p className="text-on-surface-variant font-light mt-1 text-sm md:text-base leading-relaxed">Sowcarpet, Chennai, Tamil Nadu. Operations across the greater metropolitan area.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-surface shadow-sm border border-outline-variant/10">
                <div className="bg-primary/5 p-3 rounded-full text-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h6 className="font-bold text-primary font-headline text-lg">Service Hours</h6>
                  <p className="text-tertiary font-medium mt-1 text-sm md:text-base">Open 24 Hours • Everyday</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl shadow-lg overflow-hidden border border-outline-variant/20 mt-8" style={{ height: '280px' }}>
              <iframe
                title="Sri Ayyappa Catering Service Location"
                src="https://maps.google.com/maps?q=Sri+Ayyappa+Catering+Service,+Sowcarpet,+Chennai,+Tamil+Nadu&output=embed&z=15"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href="https://www.google.com/search?kgmid=/g/11gzmvs0zh&q=Sri+Ayyappa+Catering+Service"
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <MapPin size={15} />
              Open in Google Maps
            </a>

          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
             <div className="bg-surface p-6 md:p-10 rounded-3xl shadow-xl border border-outline-variant/20 h-full flex flex-col justify-center">
                <h3 className="font-headline text-3xl text-primary font-bold mb-2">Request a Quote</h3>
                <p className="text-on-surface-variant font-light mb-8 text-sm md:text-base">Provide us with your event details and we'll send a customized proposal.</p>
                
                {formState === 'submitted' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-secondary/10 text-secondary-container p-8 rounded-2xl border border-secondary/20 text-center flex flex-col items-center gap-4"
                  >
                    <div className="w-16 h-16 bg-secondary text-white rounded-full flex items-center justify-center mb-2 shadow-lg">
                      <MessageCircle size={32} />
                    </div>
                    <h4 className="font-headline text-2xl text-primary font-bold">Request Received</h4>
                    <p className="text-on-surface-variant text-lg">Thank you! Our event manager will contact you within 2 hours to finalize details.</p>
                  </motion.div>
                ) : (
                  <form 
                    onSubmit={handleSubmit} 
                    className="space-y-5"
                    onFocus={() => setFormState('focus')}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="group relative">
                        <input 
                          required
                          name="name"
                          type="text" 
                          placeholder="Your Full Name" 
                          className="w-full bg-surface-container rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all placeholder:text-on-surface-variant/50 border border-transparent focus:border-secondary/30"
                        />
                      </div>
                      <div className="group relative">
                        <input 
                          required
                          name="phone"
                          type="tel" 
                          placeholder="Phone Number" 
                          className="w-full bg-surface-container rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all placeholder:text-on-surface-variant/50 border border-transparent focus:border-secondary/30"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="group relative">
                        <input 
                          required
                          name="eventType"
                          type="text" 
                          placeholder="Event Type (e.g. Wedding)" 
                          className="w-full bg-surface-container rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all placeholder:text-on-surface-variant/50 border border-transparent focus:border-secondary/30"
                        />
                      </div>
                      <div className="group relative">
                        <input 
                          required
                          name="guestCount"
                          type="number" 
                          placeholder="Estimated Guest Count" 
                          className="w-full bg-surface-container rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all placeholder:text-on-surface-variant/50 border border-transparent focus:border-secondary/30"
                        />
                      </div>
                    </div>

                    <div className="group relative">
                      <textarea 
                        required
                        name="message"
                        placeholder="Any special requirements or messages..." 
                        rows={4}
                        className="w-full bg-surface-container rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all placeholder:text-on-surface-variant/50 border border-transparent focus:border-secondary/30 resize-none"
                      ></textarea>
                    </div>

                    <motion.button 
                      type="submit" 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      animate={formState === 'focus' ? { boxShadow: "0px 10px 30px rgba(184, 134, 11, 0.3)" } : {}}
                      className="w-full bg-gradient-to-r from-secondary to-secondary-container text-white py-5 rounded-xl font-bold text-lg hover:opacity-95 transition-all outline-none shadow-xl flex items-center justify-center gap-2 mt-4"
                    >
                      Request a Quote
                    </motion.button>
                  </form>
                )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

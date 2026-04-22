import { Link, Outlet, useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Instagram, Facebook, Phone, MessageCircle, Menu, X } from "lucide-react";

export function RootLayout() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false); // Close menu on route change
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Menus", path: "/menus" },
    { name: "Gallery", path: "/gallery" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-on-surface bg-surface w-full overflow-x-hidden">
      {/* Sticky Header */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/10" style={{ background: 'rgba(42,0,6,0.97)', backdropFilter: 'blur(16px)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 relative z-[60] min-w-0 pr-4">
            <img src="/logo.webp" alt="Sri Ayyappa Catering Logo" className="h-10 w-10 md:h-14 md:w-14 object-contain rounded-full shadow-sm shrink-0 bg-white p-0.5" />
            <span className="font-headline text-lg md:text-xl lg:text-2xl font-bold tracking-tight hidden sm:block truncate" style={{ color: '#f5c97a' }}>Sri Ayyappa Catering</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-1 justify-center">
            <nav className="flex gap-4 lg:gap-8 items-center font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  style={location.pathname === link.path ? { color: '#f5c97a' } : { color: 'rgba(255,255,255,0.85)' }}
                  className={cn(
                    "text-sm tracking-wide transition-colors whitespace-nowrap hover:opacity-100",
                    location.pathname === link.path ? "font-bold relative after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:rounded-full" : "opacity-80"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
          
          <div className="hidden md:flex items-center justify-end">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link 
                to="/contact" 
                className="px-5 lg:px-6 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-sm whitespace-nowrap inline-flex items-center justify-center min-w-[120px] border border-[#f5c97a]/60 hover:bg-[#f5c97a]/10"
                style={{ color: '#f5c97a' }}
              >
                Enquire Now
              </Link>
            </motion.div>
          </div>

          {/* Mobile Hamburger Button */}
          <button 
            className="md:hidden p-2 relative z-[60]"
            style={{ color: '#f5c97a' }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-in Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-50 bg-surface flex flex-col pt-24 px-6 pb-6 md:hidden"
          >
            <nav className="flex flex-col gap-6 font-headline text-2xl">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "py-2 border-b border-outline-variant/20 transition-colors",
                    location.pathname === link.path ? "text-secondary font-bold" : "text-on-surface-variant hover:text-primary"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="mt-4 bg-secondary-container text-on-secondary-container text-center py-4 rounded-xl font-bold font-sans text-lg shadow-sm"
              >
                Request a Quote
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sticky Actions (Mobile + Desktop) */}
      <div className="fixed bottom-6 right-4 md:right-8 z-[45] flex flex-col gap-3">
        <motion.a 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="https://wa.me/919566010302"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 md:w-14 md:h-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center relative group"
        >
          <MessageCircle className="w-6 h-6 md:w-7 md:h-7 fill-current" />
          <span className="absolute right-full mr-4 bg-surface text-on-surface text-xs font-bold px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block border border-outline-variant/10">WhatsApp Us</span>
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="tel:+919566010302"
          className="w-12 h-12 md:w-14 md:h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center relative group"
        >
          <Phone className="w-6 h-6 md:w-7 md:h-7" />
          <span className="absolute right-full mr-4 bg-surface text-on-surface text-xs font-bold px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block border border-outline-variant/10">Call Us</span>
        </motion.a>
      </div>

      <main className="flex-1 w-full max-w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-[#2a0006] text-white/90 border-t border-white/5 pt-16 pb-8 text-sm w-full">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col items-center text-center">
          <h3 className="font-headline text-2xl md:text-3xl font-bold mb-4">Sri Ayyappa Catering Service</h3>
          <p className="text-white/70 max-w-md mx-auto mb-8 font-light italic text-base">The Heritage Curator - Bringing authentic South Indian flavors to your celebrations since inception.</p>
          
          <div className="flex gap-4 justify-center mb-12">
            <a href="https://www.instagram.com/ayyappacaterers/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-surface/10 flex items-center justify-center hover:bg-secondary-container hover:text-on-secondary-container transition-colors text-white">
              <Instagram size={18} />
            </a>
            <a href="https://www.facebook.com/manikandangv777/about" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-surface/10 flex items-center justify-center hover:bg-secondary-container hover:text-on-secondary-container transition-colors text-white">
              <Facebook size={18} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full text-center border-t border-white/10 pt-12">
            <div>
              <h4 className="font-bold mb-4 text-secondary-container uppercase tracking-wider text-xs">Reach Us</h4>
              <ul className="space-y-3 font-light text-white/70 text-base">
                <li>Sowcarpet, Chennai</li>
                <li>Tamil Nadu, India</li>
                <li><a href="tel:+919566010302" className="hover:text-white transition-colors block mt-2">+91 95660 10302</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-secondary-container uppercase tracking-wider text-xs">Services</h4>
              <ul className="space-y-3 font-light text-white/70 text-base">
                <li><Link to="/services" className="hover:text-white transition-colors">Wedding Excellence</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Corporate Dinners</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Family Traditions</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Special Veg Meals</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-secondary-container uppercase tracking-wider text-xs">Quick Links</h4>
              <ul className="space-y-3 font-light text-white/70 text-base">
                <li><Link to="/menus" className="hover:text-white transition-colors">Digital Menu</Link></li>
                <li><Link to="/gallery" className="hover:text-white transition-colors">Event Gallery</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Request a Quote</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 text-xs text-white/40 pt-8 border-t border-white/10 w-full font-light">
            © {new Date().getFullYear()} Sri Ayyappa Catering Service. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

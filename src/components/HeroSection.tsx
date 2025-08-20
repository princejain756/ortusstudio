import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";
import necklaceHero from "@/assets/necklace-hero.jpg";
import { useState } from "react";
import ContactPopup from "./ContactPopup";

const HeroSection = () => {
  const [showContactPopup, setShowContactPopup] = useState(false);
  const [contactType, setContactType] = useState<'call' | 'whatsapp'>('whatsapp');

  const handleContactClick = (type: 'call' | 'whatsapp') => {
    setContactType(type);
    setShowContactPopup(true);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Enhanced Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(212,175,55,0.1) 30%, rgba(0,0,0,0.6) 100%), url(${necklaceHero})`,
        }}
      />
      
      {/* Premium Golden Mesh Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gold via-transparent to-gold animate-pulse"></div>
      </div>
      
      {/* Enhanced Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${i % 3 === 0 ? 'w-3 h-3 bg-gold' : i % 3 === 1 ? 'w-2 h-2 bg-gold-light' : 'w-1 h-1 bg-white'} opacity-40`}
            animate={{
              y: [-30, -120],
              x: [0, Math.sin(i) * 50],
              opacity: [0, 1, 0],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <div className="mb-8">
            <div className="relative">
              {/* Strong background circle for better visibility */}
              <div className="absolute inset-0 w-56 h-56 md:w-72 md:h-72 mx-auto bg-white/90 rounded-full shadow-2xl"></div>
              
              {/* Enhanced glow effect */}
              <div className="absolute inset-0 w-56 h-56 md:w-72 md:h-72 mx-auto bg-gold/30 rounded-full blur-3xl animate-pulse"></div>
              
              {/* Logo with enhanced styling */}
              <img
                src="/lovable-uploads/bfb0b345-3b88-4a6d-8128-d222c4830151.png"
                alt="Ortus Sstudio Logo"
                className="w-56 h-56 md:w-72 md:h-72 mx-auto mb-8 animate-float relative z-20 drop-shadow-[0_0_25px_rgba(255,215,0,0.9)] hover:scale-105 transition-transform duration-300"
              />
              
              {/* Additional highlight ring */}
              <div className="absolute inset-0 w-56 h-56 md:w-72 md:h-72 mx-auto border-4 border-gold/60 rounded-full animate-pulse"></div>
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-heading font-bold text-white mb-4 tracking-tight">
            Ortus Sstudio
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light tracking-wide mb-8">
            Where Timeless Elegance Meets Modern Craft
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button 
            variant="hero" 
            size="xl"
            className="min-w-[200px]"
            onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Star className="w-5 h-5" />
            Explore Collections
          </Button>
          <Button 
            variant="whatsapp" 
            size="xl"
            className="min-w-[80px] h-16 rounded-full p-0"
            onClick={() => handleContactClick('whatsapp')}
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-12"
        >
          <p className="text-white/70 text-sm tracking-widest uppercase">
            Handcrafted in Bangalore
          </p>
        </motion.div>
      </div>

      {/* Contact Popup */}
      <ContactPopup
        isOpen={showContactPopup}
        onClose={() => setShowContactPopup(false)}
        contactType={contactType}
      />
    </section>
  );
};

export default HeroSection;
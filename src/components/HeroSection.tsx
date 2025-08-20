import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";
import necklaceHero from "@/assets/necklace-hero.jpg";

const HeroSection = () => {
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
            <img
              src="/lovable-uploads/bfb0b345-3b88-4a6d-8128-d222c4830151.png"
              alt="Ortus Sstudio Logo"
              className="w-32 h-32 mx-auto mb-6 animate-float filter drop-shadow-2xl"
            />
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
            className="min-w-[200px]"
            onClick={() => window.open('https://wa.me/919361048370', '_blank')}
          >
            Contact Us on WhatsApp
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

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="w-1 h-3 bg-white/70 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
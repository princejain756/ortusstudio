import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import aboutImage from "@/assets/about-image.jpg";
import SectionBackground from "@/components/ui/section-background";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <SectionBackground variant="medium">
      <section id="about" ref={ref} className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              About <span className="text-gold">Us</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Based in Bangalore, Ortus Sstudio crafts exquisite jewellery blending tradition 
              with contemporary finesse. Our master artisans bring decades of expertise to 
              every piece, ensuring each creation tells a story of elegance and refinement.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Discover our timeless creations curated by <strong className="text-gold">Alka Nakhat</strong> and 
              <strong className="text-gold"> Rishi Nakhat</strong>, where every piece is a testament 
              to our commitment to excellence and artistry.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="bg-card p-4 rounded-lg shadow-elegant shimmer">
                <h3 className="font-heading font-semibold text-gold mb-2">Master Craftsmanship</h3>
                <p className="text-sm text-muted-foreground">Traditional techniques meet modern design</p>
              </div>
              <div className="bg-card p-4 rounded-lg shadow-elegant shimmer">
                <h3 className="font-heading font-semibold text-gold mb-2">Premium Materials</h3>
                <p className="text-sm text-muted-foreground">Only the finest gold and precious stones</p>
              </div>
            </div>
          </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <img
              src={aboutImage}
              alt="Luxury jewelry craftsmanship at Ortus Sstudio"
              className="w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-6 right-6 bg-gold text-foreground px-4 py-2 rounded-full text-sm font-medium shadow-luxury">
              Est. in Bangalore
            </div>
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-elegant">
              <div className="flex items-center space-x-3">
                <img
                  src="/lovable-uploads/bfb0b345-3b88-4a6d-8128-d222c4830151.png"
                  alt="Ortus Sstudio Logo"
                  className="w-8 h-8"
                />
                <div>
                  <p className="font-semibold text-foreground text-sm">Master Craftsmanship</p>
                  <p className="text-xs text-muted-foreground">Traditional techniques, modern excellence</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        </div>
      </div>
      </section>
    </SectionBackground>
  );
};

export default AboutSection;
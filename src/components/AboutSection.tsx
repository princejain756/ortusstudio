import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import aboutImage from "@/assets/about-image.jpg";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-20 px-6 gradient-subtle">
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
              Discover our timeless creations curated by <strong className="text-gold">Alka NakhAt</strong> and 
              <strong className="text-gold"> Rishi NakhAt</strong>, where every piece is a testament 
              to our commitment to excellence and artistry.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="bg-card p-4 rounded-lg shadow-elegant">
                <h3 className="font-heading font-semibold text-gold mb-2">Master Craftsmanship</h3>
                <p className="text-sm text-muted-foreground">Traditional techniques meet modern design</p>
              </div>
              <div className="bg-card p-4 rounded-lg shadow-elegant">
                <h3 className="font-heading font-semibold text-gold mb-2">Premium Materials</h3>
                <p className="text-sm text-muted-foreground">Only the finest gold and precious stones</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-lg shadow-luxury">
              <img
                src={aboutImage}
                alt="Luxury jewelry craftsmanship at Ortus Sstudio"
                className="w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 right-4 bg-gold text-foreground px-3 py-1 rounded-full text-sm font-medium">
                Est. in Bangalore
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
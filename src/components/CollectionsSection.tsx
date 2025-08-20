import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles } from "lucide-react";
import necklaceImage from "@/assets/necklace-hero.jpg";
import earringsImage from "@/assets/earrings-collection.jpg";
import braceletsImage from "@/assets/bracelets-collection.jpg";

const collections = [
  {
    image: necklaceImage,
    title: "Royal Necklaces",
    description: "Exquisite necklaces that embody royal elegance",
  },
  {
    image: earringsImage,
    title: "Exquisite Earrings",
    description: "Delicate earrings crafted with precision and care",
  },
  {
    image: braceletsImage,
    title: "Elegant Bracelets",
    description: "Sophisticated bracelets for the modern connoisseur",
  },
];

const CollectionsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="collections" ref={ref} className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Sparkles className="w-8 h-8 text-gold mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Our Signature <span className="text-gold">Collections</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Each piece is meticulously crafted to perfection, combining traditional artistry 
            with contemporary design to create timeless elegance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl hover-glow bg-card transform hover:scale-[1.02] transition-all duration-500">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                
                {/* Floating Logo */}
                <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                  <img
                    src="/lovable-uploads/bfb0b345-3b88-4a6d-8128-d222c4830151.png"
                    alt="Ortus Sstudio"
                    className="w-8 h-8"
                  />
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-heading font-bold mb-2 text-gold">
                    {collection.title}
                  </h3>
                  <p className="text-sm opacity-90 mb-3">
                    {collection.description}
                  </p>
                  <div className="w-12 h-0.5 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>

                {/* Card Content */}
                <div className="p-6 bg-gradient-card">
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2 group-hover:text-gold transition-colors">
                    {collection.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {collection.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
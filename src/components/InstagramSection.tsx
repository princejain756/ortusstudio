import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Instagram, ExternalLink } from "lucide-react";

const InstagramSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-20 px-6 gradient-subtle">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <Instagram className="w-12 h-12 text-gold mx-auto mb-6 animate-float" />
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Follow Us on <span className="text-gold">Instagram</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Stay updated with our latest collections, behind-the-scenes craftsmanship, 
            and exclusive pieces. Join our community of jewelry enthusiasts.
          </p>
          
          <div className="bg-card rounded-lg p-8 shadow-luxury mb-8">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-full flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-xl font-heading font-semibold text-foreground">@ortussstudio</h3>
                <p className="text-muted-foreground">Follow for daily inspiration</p>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 mb-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-square bg-muted rounded-lg animate-pulse" />
              ))}
            </div>
            
            <Button 
              variant="luxury" 
              size="lg"
              onClick={() => window.open('https://www.instagram.com/ortussstudio/', '_blank')}
            >
              <ExternalLink className="w-4 h-4" />
              Visit Our Instagram
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            #OrtusStudio #LuxuryJewellery #BangaloreJewellers #HandcraftedElegance
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramSection;
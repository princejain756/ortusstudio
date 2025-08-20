import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Instagram, Sparkles } from "lucide-react";
import SectionBackground from "@/components/ui/section-background";

const InstagramSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <SectionBackground variant="subtle">
      <section ref={ref} className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <Instagram className="w-16 h-16 text-gold mx-auto mb-6 animate-float" />
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Follow Our <span className="text-gold">Journey</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Discover our latest creations, behind-the-scenes craftsmanship, and exclusive collections on Instagram.
            </p>
          </motion.div>

          {/* Instagram Link Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-lg mx-auto"
          >
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl overflow-hidden border border-gray-200 p-8 text-center">
              {/* Profile Section */}
              <div className="mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-full p-1 mx-auto mb-4">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                    <img
                      src="/lovable-uploads/bfb0b345-3b88-4a6d-8128-d222c4830151.png"
                      alt="Ortus Sstudio"
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-2">@ortussstudio</h3>
                <p className="text-muted-foreground">Bangalore, India</p>
              </div>

              {/* Instagram Stats */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                {[
                  { number: "Follow", label: "Our Journey" },
                  { number: "Discover", label: "New Collections" },
                  { number: "Connect", label: "With Us" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-lg font-semibold text-gold mb-1">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Instagram Button */}
              <Button 
                variant="luxury" 
                size="lg"
                className="w-full text-lg py-6"
                onClick={() => window.open('https://www.instagram.com/ortussstudio/', '_blank')}
              >
                <Instagram className="w-6 h-6 mr-3" />
                Follow @ortussstudio on Instagram
              </Button>

              <p className="text-sm text-muted-foreground mt-4">
                Get exclusive access to our latest designs and craftsmanship stories
              </p>
            </div>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 text-center"
          >
            <div className="flex justify-center items-center space-x-4">
              <Sparkles className="w-6 h-6 text-gold animate-pulse" />
              <span className="text-muted-foreground text-sm">Real updates from our studio</span>
              <Sparkles className="w-6 h-6 text-gold animate-pulse" />
            </div>
          </motion.div>
        </div>
      </section>
    </SectionBackground>
  );
};

export default InstagramSection;
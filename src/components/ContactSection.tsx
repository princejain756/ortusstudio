import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import SectionBackground from "@/components/ui/section-background";
import ContactPopup from "./ContactPopup";

const contactInfo = [
  {
    icon: Phone,
    label: "Alka Nakhat",
    value: "+91 91630 48370",
    href: "tel:+919163048370",
  },
  {
    icon: Phone,
    label: "Rishi Nakhat",
    value: "+91 93311 13886",
    href: "tel:+919331113886",
  },
  {
    icon: Phone,
    label: "Office",
    value: "080-4990 5711",
    href: "tel:08049905711",
  },
  {
    icon: Mail,
    label: "Email",
    value: "ortussstudio@gmail.com",
    href: "mailto:ortussstudio@gmail.com",
  },
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [showContactPopup, setShowContactPopup] = useState(false);
  const [contactType, setContactType] = useState<'call' | 'whatsapp'>('whatsapp');

  const handleContactClick = (type: 'call' | 'whatsapp') => {
    setContactType(type);
    setShowContactPopup(true);
  };

  return (
    <SectionBackground variant="medium">
      <section id="contact" ref={ref} className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Get In <span className="text-gold">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visit our showroom in Bangalore or contact us to discuss your dream jewelry piece.
            We're here to bring your vision to life.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-heading font-semibold text-foreground mb-6">
              Contact Information
            </h3>
            
            <div className="space-y-4">
              {contactInfo.map((contact, index) => (
                <motion.a
                  key={index}
                  href={contact.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-4 p-4 bg-card rounded-lg shadow-elegant hover-glow transition-all group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <contact.icon className="w-5 h-5 text-gold group-hover:text-current" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{contact.label}</p>
                    <p className="text-muted-foreground group-hover:text-gold transition-colors">
                      {contact.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 bg-card rounded-lg shadow-elegant"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Branch Office</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    M.M Arcade, 64/5, C.T Street,<br />
                    3rd Floor, Bengaluru - 560002
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="pt-4"
            >
              <Button 
                variant="whatsapp" 
                size="lg" 
                className="w-full"
                onClick={() => handleContactClick('whatsapp')}
              >
                <MessageCircle className="w-5 h-5" />
                Chat with us on WhatsApp
              </Button>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[500px] rounded-lg overflow-hidden shadow-luxury"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjciTiA3N8KwMzUnNDAuNiJF!5e0!3m2!1sen!2sin!4v1643"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ortus Sstudio Location"
            />
          </motion.div>
        </div>
      </div>
      </section>

      {/* Contact Popup */}
      <ContactPopup
        isOpen={showContactPopup}
        onClose={() => setShowContactPopup(false)}
        contactType={contactType}
      />
    </SectionBackground>
  );
};

export default ContactSection;
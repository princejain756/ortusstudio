import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, MessageCircle, Sparkles, Crown, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ContactPopupProps {
  isOpen: boolean;
  onClose: () => void;
  contactType: 'call' | 'whatsapp';
}

const ContactPopup = ({ isOpen, onClose, contactType }: ContactPopupProps) => {
  const contacts = [
    {
      name: "Alka Nakhat",
      role: "Creative Director & Master Artisan",
      phone: "+91 91630 48370",
      whatsapp: "+91 91630 48370",
      avatar: "/lovable-uploads/bfb0b345-3b88-4a6d-8128-d222c4830151.png",
      specialty: "Design & Craftsmanship",
      experience: "15+ Years",
      accent: "from-rose-400 to-pink-500"
    },
    {
      name: "Rishi Nakhat",
      role: "Studio Director & Business Head",
      phone: "+91 93311 13886",
      whatsapp: "+91 93311 13886",
      avatar: "/lovable-uploads/bfb0b345-3b88-4a6d-8128-d222c4830151.png",
      specialty: "Business & Operations",
      experience: "12+ Years",
      accent: "from-blue-400 to-cyan-500"
    }
  ];

  const handleContact = (contact: typeof contacts[0]) => {
    if (contactType === 'whatsapp') {
      window.open(`https://wa.me/${contact.whatsapp.replace(/\s/g, '')}`, '_blank');
    } else {
      window.open(`tel:${contact.phone.replace(/\s/g, '')}`, '_blank');
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ 
              type: "spring", 
              damping: 25, 
              stiffness: 300,
              duration: 0.6
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
          >
            <div className="relative w-full max-w-2xl my-4">
              {/* Main Container */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-gray-50 to-white shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto">
                
                {/* Floating Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`absolute rounded-full ${
                        i % 4 === 0 ? 'w-2 h-2 bg-gold/30' : 
                        i % 4 === 1 ? 'w-1 h-1 bg-gold/20' : 
                        i % 4 === 2 ? 'w-3 h-3 bg-gold/25' : 
                        'w-1.5 h-1.5 bg-gold/15'
                      }`}
                      animate={{
                        y: [-20, -100],
                        x: [0, Math.sin(i) * 30],
                        opacity: [0, 1, 0],
                        scale: [0.8, 1.2, 0.8],
                      }}
                      transition={{
                        duration: 3 + (i % 2),
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut",
                      }}
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                    />
                  ))}
                </div>

                {/* Header */}
                <div className="relative p-4 sm:p-8 text-center border-b border-gray-100">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-gold via-yellow-400 to-orange-400 rounded-full p-1 mx-auto mb-4 sm:mb-6 shadow-2xl"
                  >
                    <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                      {contactType === 'whatsapp' ? (
                        <MessageCircle className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
                      ) : (
                        <Phone className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" />
                      )}
                    </div>
                  </motion.div>
                  
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2 sm:mb-3"
                  >
                    {contactType === 'whatsapp' ? 'Connect on WhatsApp' : 'Call Us'}
                  </motion.h2>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-muted-foreground text-base sm:text-lg"
                  >
                    Choose who you'd like to {contactType === 'whatsapp' ? 'message' : 'speak with'}
                  </motion.p>
                </div>

                {/* Contact Cards */}
                <div className="p-4 sm:p-8 space-y-4 sm:space-y-6">
                  {contacts.map((contact, index) => (
                    <motion.div
                      key={contact.name}
                      initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="group"
                    >
                      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 hover:border-gold/50 transition-all duration-500 hover:shadow-xl hover:shadow-gold/20">
                        
                        {/* Accent Border */}
                        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${contact.accent}`} />
                        
                        {/* Content */}
                        <div className="p-4 sm:p-6">
                          <div className="flex flex-col sm:flex-row sm:items-start space-y-4 sm:space-y-0 sm:space-x-4">
                            {/* Avatar */}
                            <div className="relative flex justify-center sm:justify-start">
                              <div className="w-16 h-16 bg-gradient-to-br from-gold/20 to-yellow-400/20 rounded-full p-1">
                                <img
                                  src={contact.avatar}
                                  alt={contact.name}
                                  className="w-full h-full rounded-full object-cover"
                                />
                              </div>
                              <div className="absolute -top-1 -right-1 w-6 h-6 bg-gold rounded-full flex items-center justify-center">
                                <Crown className="w-3 h-3 text-white" />
                              </div>
                            </div>
                            
                            {/* Info */}
                            <div className="flex-1 min-w-0 text-center sm:text-left">
                              <h3 className="text-xl font-heading font-bold text-foreground mb-1 group-hover:text-gold transition-colors">
                                {contact.name}
                              </h3>
                              <p className="text-sm text-muted-foreground mb-2">
                                {contact.role}
                              </p>
                              <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 text-sm">
                                <span className="flex items-center justify-center sm:justify-start space-x-1 text-gold">
                                  <Star className="w-3 h-3 fill-current" />
                                  <span>{contact.specialty}</span>
                                </span>
                                <span className="text-muted-foreground">
                                  {contact.experience}
                                </span>
                              </div>
                            </div>
                            
                            {/* Phone Number & Button */}
                            <div className="text-center sm:text-right space-y-3">
                              <p className="text-lg font-semibold text-foreground">
                                {contact.phone}
                              </p>
                              <Button
                                onClick={() => handleContact(contact)}
                                className={`w-full sm:w-auto ${
                                  contactType === 'whatsapp' 
                                    ? 'bg-green-600 hover:bg-green-700' 
                                    : 'bg-blue-600 hover:bg-blue-700'
                                } text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                              >
                                {contactType === 'whatsapp' ? (
                                  <>
                                    <MessageCircle className="w-4 h-4 mr-2" />
                                    WhatsApp
                                  </>
                                ) : (
                                  <>
                                    <Phone className="w-4 h-4 mr-2" />
                                    Call Now
                                  </>
                                )}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Footer */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="p-4 sm:p-6 bg-gradient-to-r from-gray-50 to-white border-t border-gray-100 text-center"
                >
                  <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                    <Sparkles className="w-4 h-4 text-gold" />
                    <span className="text-sm">Choose your preferred contact person</span>
                    <Sparkles className="w-4 h-4 text-gold" />
                  </div>
                </motion.div>
              </div>

              {/* Close Button */}
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 }}
                onClick={onClose}
                className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-2xl border-2 border-gray-200 hover:border-gold/50 flex items-center justify-center text-gray-600 hover:text-gold transition-all duration-300 transform hover:scale-110"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContactPopup;


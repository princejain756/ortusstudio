import { motion } from "framer-motion";
import { Instagram, MessageCircle, Mail, Heart } from "lucide-react";
import footerImage from "@/assets/footer.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Instagram,
      href: "https://www.instagram.com/ortussstudio/",
      label: "Instagram",
    },
    {
      icon: MessageCircle,
      href: "https://wa.me/919361048370",
      label: "WhatsApp",
    },
    {
      icon: Mail,
      href: "mailto:ortussstudio@gmail.com",
      label: "Email",
    },
  ];

  return (
    <footer
      className="text-secondary-foreground py-12 px-6 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${footerImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex justify-center mb-4">
            <img
              src="/lovable-uploads/bfb0b345-3b88-4a6d-8128-d222c4830151.png"
              alt="Ortus Sstudio Logo"
              className="w-16 h-16 animate-float"
            />
          </div>
          <h3 className="text-3xl font-heading font-bold text-gold mb-4">
            Ortus Sstudio
          </h3>
          <p className="text-secondary-foreground/80 mb-8 max-w-md mx-auto">
            Crafting timeless elegance with modern sophistication in the heart of Bangalore.
          </p>

          <div className="flex justify-center space-x-6 mb-8">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center hover:bg-gold hover:text-secondary transition-all duration-300 group"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <link.icon className="w-5 h-5 text-gold group-hover:text-secondary" />
                <span className="sr-only">{link.label}</span>
              </motion.a>
            ))}
          </div>

          <div className="border-t border-secondary-foreground/20 pt-8">
            <p className="text-secondary-foreground/60 text-sm flex items-center justify-center">
              © {currentYear} Ortus Sstudio 
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
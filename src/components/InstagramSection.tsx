import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Instagram, Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import insta1 from "@/assets/insta-1.jpg";
import insta2 from "@/assets/insta-2.jpg";
import insta3 from "@/assets/insta-3.jpg";
import insta4 from "@/assets/insta-4.jpg";
import insta5 from "@/assets/insta-5.jpg";
import insta6 from "@/assets/insta-6.jpg";

const instagramPosts = [
  {
    id: 1,
    image: insta1,
    likes: 2847,
    caption: "Exquisite diamond ring crafted with precision ✨ #LuxuryJewellery #Handcrafted",
    timeAgo: "2h",
  },
  {
    id: 2,
    image: insta2,
    likes: 1923,
    caption: "Behind the scenes: Our master artisan at work 👨‍🎨 #Craftsmanship #Process",
    timeAgo: "5h",
  },
  {
    id: 3,
    image: insta3,
    likes: 3156,
    caption: "Pure elegance in gold 💛 Available now at our Bangalore studio",
    timeAgo: "1d",
  },
  {
    id: 4,
    image: insta4,
    likes: 2234,
    caption: "Intricate details that make the difference ✨ #DetailedCraftsmanship",
    timeAgo: "2d",
  },
  {
    id: 5,
    image: insta5,
    likes: 4127,
    caption: "Elegance personified 👑 Our jewelry tells your story",
    timeAgo: "3d",
  },
  {
    id: 6,
    image: insta6,
    likes: 1876,
    caption: "Collection showcase: Where tradition meets modernity ✨",
    timeAgo: "4d",
  },
];

const InstagramSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 px-6 gradient-subtle">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Instagram className="w-12 h-12 text-gold mx-auto mb-6 animate-float" />
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Follow Our <span className="text-gold">Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get an inside look at our craftsmanship process, latest collections, and the stories behind each piece.
          </p>
        </motion.div>

        {/* Instagram Feed Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200"
        >
          {/* Phone Header */}
          <div className="bg-black text-white text-center py-2 text-sm font-medium">
            <div className="flex justify-center items-center space-x-2">
              <div className="w-4 h-4 bg-white rounded-full"></div>
              <span>Instagram</span>
            </div>
          </div>

          {/* Instagram Header */}
          <div className="bg-white border-b border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-full p-0.5">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                    <img
                      src="/lovable-uploads/bfb0b345-3b88-4a6d-8128-d222c4830151.png"
                      alt="Ortus Sstudio"
                      className="w-6 h-6 rounded-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-black">ortussstudio</h3>
                  <p className="text-xs text-gray-500">Bangalore</p>
                </div>
              </div>
              <MoreHorizontal className="w-5 h-5 text-black" />
            </div>
          </div>

          {/* Instagram Posts Grid */}
          <div className="bg-white">
            {instagramPosts.slice(0, 2).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="border-b border-gray-100"
              >
                {/* Post Image */}
                <div className="relative">
                  <img
                    src={post.image}
                    alt={`Instagram post ${post.id}`}
                    className="w-full aspect-square object-cover"
                  />
                </div>

                {/* Post Actions */}
                <div className="p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-4">
                      <Heart className="w-6 h-6 text-black hover:text-red-500 cursor-pointer transition-colors" />
                      <MessageCircle className="w-6 h-6 text-black cursor-pointer" />
                      <Send className="w-6 h-6 text-black cursor-pointer" />
                    </div>
                    <Bookmark className="w-6 h-6 text-black cursor-pointer" />
                  </div>

                  {/* Likes */}
                  <p className="font-semibold text-sm text-black mb-1">
                    {post.likes.toLocaleString()} likes
                  </p>

                  {/* Caption */}
                  <p className="text-sm text-black mb-1">
                    <span className="font-semibold">ortussstudio</span> {post.caption}
                  </p>

                  {/* Time */}
                  <p className="text-xs text-gray-500 uppercase tracking-wide">
                    {post.timeAgo} ago
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More Button */}
          <div className="p-4 bg-white">
            <Button 
              variant="luxury" 
              size="sm"
              className="w-full"
              onClick={() => window.open('https://www.instagram.com/ortussstudio/', '_blank')}
            >
              <Instagram className="w-4 h-4" />
              Follow @ortussstudio
            </Button>
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 grid grid-cols-3 gap-6 max-w-md mx-auto"
        >
          {[
            { number: "15K+", label: "Followers" },
            { number: "500+", label: "Posts" },
            { number: "98%", label: "Satisfaction" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-gold mb-1">{stat.number}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Instagram Grid Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-heading font-semibold text-center text-foreground mb-8">
            Recent Posts
          </h3>
          <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
            {instagramPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="aspect-square group cursor-pointer overflow-hidden rounded-lg shadow-elegant hover-glow"
                onClick={() => window.open('https://www.instagram.com/ortussstudio/', '_blank')}
              >
                <img
                  src={post.image}
                  alt={`Instagram post ${post.id}`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="flex items-center space-x-4 text-white">
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4 fill-current" />
                      <span className="text-sm font-medium">{(post.likes / 1000).toFixed(1)}k</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramSection;
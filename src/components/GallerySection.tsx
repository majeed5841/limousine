"use client";

import { motion, useState } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80",
    title: "Luxury Fleet",
    category: "Vehicles",
  },
  {
    src: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
    title: "Premium Interiors",
    category: "Interior",
  },
  {
    src: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80",
    title: "Party Bus",
    category: "Vehicles",
  },
  {
    src: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
    title: "Cadillac Escalade",
    category: "Vehicles",
  },
  {
    src: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80",
    title: "Mercedes S-Class",
    category: "Vehicles",
  },
  {
    src: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80",
    title: "Stretch Limo",
    category: "Vehicles",
  },
  {
    src: "https://images.unsplash.com/photo-1596701744191-ef71ad21d6b6?w=800&q=80",
    title: "Las Vegas Strip",
    category: "Experience",
  },
  {
    src: "https://images.unsplash.com/photo-1631295868223-63265b40d9f4?w=800&q=80",
    title: "Rolls-Royce Phantom",
    category: "Vehicles",
  },
  {
    src: "https://images.unsplash.com/photo-1552596488-cd0c8a8b8f2b?w=800&q=80",
    title: "Professional Chauffeur",
    category: "Service",
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    title: "Wedding Service",
    category: "Events",
  },
  {
    src: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?w=800&q=80",
    title: "VIP Experience",
    category: "Events",
  },
  {
    src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
    title: "Airport Transfer",
    category: "Service",
  },
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Vehicles", "Interior", "Service", "Events", "Experience"];

  const filteredImages = filter === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-jet via-navy/20 to-jet" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold uppercase tracking-widest text-sm font-medium">
            Gallery
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-6">
            Explore Our <span className="gold-text">Fleet & Experiences</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Take a closer look at our premium vehicles and the exceptional experiences we provide.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full text-sm uppercase tracking-wider transition-all ${
                filter === category
                  ? "bg-gradient-to-r from-gold to-gold-light text-jet font-semibold"
                  : "glass text-gray-300 hover:text-gold hover:border-gold/50"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
              onClick={() => setSelectedImage(index)}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${image.src}')` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-jet/90 via-jet/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-gold text-xs uppercase tracking-wider mb-1">{image.category}</p>
                <h3 className="text-white font-semibold text-sm">{image.title}</h3>
              </div>

              {/* Zoom Icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-4 h-4 text-gold" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <button className="px-8 py-4 border border-gold/50 text-gold font-semibold rounded-full text-sm uppercase tracking-wider hover:bg-gold/10 transition-colors">
            View Complete Gallery
          </button>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="w-full aspect-video bg-cover bg-center rounded-2xl"
              style={{ 
                backgroundImage: `url('${galleryImages[selectedImage].src.replace('w=800', 'w=1600')}')`,
              }}
            />
            
            <div className="mt-4 text-center">
              <p className="text-gold text-sm uppercase tracking-wider">
                {galleryImages[selectedImage].category}
              </p>
              <h3 className="text-white font-display text-xl font-bold">
                {galleryImages[selectedImage].title}
              </h3>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

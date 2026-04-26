"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Users, Luggage, Gauge } from "lucide-react";

const fleetData = [
  {
    name: "Cadillac Escalade ESV",
    category: "Luxury SUV",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80",
    passengers: 6,
    luggage: 4,
    price: "From $150/hr",
  },
  {
    name: "Lincoln Navigator L",
    category: "Premium SUV",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80",
    passengers: 7,
    luggage: 5,
    price: "From $175/hr",
  },
  {
    name: "Mercedes-Benz S-Class",
    category: "Luxury Sedan",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&q=80",
    passengers: 3,
    luggage: 2,
    price: "From $200/hr",
  },
  {
    name: "Stretch Limousine",
    category: "Classic Limo",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&q=80",
    passengers: 10,
    luggage: 6,
    price: "From $250/hr",
  },
  {
    name: "Party Bus",
    category: "Group Transport",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&q=80",
    passengers: 20,
    luggage: 10,
    price: "From $350/hr",
  },
  {
    name: "Rolls-Royce Phantom",
    category: "Ultra Luxury",
    image: "https://images.unsplash.com/photo-1631295868223-63265b40d9f4?w=600&q=80",
    passengers: 3,
    luggage: 2,
    price: "From $500/hr",
  },
];

export default function FleetSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], ["50px", "-50px"]);

  return (
    <section id="fleet" ref={containerRef} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          style={{ y: titleY }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-widest text-sm font-medium"
          >
            Our Fleet
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-bold mt-4"
          >
            Choose Your <span className="gold-text">Perfect Ride</span>
          </motion.h2>
        </motion.div>

        {/* Fleet Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fleetData.map((vehicle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="luxury-card group relative bg-navy/50 rounded-2xl overflow-hidden border border-white/5"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${vehicle.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 glass rounded-full text-xs uppercase tracking-wider">
                  {vehicle.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="font-display text-xl font-bold">{vehicle.name}</h3>
                
                {/* Features */}
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{vehicle.passengers}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Luggage className="w-4 h-4" />
                    <span>{vehicle.luggage}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Gauge className="w-4 h-4" />
                    <span>Premium</span>
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="text-gold font-semibold">{vehicle.price}</span>
                  <motion.button
                    className="px-4 py-2 bg-gold/10 text-gold rounded-full text-sm font-medium hover:bg-gold/20 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Book Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <button className="px-8 py-4 border border-gold/50 text-gold font-semibold rounded-full text-sm uppercase tracking-wider hover:bg-gold/10 transition-colors">
            View Complete Fleet
          </button>
        </motion.div>
      </div>
    </section>
  );
}

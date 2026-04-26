"use client";

import { motion } from "framer-motion";
import { Star, Award, Shield, Clock } from "lucide-react";

export default function TrustBar() {
  const features = [
    { icon: Star, text: "5-Star Rated Service", subtext: "1000+ Reviews" },
    { icon: Award, text: "Award Winning", subtext: "Best in Vegas 2024" },
    { icon: Shield, text: "Fully Insured", subtext: "Licensed & Certified" },
    { icon: Clock, text: "24/7 Availability", subtext: "Always On Time" },
  ];

  return (
    <section className="py-16 border-y border-white/5 bg-navy/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <motion.div
                className="w-14 h-14 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center mb-4 group-hover:from-gold/30 group-hover:to-gold/10 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <feature.icon className="w-6 h-6 text-gold" />
              </motion.div>
              <h3 className="font-semibold text-white mb-1">{feature.text}</h3>
              <p className="text-sm text-gray-400">{feature.subtext}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

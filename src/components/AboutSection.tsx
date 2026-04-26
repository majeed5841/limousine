"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CheckCircle } from "lucide-react";

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.3, 0.6], [0, 1, 1]);

  const highlights = [
    "Professional, background-checked chauffeurs",
    "Impeccably maintained luxury fleet",
    "Personalized service for every client",
    "Punctual and reliable transportation",
  ];

  return (
    <section id="about" ref={containerRef} className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-jet via-navy/20 to-jet" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            style={{ y: yImage }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1552596488-cd0c8a8b8f2b?w=800&q=80')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-jet via-transparent to-transparent" />
              
              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute bottom-8 left-8 right-8 glass rounded-xl p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
                    <span className="text-jet font-display font-bold text-2xl">10+</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Years of Excellence</p>
                    <p className="text-sm text-gray-400">Serving Las Vegas since 2014</p>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-gold/30 rounded-tr-3xl" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-gold/30 rounded-bl-3xl" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            style={{ opacity: opacityText }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gold uppercase tracking-widest text-sm font-medium">
                About Eagle Limo
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-6">
                Redefining Luxury <span className="gold-text">Transportation</span>
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                At Eagle Limo Las Vegas, we don't just provide rides – we craft 
                unforgettable experiences. Our commitment to excellence has made us 
                the preferred choice for discerning travelers who demand nothing but 
                the best.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-gray-300">{item}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <button className="btn-glow px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-jet font-semibold rounded-full text-sm uppercase tracking-wider mt-4">
                Learn More About Us
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

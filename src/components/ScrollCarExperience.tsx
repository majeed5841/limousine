"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ScrollCarExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Car moves horizontally across screen
  const carX = useTransform(scrollYProgress, [0, 1], ["-50%", "150%"]);
  const carOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  
  // Parallax background elements
  const bgSpeed1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const bgSpeed2 = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const bgSpeed3 = useTransform(scrollYProgress, [0, 1], ["0%", "-45%"]);

  return (
    <section
      ref={containerRef}
      className="relative h-[100vh] overflow-hidden flex items-center"
    >
      {/* Layered Parallax Background */}
      <motion.div
        style={{ y: bgSpeed1 }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1596701744191-ef71ad21d6b6?w=1920&q=80')`,
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: bgSpeed2 }}
        className="absolute inset-0 z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-jet via-jet/80 to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: bgSpeed3 }}
        className="absolute inset-0 z-10"
      >
        {/* City lights effect */}
        <div className="absolute right-0 top-0 w-1/2 h-full">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-gold/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: Math.random() * 2 + 1,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Moving Car */}
      <motion.div
        style={{ x: carX, opacity: carOpacity }}
        className="relative z-20 w-[800px] h-[400px]"
      >
        <div
          className="w-full h-full bg-contain bg-no-repeat bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&q=80')`,
            filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5))",
          }}
        />
        
        {/* Light trails effect */}
        <motion.div
          className="absolute bottom-10 left-0 w-full h-1"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(200, 162, 74, 0.5), transparent)",
          }}
          animate={{
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      </motion.div>

      {/* Text Content */}
      <div className="absolute left-8 lg:left-16 z-30 max-w-xl">
        <motion.span
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-gold uppercase tracking-widest text-sm font-medium"
        >
          The Experience
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6"
        >
          Glide Through <span className="gold-text">Las Vegas</span> in Style
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-300 text-lg"
        >
          Feel the power of luxury as you cruise down the Strip. Every journey 
          becomes an unforgettable experience with Eagle Limo.
        </motion.p>
      </div>

      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 z-40 pointer-events-none bg-gradient-to-t from-jet via-transparent to-jet" />
    </section>
  );
}

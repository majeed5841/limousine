"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Star } from "lucide-react";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scaleHero = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  const words = ["Luxury", "Limo", "Services", "in", "Las Vegas"];

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Animated Background */}
      <motion.div
        style={{ y: yBackground, scale: scaleHero }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-jet/70 via-jet/50 to-jet" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-jet/20 to-jet/80" />
      </motion.div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/30 rounded-full"
            initial={{
              x: Math.random() * 100 + "vw",
              y: Math.random() * 100 + "vh",
              opacity: 0,
            }}
            animate={{
              y: [null, Math.random() * -100 - 50],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        style={{ opacity: opacityHero }}
        className="relative z-20 text-center px-4 max-w-5xl mx-auto"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-6 px-4 py-2 glass rounded-full"
        >
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-gold text-gold" />
            ))}
          </div>
          <span className="text-sm text-gray-300">#1 Rated in Las Vegas</span>
        </motion.div>

        {/* Headline with stagger animation */}
        <motion.h1
          className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-tight mb-6"
        >
          <div className="overflow-hidden">
            {words.map((word, index) => (
              <motion.span
                key={index}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.5 + index * 0.1,
                  ease: [0.33, 1, 0.68, 1],
                }}
                className={`inline-block mr-3 ${
                  word === "Las Vegas" ? "gold-text" : ""
                }`}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10"
        >
          Experience the epitome of luxury transportation. Professional chauffeurs,
          premium fleet, and unforgettable journeys through the entertainment capital.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            className="btn-glow px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-jet font-semibold rounded-full text-lg uppercase tracking-wider shadow-lg shadow-gold/20"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 40px rgba(200, 162, 74, 0.5)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            Book Your Ride
          </motion.button>
          <motion.button
            className="px-8 py-4 border border-gold/50 text-gold font-semibold rounded-full text-lg uppercase tracking-wider hover:bg-gold/10 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Fleet
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "10+", label: "Years Experience" },
            { value: "50+", label: "Luxury Vehicles" },
            { value: "10K+", label: "Happy Clients" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-2xl sm:text-3xl font-display font-bold gold-text">
                {stat.value}
              </div>
              <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-400 uppercase tracking-widest">
            Scroll
          </span>
          <ArrowDown className="w-5 h-5 text-gold" />
        </motion.div>
      </motion.div>

      {/* Animated Car on Scroll Start */}
      <motion.div
        style={{
          x: useTransform(scrollYProgress, [0, 0.2], ["-100%", "0%"]),
          opacity: useTransform(scrollYProgress, [0, 0.1, 0.2], [0, 1, 0]),
        }}
        className="absolute bottom-0 left-0 z-10 pointer-events-none"
      >
        <div className="w-[600px] h-[300px] relative">
          <div
            className="absolute inset-0 bg-contain bg-no-repeat bg-bottom"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80')`,
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}

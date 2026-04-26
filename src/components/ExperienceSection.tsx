"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Star, Crown, Sparkles, Zap } from "lucide-react";

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["50px", "-50px"]);
  const opacityImage = useTransform(scrollYProgress, [0, 0.5], [0.5, 1]);

  const features = [
    {
      icon: Crown,
      title: "Ride Like Royalty",
      description: "Treat yourself to the VIP experience you deserve.",
    },
    {
      icon: Sparkles,
      title: "Impeccable Service",
      description: "Every detail perfected for your comfort and satisfaction.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Prompt pickups and efficient routes throughout Vegas.",
    },
    {
      icon: Star,
      title: "5-Star Rated",
      description: "Consistently rated as the best limo service in Las Vegas.",
    },
  ];

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ opacity: opacityImage }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-jet via-jet/80 to-jet" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <motion.div
            style={{ y: yText }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gold uppercase tracking-widest text-sm font-medium">
                The Eagle Experience
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6">
                Ride Like <span className="gold-text">Royalty</span> in Las Vegas
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                From the moment you book with Eagle Limo, you&apos;re not just getting a ride – 
                you&apos;re embarking on a journey of unparalleled luxury. Our meticulously 
                maintained fleet and professional chauffeurs ensure every moment exceeds expectations.
              </p>
            </motion.div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-xl p-6 border border-white/5 hover:border-gold/30 transition-all duration-300 group"
                >
                  <motion.div
                    className="w-12 h-12 rounded-lg bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center mb-4 group-hover:from-gold/30 group-hover:to-gold/10 transition-all duration-300"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <feature.icon className="w-6 h-6 text-gold" />
                  </motion.div>
                  <h3 className="font-display text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <button className="btn-glow px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-jet font-semibold rounded-full text-sm uppercase tracking-wider">
                Discover More
              </button>
            </motion.div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-jet via-transparent to-transparent" />
              
              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-8 left-8 right-8 glass rounded-xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-display font-bold gold-text">98%</p>
                    <p className="text-sm text-gray-400">Client Satisfaction</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-32 h-32 border-t-2 border-r-2 border-gold/30 rounded-tr-3xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-b-2 border-l-2 border-gold/30 rounded-bl-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

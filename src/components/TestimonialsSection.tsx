"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Michael R.",
    location: "Los Angeles, CA",
    rating: 5,
    text: "Absolutely phenomenal service! Our chauffeur was professional, punctual, and the vehicle was immaculate. Made our Vegas trip truly special.",
    event: "Corporate Event",
  },
  {
    name: "Sarah & James T.",
    location: "New York, NY",
    rating: 5,
    text: "Perfect for our wedding day! The team went above and beyond to ensure everything ran smoothly. Highly recommend for any special occasion.",
    event: "Wedding",
  },
  {
    name: "David K.",
    location: "Chicago, IL",
    rating: 5,
    text: "Best limo service in Vegas, hands down. We've used them multiple times for conventions and they never disappoint.",
    event: "Business Travel",
  },
  {
    name: "Emily W.",
    location: "Miami, FL",
    rating: 5,
    text: "The party bus was incredible for our bachelorette weekend! Clean, spacious, and our driver was so accommodating.",
    event: "Bachelorette Party",
  },
  {
    name: "Robert M.",
    location: "Dallas, TX",
    rating: 5,
    text: "Airport transfer was seamless. Flight was delayed but they tracked it and were there when we landed. True professionals.",
    event: "Airport Transfer",
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-jet via-navy/30 to-jet" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold uppercase tracking-widest text-sm font-medium">
            Testimonials
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-6">
            What Our <span className="gold-text">Clients Say</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what discerning travelers say about Eagle Limo.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="glass rounded-3xl p-8 md:p-12 border border-white/5"
            >
              {/* Quote Icon */}
              <Quote className="w-12 h-12 text-gold/30 mb-6" />

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-xl md:text-2xl leading-relaxed mb-8 text-gray-200">
                &ldquo;{testimonials[currentIndex].text}&rdquo;
              </p>

              {/* Author Info */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="font-display font-bold text-lg">{testimonials[currentIndex].name}</p>
                  <p className="text-sm text-gray-400">{testimonials[currentIndex].location}</p>
                </div>
                <div className="px-4 py-2 bg-gold/10 rounded-full text-sm text-gold">
                  {testimonials[currentIndex].event}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-gold/20 transition-colors group"
          >
            <ChevronLeft className="w-6 h-6 text-gold group-hover:scale-110 transition-transform" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-gold/20 transition-colors group"
          >
            <ChevronRight className="w-6 h-6 text-gold group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                setIsAutoPlaying(false);
              }}
              className={`transition-all duration-300 ${
                index === currentIndex
                  ? "w-8 h-2 bg-gold rounded-full"
                  : "w-2 h-2 bg-gray-600 rounded-full hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          {[
            { value: "10,000+", label: "Happy Clients" },
            { value: "50,000+", label: "Rides Completed" },
            { value: "4.9/5", label: "Average Rating" },
            { value: "10+", label: "Years Experience" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-display font-bold gold-text mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

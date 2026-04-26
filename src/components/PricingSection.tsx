"use client";

import { motion } from "framer-motion";
import { DollarSign, Clock, Shield, Star } from "lucide-react";

const pricingPlans = [
  {
    name: "Airport Transfer",
    price: "From $150",
    period: "one-way",
    description: "Luxury airport transportation with flight tracking",
    features: [
      "Flight monitoring & tracking",
      "30 min complimentary wait time",
      "Meet & greet service",
      "Luggage assistance",
      "Professional chauffeur",
    ],
    popular: false,
  },
  {
    name: "Hourly Charter",
    price: "From $175",
    period: "per hour",
    description: "Flexible hourly service for any occasion",
    features: [
      "4-hour minimum booking",
      "Unlimited miles within LV",
      "Multiple stops allowed",
      "Red carpet service available",
      "Complimentary beverages",
    ],
    popular: true,
  },
  {
    name: "Wedding Package",
    price: "Custom Quote",
    period: "full event",
    description: "Complete wedding day transportation solution",
    features: [
      "Bridal vehicle of choice",
      "Decoration & amenities",
      "Coordinated timing",
      "Backup vehicle on standby",
      "Dedicated event coordinator",
    ],
    popular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-jet via-navy/20 to-jet" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold uppercase tracking-widest text-sm font-medium">
            Transparent Pricing
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-6">
            Luxury Within <span className="gold-text">Reach</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Competitive rates for premium service. Custom quotes available for special events and extended bookings.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-2xl border ${
                plan.popular
                  ? "bg-gradient-to-b from-gold/10 to-transparent border-gold/50 scale-105"
                  : "glass border-white/5"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-gold to-gold-light text-jet text-sm font-semibold rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="font-display text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-display font-bold gold-text">{plan.price}</span>
                  <span className="text-gray-400 text-sm">/{plan.period}</span>
                </div>
                <p className="text-sm text-gray-400 mt-2">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button
                className={`w-full py-4 rounded-full font-semibold uppercase tracking-wider transition-all ${
                  plan.popular
                    ? "btn-glow bg-gradient-to-r from-gold to-gold-light text-jet"
                    : "border border-gold/50 text-gold hover:bg-gold/10"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {plan.popular ? "Book Now" : "Get Quote"}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          {[
            {
              icon: DollarSign,
              title: "No Hidden Fees",
              description: "Transparent pricing with no surprises",
            },
            {
              icon: Clock,
              title: "Flexible Cancellation",
              description: "Free cancellation up to 24 hours",
            },
            {
              icon: Shield,
              title: "Best Price Guarantee",
              description: "We match competitor pricing",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-gold" />
              </div>
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="text-sm text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

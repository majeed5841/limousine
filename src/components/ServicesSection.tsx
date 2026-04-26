"use client";

import { motion } from "framer-motion";
import { Plane, Heart, Briefcase, Party, Moon, Clock } from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Airport Transfers",
    description: "Seamless luxury transportation to/from McCarran International Airport.",
    features: ["Flight tracking", "Meet & greet", "Complimentary wait time"],
  },
  {
    icon: Heart,
    title: "Weddings",
    description: "Make your special day unforgettable with our elegant wedding fleet.",
    features: ["Bridal packages", "Decoration options", "Coordinated timing"],
  },
  {
    icon: Briefcase,
    title: "Corporate Travel",
    description: "Impress clients and executives with professional chauffeur service.",
    features: ["Executive vehicles", "WiFi equipped", "Discreet service"],
  },
  {
    icon: Party,
    title: "VIP Events",
    description: "Arrive in style at concerts, shows, and exclusive Las Vegas events.",
    features: ["Red carpet service", "Priority pickup", "Group coordination"],
  },
  {
    icon: Moon,
    title: "Nightlife Tours",
    description: "Experience the best of Vegas nightlife with a dedicated chauffeur.",
    features: ["Multiple stops", "Flexible timing", "Safe rides home"],
  },
  {
    icon: Clock,
    title: "Hourly Charters",
    description: "Book by the hour for complete flexibility and convenience.",
    features: ["4-hour minimum", "Unlimited miles", "On-demand service"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-jet via-navy/30 to-jet" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold uppercase tracking-widest text-sm font-medium">
            Our Services
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4">
            Luxury for Every <span className="gold-text">Occasion</span>
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 glass rounded-2xl border border-white/5 hover:border-gold/30 transition-all duration-500"
            >
              <motion.div
                className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center mb-6 group-hover:from-gold/30 group-hover:to-gold/10 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <service.icon className="w-6 h-6 text-gold" />
              </motion.div>
              
              <h3 className="font-display text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-4">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

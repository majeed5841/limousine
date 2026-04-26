"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, User, Phone, Mail, Car, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function BookingCTASection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    passengers: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Booking request:", formData);
    alert("Thank you for your booking request! We'll contact you shortly.");
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-jet via-navy/30 to-jet" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <span className="text-gold uppercase tracking-widest text-sm font-medium">
                Book Your Ride
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6">
                Reserve Your <span className="gold-text">Luxury Experience</span>
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                Ready to experience the pinnacle of luxury transportation? 
                Fill out the form and our team will confirm your reservation within minutes.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              {[
                { icon: Calendar, text: "Easy online booking" },
                { icon: Clock, text: "Instant confirmation" },
                { icon: Car, text: "Choose from 50+ vehicles" },
                { icon: User, text: "Professional chauffeurs" },
                { icon: MapPin, text: "Track your ride in real-time" },
                { icon: Phone, text: "24/7 customer support" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-gray-300">{item.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="pt-8 border-t border-white/5 space-y-4">
              <h3 className="font-display text-xl font-bold mb-4">Contact Us Directly</h3>
              <a
                href="tel:+17025551234"
                className="flex items-center gap-3 text-gray-300 hover:text-gold transition-colors"
              >
                <Phone className="w-5 h-5 text-gold" />
                (702) 555-1234
              </a>
              <a
                href="mailto:info@eaglelimovegas.com"
                className="flex items-center gap-3 text-gray-300 hover:text-gold transition-colors"
              >
                <Mail className="w-5 h-5 text-gold" />
                info@eaglelimovegas.com
              </a>
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-gold" />
                Las Vegas, NV - Serving the entire valley
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 border border-white/5"
          >
            <h3 className="font-display text-2xl font-bold mb-6">Request a Reservation</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/50 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/50 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/50 transition-colors"
                    placeholder="(702) 555-1234"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Service Type</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/50 transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="airport">Airport Transfer</option>
                    <option value="hourly">Hourly Charter</option>
                    <option value="wedding">Wedding</option>
                    <option value="corporate">Corporate Travel</option>
                    <option value="event">Special Event</option>
                    <option value="nightlife">Nightlife Tour</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Time *</label>
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Passengers</label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={formData.passengers}
                    onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/50 transition-colors"
                    placeholder="4"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Additional Details</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/50 transition-colors resize-none"
                  placeholder="Flight number, special requests, pickup location..."
                />
              </div>

              <motion.button
                type="submit"
                className="w-full btn-glow py-4 bg-gradient-to-r from-gold to-gold-light text-jet font-semibold rounded-xl text-lg uppercase tracking-wider flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Request Booking
                <ArrowRight className="w-5 h-5" />
              </motion.button>

              <p className="text-xs text-gray-500 text-center">
                By submitting, you agree to our Terms of Service and Privacy Policy.
                Our team will contact you within 30 minutes during business hours.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

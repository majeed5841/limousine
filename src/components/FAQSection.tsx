"use client";

import { motion } from "framer-motion";
import { ChevronDown, Calendar, Clock, User, Phone, Mail, Car } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How far in advance should I book?",
    answer: "We recommend booking at least 24-48 hours in advance for standard services. For special events, weddings, or large groups, we suggest booking 1-2 weeks ahead to ensure availability of your preferred vehicle.",
  },
  {
    question: "What is your cancellation policy?",
    answer: "We offer free cancellation up to 24 hours before your scheduled pickup. Cancellations within 24 hours may incur a fee depending on the service type. Wedding and event packages have specific terms outlined in your contract.",
  },
  {
    question: "Do you provide child safety seats?",
    answer: "Yes, we offer complimentary child safety seats upon request. Please inform us at the time of booking so we can properly equip your vehicle with the appropriate seat for your child's age and weight.",
  },
  {
    question: "Can I make multiple stops during my ride?",
    answer: "Absolutely! Our hourly charter service allows for multiple stops within the Las Vegas area. Just provide your itinerary to your chauffeur, and they'll ensure a smooth experience at each location.",
  },
  {
    question: "What happens if my flight is delayed?",
    answer: "We track all flights in real-time. If your flight is delayed, we automatically adjust your pickup time at no additional cost. Your chauffeur will be waiting for you upon arrival.",
  },
  {
    question: "Do you accept credit cards?",
    answer: "Yes, we accept all major credit cards (Visa, MasterCard, American Express, Discover). Payment is processed securely after your ride is completed. Corporate accounts and invoicing are also available.",
  },
  {
    question: "Is gratuity included in the price?",
    answer: "Gratuity is not included in our base rates but is greatly appreciated. A suggested tip of 15-20% is standard for exceptional service. Some packages may include gratuity – this will be clearly stated in your booking confirmation.",
  },
  {
    question: "What areas do you serve?",
    answer: "We primarily serve the Las Vegas Valley, including the Strip, Downtown, Henderson, Summerlin, and McCarran International Airport. We also provide service to surrounding areas like Red Rock, Lake Las Vegas, and can arrange trips to Los Angeles or other destinations.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-jet via-navy/30 to-jet" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold uppercase tracking-widest text-sm font-medium">
            FAQ
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-6">
            Frequently Asked <span className="gold-text">Questions</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Find answers to common questions about our luxury transportation services.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-xl border border-white/5 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-semibold pr-8">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-gold" />
                </motion.div>
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-5 pt-0 text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-6">Still have questions?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+17025551234"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 glass rounded-full text-gold hover:bg-gold/10 transition-colors"
            >
              <Phone className="w-4 h-4" />
              (702) 555-1234
            </a>
            <a
              href="mailto:info@eaglelimovegas.com"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 glass rounded-full text-gold hover:bg-gold/10 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

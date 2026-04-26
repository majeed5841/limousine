import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import AboutSection from "@/components/AboutSection";
import FleetSection from "@/components/FleetSection";
import ScrollCarExperience from "@/components/ScrollCarExperience";
import ServicesSection from "@/components/ServicesSection";
import ExperienceSection from "@/components/ExperienceSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import GallerySection from "@/components/GallerySection";
import BookingCTASection from "@/components/BookingCTASection";
import FAQSection from "@/components/FAQSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TrustBar />
      <AboutSection />
      <FleetSection />
      <ScrollCarExperience />
      <ServicesSection />
      <ExperienceSection />
      <PricingSection />
      <TestimonialsSection />
      <GallerySection />
      <FAQSection />
      <BookingCTASection />
      
      {/* Footer */}
      <footer id="footer" className="py-16 border-t border-white/5 bg-jet">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
                  <span className="text-jet font-display font-bold">E</span>
                </div>
                <div>
                  <h3 className="font-display font-bold gold-text">EAGLE LIMO</h3>
                  <p className="text-xs text-gray-400">LAS VEGAS</p>
                </div>
              </div>
              <p className="text-sm text-gray-400">Premium chauffeur services in Las Vegas since 2014.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#services" className="hover:text-gold transition-colors">Airport Transfer</a></li>
                <li><a href="#services" className="hover:text-gold transition-colors">Weddings</a></li>
                <li><a href="#services" className="hover:text-gold transition-colors">Corporate Travel</a></li>
                <li><a href="#services" className="hover:text-gold transition-colors">VIP Events</a></li>
                <li><a href="#services" className="hover:text-gold transition-colors">Nightlife Tours</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="tel:+17025551234" className="hover:text-gold transition-colors">(702) 555-1234</a></li>
                <li><a href="mailto:info@eaglelimovegas.com" className="hover:text-gold transition-colors">info@eaglelimovegas.com</a></li>
                <li>Las Vegas, NV</li>
                <li>Serving Henderson, Summerlin & The Strip</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-gold/20 transition-colors">
                  <span className="text-sm">FB</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-gold/20 transition-colors">
                  <span className="text-sm">IG</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-gold/20 transition-colors">
                  <span className="text-sm">TW</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-gold/20 transition-colors">
                  <span className="text-sm">YT</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-500">
                © 2024 Eagle Limo Las Vegas. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-gray-500">
                <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-gold transition-colors">Sitemap</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

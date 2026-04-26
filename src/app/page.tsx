import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import AboutSection from "@/components/AboutSection";
import FleetSection from "@/components/FleetSection";
import ScrollCarExperience from "@/components/ScrollCarExperience";
import ServicesSection from "@/components/ServicesSection";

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
      
      {/* Placeholder sections for remaining content */}
      <section id="experience" className="py-24 bg-navy/30">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold gold-text mb-4">Ride Like Royalty</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Experience the ultimate in luxury transportation throughout Las Vegas.</p>
        </div>
      </section>

      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold mb-4">Transparent Pricing</h2>
          <p className="text-gray-400">Custom quotes available for all services.</p>
        </div>
      </section>

      <section id="testimonials" className="py-24 bg-navy/30">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold gold-text mb-4">What Our Clients Say</h2>
          <p className="text-gray-400">5-star rated luxury transport in Vegas.</p>
        </div>
      </section>

      <section id="gallery" className="py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold mb-4">Gallery</h2>
          <p className="text-gray-400">Explore our fleet and experiences.</p>
        </div>
      </section>

      <section id="contact" className="py-24 bg-gradient-to-b from-jet to-navy">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold gold-text mb-4">Reserve Your Luxury Ride</h2>
          <p className="text-gray-400 mb-8">Book now and experience the Eagle Limo difference.</p>
          <button className="btn-glow px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-jet font-semibold rounded-full text-lg uppercase tracking-wider">
            Book Now
          </button>
        </div>
      </section>

      <footer id="footer" className="py-16 border-t border-white/5">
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
                <li><a href="#" className="hover:text-gold transition-colors">Airport Transfer</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Weddings</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Corporate Travel</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">VIP Events</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>(702) 555-1234</li>
                <li>info@eaglelimovegas.com</li>
                <li>Las Vegas, NV</li>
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
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 text-center text-sm text-gray-500">
            © 2024 Eagle Limo Las Vegas. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}

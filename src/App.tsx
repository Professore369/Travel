/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  MapPin, 
  Compass, 
  Calendar, 
  Users, 
  Star, 
  ArrowRight, 
  Menu, 
  X, 
  Instagram, 
  Twitter, 
  Facebook,
  Search,
  Globe,
  ShieldCheck,
  Clock
} from "lucide-react";
import { useState, useEffect } from "react";

const destinations = [
  {
    id: 1,
    name: "Santorini, Greece",
    price: "$1,200",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
    category: "Coastal"
  },
  {
    id: 2,
    name: "Kyoto, Japan",
    price: "$1,500",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
    category: "Cultural"
  },
  {
    id: 3,
    name: "Swiss Alps, Switzerland",
    price: "$2,100",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=800&q=80",
    category: "Mountain"
  },
  {
    id: 4,
    name: "Bali, Indonesia",
    price: "$900",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    category: "Tropical"
  }
];

const features = [
  {
    icon: Globe,
    title: "World Wide Tours",
    description: "Explore the most breathtaking locations across all seven continents with our curated guides."
  },
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    description: "Your safety is our priority. We partner with verified local operators and provide 24/7 support."
  },
  {
    icon: Clock,
    title: "Fast Booking",
    description: "Experience seamless planning with our instant confirmation and flexible cancellation policies."
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-orange-200 selection:text-orange-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
              <Compass className="w-6 h-6" />
            </div>
            <span className={`text-2xl font-bold tracking-tight ${scrolled ? "text-slate-900" : "text-white"}`}>Aetheria</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Destinations", "About", "Packages", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`text-sm font-medium hover:text-orange-500 transition-colors ${scrolled ? "text-slate-600" : "text-white/90"}`}
              >
                {item}
              </a>
            ))}
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-orange-500/20">
              Book a Trip
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="text-slate-900" /> : <Menu className={scrolled ? "text-slate-900" : "text-white"} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
        >
          <div className="flex flex-col gap-6">
            {["Destinations", "About", "Packages", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-2xl font-semibold text-slate-900"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="bg-orange-500 text-white py-4 rounded-xl text-lg font-bold">
              Book a Trip Now
            </button>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80" 
            alt="Hero Landscape" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-sm font-medium mb-6 border border-white/20">
              Discover the Unseen World
            </span>
            <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-[1.1] serif italic">
              Experience the Magic of <br />
              <span className="text-orange-400">Global Exploration</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light">
              We curate extraordinary journeys that connect you with the world's most beautiful cultures, landscapes, and hidden gems.
            </p>
            
            <div className="bg-white/10 backdrop-blur-xl p-2 rounded-2xl md:rounded-full flex flex-col md:flex-row items-center gap-2 max-w-3xl mx-auto border border-white/20 shadow-2xl">
              <div className="flex-1 flex items-center gap-3 px-6 py-3 w-full border-b md:border-b-0 md:border-r border-white/10">
                <MapPin className="text-orange-400 w-5 h-5 shrink-0" />
                <input 
                  type="text" 
                  placeholder="Where to?" 
                  className="bg-transparent border-none outline-none text-white placeholder:text-white/50 w-full"
                />
              </div>
              <div className="flex-1 flex items-center gap-3 px-6 py-3 w-full border-b md:border-b-0 md:border-r border-white/10">
                <Calendar className="text-orange-400 w-5 h-5 shrink-0" />
                <input 
                  type="text" 
                  placeholder="When?" 
                  className="bg-transparent border-none outline-none text-white placeholder:text-white/50 w-full"
                />
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl md:rounded-full font-bold transition-all flex items-center gap-2 w-full md:w-auto justify-center">
                <Search className="w-5 h-5" />
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-8 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
              >
                <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section id="destinations" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">Top Destinations</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 serif italic">Explore Popular Places</h2>
            </div>
            <button className="flex items-center gap-2 text-slate-900 font-bold hover:text-orange-500 transition-colors group">
              View All Destinations <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {destinations.map((dest, idx) => (
              <motion.div 
                key={dest.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-6 shadow-lg">
                  <img 
                    src={dest.image} 
                    alt={dest.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900">
                    {dest.category}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {dest.price}
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1">{dest.name}</h4>
                    <div className="flex items-center gap-1 text-slate-500 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>Global Tour</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
                    <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                    <span className="text-sm font-bold text-slate-900">{dest.rating}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -ml-48 -mb-48" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Happy Travelers", value: "12k+" },
              { label: "Destinations", value: "150+" },
              { label: "Years Experience", value: "15+" },
              { label: "Success Rate", value: "99%" }
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-4xl md:text-6xl font-bold mb-2 text-orange-400">{stat.value}</div>
                <div className="text-slate-400 font-medium uppercase tracking-widest text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-16 serif italic">What Our Travelers Say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Adventure Seeker",
                text: "Aetheria Travels made my dream trip to Greece a reality. Every detail was perfectly handled, from the boutique hotels to the local guides.",
                avatar: "https://i.pravatar.cc/150?u=sarah"
              },
              {
                name: "Michael Chen",
                role: "Photography Enthusiast",
                text: "The Kyoto cultural tour was breathtaking. I captured some of my best shots thanks to the exclusive access provided by the team.",
                avatar: "https://i.pravatar.cc/150?u=michael"
              },
              {
                name: "Emma Wilson",
                role: "Family Traveler",
                text: "Traveling with kids can be stressful, but Aetheria made it seamless. The Swiss Alps itinerary was perfectly balanced for all ages.",
                avatar: "https://i.pravatar.cc/150?u=emma"
              }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 text-left"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-orange-500 fill-orange-500" />)}
                </div>
                <p className="text-slate-600 mb-8 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h5 className="font-bold text-slate-900">{testimonial.name}</h5>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-orange-500 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-orange-500/20">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -ml-32 -mt-32" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -mr-32 -mb-32" />
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 serif italic">Get 20% Off Your <br />First Adventure</h2>
              <p className="text-white/80 mb-10 text-lg">Join our community of 50,000+ travelers and get exclusive deals delivered to your inbox.</p>
              
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 px-6 py-4 rounded-2xl bg-white text-slate-900 outline-none focus:ring-4 ring-orange-300 transition-all font-medium"
                />
                <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold tracking-tight">Aetheria</span>
              </div>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Making the world accessible through curated, luxury travel experiences. Your journey begins with a single step.
              </p>
              <div className="flex gap-4">
                {[Instagram, Twitter, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-orange-500 transition-colors">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h6 className="font-bold mb-8 uppercase tracking-widest text-sm text-orange-400">Quick Links</h6>
              <ul className="space-y-4 text-slate-400">
                {["Home", "Destinations", "About Us", "Our Team", "Contact"].map((item) => (
                  <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h6 className="font-bold mb-8 uppercase tracking-widest text-sm text-orange-400">Support</h6>
              <ul className="space-y-4 text-slate-400">
                {["Help Center", "Safety Information", "Cancellation Options", "Privacy Policy", "Terms of Service"].map((item) => (
                  <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h6 className="font-bold mb-8 uppercase tracking-widest text-sm text-orange-400">Contact Info</h6>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-orange-500" />
                  <span>123 Travel Way, Suite 100, <br />San Francisco, CA 94103</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-orange-500" />
                  <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-slate-800 text-center text-slate-500 text-sm">
            <p>&copy; 2026 Aetheria Travels. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

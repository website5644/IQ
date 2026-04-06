import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  MapPin, 
  Home, 
  DollarSign, 
  Bed, 
  Bath, 
  Maximize, 
  Heart, 
  ChevronRight, 
  CheckCircle2, 
  Star, 
  MessageSquare, 
  User, 
  Smartphone, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter,
  Menu,
  X,
  ArrowRight,
  Bell
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';

// --- Types ---
interface Property {
  id: number;
  price: string;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  tag: 'FOR SALE' | 'NEW' | 'PRICE REDUCED';
  tagColor: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

interface Agent {
  id: number;
  name: string;
  title: string;
  location: string;
  rating: number;
  reviews: number;
  avatar: string;
}

// --- Mock Data ---
const PROPERTIES: Property[] = [
  { id: 1, price: '$1,250,000', address: '4822 Ocean View Dr, Malibu, CA', beds: 4, baths: 3, sqft: 3200, image: 'https://picsum.photos/seed/house1/800/600', tag: 'NEW', tagColor: 'bg-green-500' },
  { id: 2, price: '$895,000', address: '129 Sunset Blvd, Austin, TX', beds: 3, baths: 2, sqft: 2100, image: 'https://picsum.photos/seed/house2/800/600', tag: 'FOR SALE', tagColor: 'bg-coral' },
  { id: 3, price: '$2,100,000', address: '742 Park Avenue, New York, NY', beds: 2, baths: 2, sqft: 1800, image: 'https://picsum.photos/seed/house3/800/600', tag: 'PRICE REDUCED', tagColor: 'bg-navy' },
  { id: 4, price: '$540,000', address: '15 Oak Lane, Nashville, TN', beds: 3, baths: 2, sqft: 1950, image: 'https://picsum.photos/seed/house4/800/600', tag: 'FOR SALE', tagColor: 'bg-coral' },
  { id: 5, price: '$3,450,000', address: '888 Mountain Pass, Aspen, CO', beds: 5, baths: 6, sqft: 5400, image: 'https://picsum.photos/seed/house5/800/600', tag: 'NEW', tagColor: 'bg-green-500' },
  { id: 6, price: '$725,000', address: '332 Pine St, Seattle, WA', beds: 3, baths: 2, sqft: 2400, image: 'https://picsum.photos/seed/house6/800/600', tag: 'PRICE REDUCED', tagColor: 'bg-navy' },
];

const NEIGHBORHOODS = [
  { name: 'Beverly Hills', city: 'Los Angeles, CA', price: '$3.5M', image: 'https://picsum.photos/seed/nb1/400/600' },
  { name: 'Upper East Side', city: 'New York, NY', price: '$2.8M', image: 'https://picsum.photos/seed/nb2/400/600' },
  { name: 'Lincoln Park', city: 'Chicago, IL', price: '$1.2M', image: 'https://picsum.photos/seed/nb3/400/600' },
  { name: 'South Beach', city: 'Miami, FL', price: '$1.8M', image: 'https://picsum.photos/seed/nb4/400/600' },
  { name: 'Pearl District', city: 'Portland, OR', price: '$850K', image: 'https://picsum.photos/seed/nb5/400/600' },
  { name: 'Back Bay', city: 'Boston, MA', price: '$2.1M', image: 'https://picsum.photos/seed/nb6/400/600' },
  { name: 'Capitol Hill', city: 'Seattle, WA', price: '$950K', image: 'https://picsum.photos/seed/nb7/400/600' },
  { name: 'The Heights', city: 'Houston, TX', price: '$750K', image: 'https://picsum.photos/seed/nb8/400/600' },
];

const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: 'Sarah Jenkins', role: 'First-Time Buyer', quote: 'EstateIQ made finding our first home an absolute breeze. The search tools are intuitive and the agents are top-notch.', avatar: 'https://i.pravatar.cc/150?u=sarah' },
  { id: 2, name: 'Michael Chen', role: 'Home Seller', quote: 'I sold my property in just 4 days for over asking price. The home value estimator was spot on with the market reality.', avatar: 'https://i.pravatar.cc/150?u=michael' },
  { id: 3, name: 'Elena Rodriguez', role: 'First-Time Buyer', quote: 'The neighborhood explorer helped us find a hidden gem we never would have considered. We love our new community!', avatar: 'https://i.pravatar.cc/150?u=elena' },
];

const AGENTS: Agent[] = [
  { id: 1, name: 'David Miller', title: 'Senior Real Estate Agent', location: 'Los Angeles, CA', rating: 4.9, reviews: 124, avatar: 'https://i.pravatar.cc/150?u=david' },
  { id: 2, name: 'Sophia Walsh', title: 'Luxury Property Specialist', location: 'Miami, FL', rating: 5.0, reviews: 89, avatar: 'https://i.pravatar.cc/150?u=sophia' },
  { id: 3, name: 'James Wilson', title: 'Residential Broker', location: 'Austin, TX', rating: 4.8, reviews: 156, avatar: 'https://i.pravatar.cc/150?u=james' },
  { id: 4, name: 'Olivia Brown', title: 'Commercial Specialist', location: 'New York, NY', rating: 4.9, reviews: 210, avatar: 'https://i.pravatar.cc/150?u=olivia' },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/90 backdrop-blur-sm py-5'} border-b border-light-gray`}>
      <div className="container-custom flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-coral rounded-lg flex items-center justify-center text-white">
            <Home size={20} />
          </div>
          <span className="text-2xl font-serif font-bold text-navy">EstateIQ</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Buy', 'Rent', 'Sell', 'Mortgage', 'Agents'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-navy font-medium hover:text-coral transition-colors">{item}</a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <a href="#signin" className="text-navy font-medium hover:text-coral transition-colors">Sign In</a>
          <button className="btn-primary">Get Started</button>
        </div>

        <button className="md:hidden text-navy" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-light-gray overflow-hidden"
          >
            <div className="container-custom py-6 flex flex-col gap-4">
              {['Buy', 'Rent', 'Sell', 'Mortgage', 'Agents'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-lg font-medium text-navy py-2 border-b border-light-gray/50" onClick={() => setIsMobileMenuOpen(false)}>{item}</a>
              ))}
              <div className="flex flex-col gap-3 pt-4">
                <button className="text-navy font-bold py-2">Sign In</button>
                <button className="btn-primary w-full">Get Started</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-white overflow-hidden min-h-[88vh] flex items-center">
      <div className="container-custom grid lg:grid-cols-[55%_45%] gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-coral font-bold tracking-widest text-sm uppercase mb-4 block">Find Your Perfect Home</span>
          <h1 className="text-5xl md:text-7xl font-serif text-navy leading-[1.1] mb-6">
            Discover The Home <br /> You Deserve
          </h1>
          <p className="text-lg text-gray-500 mb-10 max-w-lg">
            Browse millions of listings nationwide and find the property that fits your lifestyle and budget.
          </p>

          <div className="bg-white p-2 rounded-xl card-shadow border border-light-gray flex flex-col md:flex-row gap-2 mb-8">
            <div className="flex-1 flex items-center px-4 border-b md:border-b-0 md:border-r border-light-gray py-3 md:py-0">
              <MapPin className="text-coral mr-3" size={20} />
              <input type="text" placeholder="City, Neighborhood, ZIP" className="w-full outline-none text-navy placeholder:text-gray-400" />
            </div>
            <div className="flex-1 flex items-center px-4 border-b md:border-b-0 md:border-r border-light-gray py-3 md:py-0">
              <Home className="text-coral mr-3" size={20} />
              <select className="w-full outline-none text-navy bg-transparent cursor-pointer">
                <option>Home Type</option>
                <option>House</option>
                <option>Apartment</option>
                <option>Condo</option>
                <option>Land</option>
              </select>
            </div>
            <button className="btn-primary px-10 h-14 md:h-auto">Search</button>
          </div>

          <div className="flex flex-wrap gap-6">
            {[
              { label: '2.4M+ Active Listings', icon: <CheckCircle2 size={16} /> },
              { label: '98K+ Verified Agents', icon: <User size={16} /> },
              { label: 'Trusted by 5M+ Buyers', icon: <Star size={16} /> }
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                <span className="text-coral">{stat.icon}</span>
                {stat.label}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <img src="https://picsum.photos/seed/hero1/400/500" alt="Home" className="rounded-2xl w-full h-[300px] object-cover card-shadow" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/hero2/400/400" alt="Home" className="rounded-2xl w-full h-[200px] object-cover card-shadow" referrerPolicy="no-referrer" />
            </div>
            <div className="space-y-4">
              <img src="https://picsum.photos/seed/hero3/400/400" alt="Home" className="rounded-2xl w-full h-[250px] object-cover card-shadow" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/hero4/400/500" alt="Home" className="rounded-2xl w-full h-[350px] object-cover card-shadow" referrerPolicy="no-referrer" />
            </div>
          </div>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute top-1/2 -left-12 bg-white p-4 rounded-xl card-shadow border border-light-gray flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-off-white rounded-lg flex items-center justify-center text-coral">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Average Price</p>
              <p className="text-lg font-bold text-navy">$850,000</p>
            </div>
            <div className="tag-pill bg-coral/10 text-coral ml-2">Beverly Hills</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const FeaturedProperties = () => {
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleWishlist = (id: number) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <section id="buy" className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-serif text-navy mb-4 relative inline-block">
              Featured Properties
              <span className="absolute -bottom-2 left-0 w-20 h-1 bg-coral"></span>
            </h2>
            <p className="text-gray-500">Explore our handpicked selection of premium listings.</p>
          </div>
          <button className="btn-ghost">View All Properties</button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROPERTIES.map((prop, i) => (
            <motion.div 
              key={prop.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden card-shadow border border-light-gray hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative aspect-video overflow-hidden">
                {loading ? (
                  <div className="w-full h-full skeleton"></div>
                ) : (
                  <>
                    <img src={prop.image} alt={prop.address} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                    <div className={`absolute top-4 left-4 tag-pill text-white ${prop.tagColor}`}>
                      {prop.tag}
                    </div>
                    <button 
                      onClick={() => toggleWishlist(prop.id)}
                      className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-navy hover:text-coral transition-colors"
                    >
                      <Heart size={20} fill={wishlist.includes(prop.id) ? '#FF6B35' : 'none'} className={wishlist.includes(prop.id) ? 'text-coral' : ''} />
                    </button>
                  </>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-navy mb-2">{prop.price}</h3>
                <p className="text-gray-500 mb-6 flex items-center gap-1">
                  <MapPin size={16} className="text-coral" />
                  {prop.address}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-light-gray">
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Bed size={18} className="text-coral" />
                    <span>{prop.beds} Beds</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Bath size={18} className="text-coral" />
                    <span>{prop.baths} Baths</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Maximize size={18} className="text-coral" />
                    <span>{prop.sqft} sqft</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { title: 'Search Millions of Listings', desc: 'Use our advanced filters to find exactly what you are looking for in your desired area.' },
    { title: 'Tour Your Favorites', desc: 'Schedule instant tours with verified local agents who know the neighborhood inside and out.' },
    { title: 'Close With Confidence', desc: 'Our experts guide you through every step of the paperwork and negotiation process.' }
  ];

  return (
    <section className="section-padding bg-off-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-navy mb-4">How It Works</h2>
          <p className="text-gray-500">Your journey to a new home in three simple steps.</p>
        </div>

        <div className="relative grid md:grid-cols-3 gap-12">
          {/* Dashed Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] border-t-2 border-dashed border-coral/30 z-0"></div>
          
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 text-center"
            >
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-3xl font-bold text-coral card-shadow mx-auto mb-8 border-4 border-off-white">
                {i + 1}
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const NeighborhoodExplorer = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-navy mb-4">Explore Top Neighborhoods</h2>
          <p className="text-gray-500">Find the community that feels like home.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {NEIGHBORHOODS.map((nb, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden cursor-pointer"
            >
              <img src={nb.image} alt={nb.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-coral text-xs font-bold uppercase tracking-widest mb-1 block">{nb.city}</span>
                <h3 className="text-xl font-bold text-white">{nb.name}</h3>
              </div>
              <div className="absolute bottom-6 right-6 bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-white text-sm font-bold">
                Avg. {nb.price}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HomeValueEstimator = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="sell" className="section-padding bg-navy text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-coral/5 -skew-x-12 translate-x-1/2"></div>
      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">What Is Your Home Worth?</h2>
          <p className="text-gray-300 text-lg mb-10">Get a free, instant estimate of your property's current market value.</p>
          
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col md:flex-row gap-4 mb-10"
              >
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    required
                    type="text" 
                    placeholder="Enter your home address" 
                    className="w-full h-14 pl-12 pr-6 rounded-lg bg-white text-navy outline-none focus:ring-2 focus:ring-coral transition-all"
                  />
                </div>
                <button type="submit" className="btn-primary h-14 px-10">Get My Free Estimate</button>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 mb-10"
              >
                <CheckCircle2 className="text-coral mx-auto mb-4" size={48} />
                <h3 className="text-2xl font-bold mb-2">Your estimate is on the way!</h3>
                <p className="text-gray-300">We've sent a detailed valuation report to your email. Please check your inbox.</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap justify-center gap-8">
            {[
              { label: 'No Obligation', icon: <CheckCircle2 size={18} /> },
              { label: '60 Second Estimate', icon: <CheckCircle2 size={18} /> },
              { label: 'Trusted by Homeowners', icon: <CheckCircle2 size={18} /> }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-300 font-medium">
                <span className="text-coral">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-navy mb-4">What Our Clients Say</h2>
          <p className="text-gray-500">Real stories from real homeowners.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white p-8 rounded-2xl card-shadow border border-light-gray flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} className="text-coral fill-coral" />)}
              </div>
              <p className="text-lg font-serif italic text-navy mb-8 flex-1">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-bold text-navy">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AgentsSection = () => {
  return (
    <section id="agents" className="section-padding bg-off-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-navy mb-4">Meet Our Top Agents</h2>
          <p className="text-gray-500">Work with the best in the industry to find your dream home.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {AGENTS.map((agent, i) => (
            <motion.div 
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-2xl card-shadow border border-light-gray text-center group"
            >
              <div className="relative w-24 h-24 mx-auto mb-6">
                <img src={agent.avatar} alt={agent.name} className="w-full h-full rounded-full object-cover border-4 border-off-white group-hover:border-coral transition-colors" referrerPolicy="no-referrer" />
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-coral text-white rounded-full flex items-center justify-center border-2 border-white">
                  <Star size={14} fill="white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-navy mb-1">{agent.name}</h3>
              <p className="text-coral text-sm font-bold mb-4">{agent.title}</p>
              <div className="flex items-center justify-center gap-1 text-sm text-gray-500 mb-2">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span className="font-bold text-navy">{agent.rating}</span>
                <span>({agent.reviews} reviews)</span>
              </div>
              <p className="text-sm text-gray-400 mb-8 flex items-center justify-center gap-1">
                <MapPin size={14} />
                {agent.location}
              </p>
              <div className="flex flex-col gap-2">
                <button className="btn-primary w-full h-10 text-xs">Message</button>
                <button className="btn-ghost w-full h-10 text-xs border-light-gray text-navy hover:bg-light-gray hover:text-navy">View Profile</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MortgageCalculator = () => {
  const [price, setPrice] = useState(500000);
  const [downPayment, setDownPayment] = useState(100000);
  const [term, setTerm] = useState(30);
  const [rate, setRate] = useState(6.5);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    const p = price - downPayment;
    const r = (rate / 100) / 12;
    const n = term * 12;
    
    if (r === 0) {
      setMonthlyPayment(p / n);
    } else {
      const m = p * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      setMonthlyPayment(m);
    }
  }, [price, downPayment, term, rate]);

  const downPaymentPercent = ((downPayment / price) * 100).toFixed(1);

  return (
    <section id="mortgage" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-serif text-navy mb-6">Estimate Your Monthly Payment</h2>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
              Use our mortgage calculator to see how much you could be paying each month for your dream home. Adjust the values to fit your financial situation.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-coral/10 rounded-xl flex items-center justify-center text-coral shrink-0">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy mb-1">Real-time Estimates</h4>
                  <p className="text-sm text-gray-500">Get instant results as you adjust your loan parameters.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-coral/10 rounded-xl flex items-center justify-center text-coral shrink-0">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy mb-1">Tax & Insurance Included</h4>
                  <p className="text-sm text-gray-500">Our estimates include property taxes and insurance for accuracy.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-off-white p-8 md:p-10 rounded-3xl card-shadow border border-light-gray">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy uppercase tracking-wider">Home Price</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="number" 
                    value={price} 
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full h-12 pl-10 pr-4 rounded-lg bg-white border border-light-gray outline-none focus:ring-2 focus:ring-coral"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy uppercase tracking-wider">Down Payment ({downPaymentPercent}%)</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="number" 
                    value={downPayment} 
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full h-12 pl-10 pr-4 rounded-lg bg-white border border-light-gray outline-none focus:ring-2 focus:ring-coral"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy uppercase tracking-wider">Loan Term</label>
                <select 
                  value={term} 
                  onChange={(e) => setTerm(Number(e.target.value))}
                  className="w-full h-12 px-4 rounded-lg bg-white border border-light-gray outline-none focus:ring-2 focus:ring-coral cursor-pointer"
                >
                  <option value={10}>10 Years</option>
                  <option value={15}>15 Years</option>
                  <option value={20}>20 Years</option>
                  <option value={30}>30 Years</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy uppercase tracking-wider">Interest Rate (%)</label>
                <input 
                  type="number" 
                  step="0.1"
                  value={rate} 
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full h-12 px-4 rounded-lg bg-white border border-light-gray outline-none focus:ring-2 focus:ring-coral"
                />
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-light-gray text-center">
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Estimated Monthly Payment</p>
              <h3 className="text-5xl font-bold text-coral mb-6">${Math.round(monthlyPayment).toLocaleString()}</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-light-gray">
                  <span className="text-gray-500">Principal & Interest</span>
                  <span className="font-bold text-navy">${Math.round(monthlyPayment).toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-light-gray">
                  <span className="text-gray-500">Property Taxes (Est.)</span>
                  <span className="font-bold text-navy">${Math.round(price * 0.012 / 12).toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-500">Home Insurance (Est.)</span>
                  <span className="font-bold text-navy">$150</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AppDownload = () => {
  return (
    <section className="section-padding bg-navy text-white overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Take EstateIQ Everywhere</h2>
            <p className="text-gray-300 text-lg mb-10 leading-relaxed">
              Download our mobile app to get instant alerts on new listings, save your favorite homes, and chat with agents on the go.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-3 bg-white text-navy px-6 py-3 rounded-xl font-bold hover:bg-coral hover:text-white transition-all">
                <Smartphone size={24} />
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-wider leading-none">Download on the</p>
                  <p className="text-lg leading-none">App Store</p>
                </div>
              </button>
              <button className="flex items-center gap-3 bg-white text-navy px-6 py-3 rounded-xl font-bold hover:bg-coral hover:text-white transition-all">
                <Smartphone size={24} />
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-wider leading-none">Get it on</p>
                  <p className="text-lg leading-none">Google Play</p>
                </div>
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-coral/10 rounded-full blur-3xl"></div>
            <div className="relative mx-auto w-[280px] h-[580px] bg-navy border-[8px] border-gray-800 rounded-[3rem] shadow-2xl overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-2xl"></div>
              <div className="w-full h-full bg-coral flex flex-col items-center justify-center p-8 text-center">
                <Home size={64} className="mb-6" />
                <h3 className="text-3xl font-serif font-bold mb-4">EstateIQ</h3>
                <div className="w-full h-1 bg-white/30 rounded-full mb-8"></div>
                <div className="space-y-4 w-full">
                  <div className="h-12 bg-white/20 rounded-lg"></div>
                  <div className="h-12 bg-white/20 rounded-lg"></div>
                  <div className="h-12 bg-white rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-navy text-white pt-20 pb-10">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-coral rounded-lg flex items-center justify-center text-white">
                <Home size={20} />
              </div>
              <span className="text-2xl font-serif font-bold">EstateIQ</span>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              The most trusted platform for buying, selling, and renting premium real estate nationwide.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-coral transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Services</h4>
            <ul className="space-y-4 text-gray-400">
              {['Buying', 'Renting', 'Selling', 'New Construction', 'Mortgage'].map(item => (
                <li key={item}><a href="#" className="hover:text-coral transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Company</h4>
            <ul className="space-y-4 text-gray-400">
              {['About Us', 'Careers', 'Press', 'Blog', 'Contact'].map(item => (
                <li key={item}><a href="#" className="hover:text-coral transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Support</h4>
            <ul className="space-y-4 text-gray-400">
              {['Help Center', 'Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Fair Housing'].map(item => (
                <li key={item}><a href="#" className="hover:text-coral transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">© 2026 EstateIQ Real Estate. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-gray-500 text-xs">
              <div className="w-6 h-6 border border-gray-500 rounded flex items-center justify-center">=</div>
              Equal Housing Opportunity
            </div>
          </div>
        </div>
        <p className="text-center text-[10px] text-gray-600 mt-8 max-w-4xl mx-auto">
          Disclaimer: All listing information is deemed reliable but not guaranteed and subject to change. EstateIQ is a licensed real estate brokerage in all 50 states.
        </p>
      </div>
    </footer>
  );
};

const LiveActivity = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3000);
    const hideTimer = setTimeout(() => setVisible(false), 9000);
    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          className="fixed bottom-8 left-8 z-[60] bg-white p-3 rounded-full card-shadow border border-light-gray flex items-center gap-3 pr-6"
        >
          <img src="https://i.pravatar.cc/150?u=sarah2" alt="Sarah" className="w-10 h-10 rounded-full" />
          <p className="text-sm text-navy">
            <span className="font-bold">Sarah from Austin</span> just saved a home in Miami
          </p>
          <button onClick={() => setVisible(false)} className="text-gray-400 hover:text-navy ml-2">
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const StickyAlert = () => {
  return (
    <div className="hidden md:block bg-navy py-2 text-center text-white text-sm">
      <p>
        🏡 New listings added daily — <a href="#" className="text-coral font-bold hover:underline">SET ALERT NOW</a> and get notified instantly
      </p>
    </div>
  );
};

export default function App() {
  return (
    <main className="relative">
      <StickyAlert />
      <Navbar />
      <Hero />
      <FeaturedProperties />
      <HowItWorks />
      <NeighborhoodExplorer />
      <HomeValueEstimator />
      <SocialProof />
      <AgentsSection />
      <MortgageCalculator />
      <AppDownload />
      <Footer />
      <LiveActivity />
    </main>
  );
}

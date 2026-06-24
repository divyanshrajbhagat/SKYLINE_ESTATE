import { useState, useEffect, useRef, useCallback } from "react";
import {
  Search, MapPin, ChevronDown, ChevronLeft, ChevronRight,
  X, Menu, Phone, Mail, MessageCircle, Star, Check,
  Home, Building2, Users, Clock, Shield, Calendar,
  Bath, BedDouble, Maximize2, Wifi, Car, Waves,
  Dumbbell, Trees, ArrowRight, Instagram, Twitter,
  Facebook, Linkedin, Filter, SlidersHorizontal,
  Map, Grid3X3, Heart, Share2, Eye
} from "lucide-react";
import logoImg from "../logo.png";

// ─── Scroll animation hook ───────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const PROPERTIES = [
  { id: 1, title: "Prestige Skyline Tower", price: "₹4.2 Cr", location: "Whitefield, Bangalore", bhk: "3 BHK", area: "2,150 sqft", type: "Apartment", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop&auto=format", badge: "Featured", beds: 3, baths: 3, amenities: ["Parking", "Swimming Pool", "Gym", "Security", "Clubhouse"] },
  { id: 2, title: "Marina Bay Residences", price: "₹7.8 Cr", location: "Bandra West, Mumbai", bhk: "4 BHK", area: "3,400 sqft", type: "Penthouse", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop&auto=format", badge: "New", beds: 4, baths: 4, amenities: ["Parking", "Swimming Pool", "Gym", "Garden", "Security", "Clubhouse"] },
  { id: 3, title: "The Palm Grove Villas", price: "₹12.5 Cr", location: "Jubilee Hills, Hyderabad", bhk: "5 BHK", area: "5,800 sqft", type: "Villa", img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&h=400&fit=crop&auto=format", badge: "Premium", beds: 5, baths: 5, amenities: ["Parking", "Swimming Pool", "Gym", "Garden", "Security", "Clubhouse"] },
  { id: 4, title: "Downtown Luxe Suites", price: "₹2.9 Cr", location: "Koregaon Park, Pune", bhk: "2 BHK", area: "1,450 sqft", type: "Apartment", img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&h=400&fit=crop&auto=format", badge: null, beds: 2, baths: 2, amenities: ["Parking", "Gym", "Security"] },
  { id: 5, title: "Emirates Heights", price: "₹18.2 Cr", location: "Downtown Dubai, UAE", bhk: "4 BHK", area: "4,200 sqft", type: "Penthouse", img: "https://images.unsplash.com/photo-1459767129954-1b1c1f9b9ace?w=600&h=400&fit=crop&auto=format", badge: "Exclusive", beds: 4, baths: 5, amenities: ["Parking", "Swimming Pool", "Gym", "Security", "Clubhouse"] },
  { id: 6, title: "Green Valley Estate", price: "₹6.1 Cr", location: "Electronic City, Bangalore", bhk: "3 BHK", area: "2,800 sqft", type: "Villa", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop&auto=format", badge: null, beds: 3, baths: 3, amenities: ["Parking", "Swimming Pool", "Garden", "Security"] },
  { id: 7, title: "Oberoi Realty Residences", price: "₹9.4 Cr", location: "Goregaon East, Mumbai", bhk: "4 BHK", area: "3,100 sqft", type: "Apartment", img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop&auto=format", badge: "New", beds: 4, baths: 4, amenities: ["Parking", "Swimming Pool", "Gym", "Security", "Clubhouse"] },
  { id: 8, title: "Serene Heights Enclave", price: "₹3.6 Cr", location: "Sarjapur Road, Bangalore", bhk: "3 BHK", area: "1,950 sqft", type: "Apartment", img: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=600&h=400&fit=crop&auto=format", badge: null, beds: 3, baths: 2, amenities: ["Parking", "Gym", "Security"] },
];

const TESTIMONIALS = [
  { name: "Arjun Mehta", role: "Tech Entrepreneur, Bangalore", text: "Skyline Estate helped us find our dream home in under two weeks. The team was professional, responsive, and deeply knowledgeable about the Whitefield market.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format", rating: 5 },
  { name: "Priya Nair", role: "Investment Banker, Mumbai", text: "The attention to detail and the curated property shortlist saved us months of searching. Truly a premium experience from start to finish.", img: "https://images.unsplash.com/photo-1494790108755-2616b612b1e0?w=100&h=100&fit=crop&auto=format", rating: 5 },
  { name: "Rahul Singhania", role: "NRI Client, Dubai", text: "Managing a property purchase from abroad felt daunting, but Skyline Estate handled everything seamlessly. Trustworthy, transparent, and outstanding service.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format", rating: 5 },
  { name: "Anjali Kapoor", role: "Interior Designer, Hyderabad", text: "From the first call to the key handover, every step was flawless. The Palm Grove Villa they found us is beyond what we imagined.", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format", rating: 5 },
];

const TEAM = [
  { name: "Vikram Rajan", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&auto=format", deals: "340+ Deals" },
  { name: "Meera Iyer", role: "Head of Luxury Properties", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&auto=format", deals: "180+ Deals" },
  { name: "Aryan Shah", role: "Senior Property Advisor", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&auto=format", deals: "220+ Deals" },
  { name: "Deepa Krishnan", role: "International Markets Lead", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&auto=format", deals: "95+ Deals" },
];

const GALLERY = [
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=700&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&h=700&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=700&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=700&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=700&fit=crop&auto=format",
];

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar({ page, setPage }: { page: string; setPage: (p: string) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["home", "listings", "about", "contact"];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(255,248,235,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(26,26,24,0.08)" : "none",
        boxShadow: scrolled ? "0 2px 24px rgba(26,26,24,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-18 py-4">
        <button onClick={() => setPage("home")} className="flex items-center gap-2 group py-1">
          <img src={logoImg} alt="Skyline Estate Logo" className="h-8 md:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-102" />
        </button>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l}
              onClick={() => setPage(l)}
              className="text-sm font-medium capitalize transition-all duration-200 relative group"
              style={{ color: page === l ? "#8F9D68" : "#1a1a18", fontFamily: "'Inter', sans-serif" }}
            >
              {l}
              <span className="absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-300 group-hover:w-full"
                style={{ backgroundColor: "#8F9D68", width: page === l ? "100%" : "0%" }} />
            </button>
          ))}
          <button
            onClick={() => setPage("contact")}
            className="ml-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            style={{ backgroundColor: "#8F9D68", fontFamily: "'Inter', sans-serif" }}
          >
            Book a Visit
          </button>
        </div>

        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4 border-t" style={{ borderColor: "rgba(26,26,24,0.08)", backgroundColor: "rgba(255,248,235,0.98)" }}>
          {links.map((l) => (
            <button key={l} onClick={() => { setPage(l); setMobileOpen(false); }}
              className="text-left text-sm font-medium capitalize py-1"
              style={{ color: page === l ? "#8F9D68" : "#1a1a18" }}>
              {l}
            </button>
          ))}
          <button onClick={() => { setPage("contact"); setMobileOpen(false); }}
            className="px-5 py-2.5 rounded-full text-sm font-semibold text-white text-center"
            style={{ backgroundColor: "#8F9D68" }}>
            Book a Visit
          </button>
        </div>
      )}
    </nav>
  );
}

// ─── Property Card ─────────────────────────────────────────────────────────────
function PropertyCard({ p, onClick }: { p: typeof PROPERTIES[0]; onClick: () => void }) {
  const [liked, setLiked] = useState(false);
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
      style={{ backgroundColor: "#fff", boxShadow: "0 2px 12px rgba(26,26,24,0.07)", border: "1px solid rgba(26,26,24,0.06)" }}
    >
      <div className="relative overflow-hidden h-56 bg-muted">
        <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-107" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        {p.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white"
            style={{ backgroundColor: p.badge === "Exclusive" ? "#7A57CD" : "#8F9D68", fontFamily: "'Inter', sans-serif" }}>
            {p.badge}
          </span>
        )}
        <div className="absolute top-3 right-3 flex gap-2">
          <button onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{ backgroundColor: "rgba(255,255,255,0.9)" }}>
            <Heart size={14} fill={liked ? "#e53e3e" : "none"} stroke={liked ? "#e53e3e" : "#1a1a18"} />
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="text-xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif", textShadow: "0 1px 4px rgba(0,0,0,0.3)" }}>
            {p.price}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-base mb-1 line-clamp-1" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>{p.title}</h3>
        <div className="flex items-center gap-1 mb-3">
          <MapPin size={12} style={{ color: "#8F9D68" }} />
          <span className="text-xs" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{p.location}</span>
        </div>
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-1">
            <BedDouble size={13} style={{ color: "#8F9D68" }} />
            <span className="text-xs font-medium" style={{ color: "#1a1a18", fontFamily: "'Inter', sans-serif" }}>{p.bhk}</span>
          </div>
          <div className="w-px h-3 bg-border" />
          <div className="flex items-center gap-1">
            <Maximize2 size={13} style={{ color: "#8F9D68" }} />
            <span className="text-xs" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{p.area}</span>
          </div>
          <div className="w-px h-3 bg-border" />
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: "#f5efe0", color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>{p.type}</span>
        </div>
        <button className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:shadow-md"
          style={{ backgroundColor: "#f5efe0", color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>
          View Details
        </button>
      </div>
    </div>
  );
}

// ─── HomePage ─────────────────────────────────────────────────────────────────
function HomePage({ setPage, setDetailId }: { setPage: (p: string) => void; setDetailId: (id: number) => void }) {
  const [heroVisible, setHeroVisible] = useState(false);
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [propType, setPropType] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFF8EB" }}>
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1800&h=1100&fit=crop&auto=format"
            alt="Luxury city skyline"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(26,26,24,0.72) 0%, rgba(26,26,24,0.45) 60%, rgba(143,157,104,0.25) 100%)" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-24">
          <div style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(40px)", transition: "opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s" }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-white/20 backdrop-blur-sm"
              style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#8F9D68" }} />
              <span className="text-white/90 text-xs font-medium tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>Premium Properties Across India & UAE</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 leading-tight max-w-3xl"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Find Your Dream<br />
              <span style={{ color: "#a8b87c" }}>Property</span> Today
            </h1>
            <p className="text-white/75 text-lg md:text-xl max-w-xl mb-12 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              Trusted by 2,000+ families. Verified listings, expert agents, and a seamless journey from search to keys.
            </p>

            {/* Search Bar */}
            <div className="rounded-2xl p-2 flex flex-col md:flex-row gap-2 max-w-3xl"
              style={{ backgroundColor: "rgba(255,255,255,0.95)", boxShadow: "0 8px 40px rgba(0,0,0,0.18)", backdropFilter: "blur(12px)" }}>
              <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl" style={{ backgroundColor: "#f5efe0" }}>
                <MapPin size={16} style={{ color: "#8F9D68" }} />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location (e.g. Bangalore, Dubai)"
                  className="bg-transparent text-sm outline-none flex-1 placeholder:text-gray-400"
                  style={{ fontFamily: "'Inter', sans-serif", color: "#1a1a18" }}
                />
              </div>
              <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl" style={{ backgroundColor: "#f5efe0" }}>
                <span className="text-sm font-medium" style={{ color: "#8F9D68", fontFamily: "'DM Mono', monospace" }}>₹</span>
                <select value={budget} onChange={(e) => setBudget(e.target.value)}
                  className="bg-transparent text-sm outline-none flex-1 appearance-none"
                  style={{ fontFamily: "'Inter', sans-serif", color: budget ? "#1a1a18" : "#9ca3af" }}>
                  <option value="">Budget Range</option>
                  <option>Under ₹1 Cr</option>
                  <option>₹1–3 Cr</option>
                  <option>₹3–7 Cr</option>
                  <option>₹7–15 Cr</option>
                  <option>₹15 Cr+</option>
                </select>
              </div>
              <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl" style={{ backgroundColor: "#f5efe0" }}>
                <Building2 size={15} style={{ color: "#8F9D68" }} />
                <select value={propType} onChange={(e) => setPropType(e.target.value)}
                  className="bg-transparent text-sm outline-none flex-1 appearance-none"
                  style={{ fontFamily: "'Inter', sans-serif", color: propType ? "#1a1a18" : "#9ca3af" }}>
                  <option value="">Property Type</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Penthouse</option>
                  <option>Plot</option>
                </select>
              </div>
              <button
                onClick={() => setPage("listings")}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 whitespace-nowrap"
                style={{ backgroundColor: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>
                <Search size={15} />
                Search
              </button>
            </div>

            <div className="flex items-center gap-8 mt-10">
              {[["2,000+", "Happy Families"], ["500+", "Premium Listings"], ["12+", "Cities Covered"]].map(([n, l]) => (
                <div key={l}>
                  <div className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>{n}</div>
                  <div className="text-white/60 text-xs mt-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-white text-xs tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>Scroll</span>
          <div className="w-px h-8 bg-white/50 animate-pulse" />
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <Reveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>Handpicked For You</p>
              <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>
                Featured Properties
              </h2>
            </div>
            <button onClick={() => setPage("listings")} className="hidden md:flex items-center gap-2 text-sm font-medium transition-all hover:gap-3"
              style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>
              View All <ArrowRight size={15} />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROPERTIES.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <PropertyCard p={p} onClick={() => { setDetailId(p.id); setPage("detail"); }} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <button onClick={() => setPage("listings")} className="px-8 py-3 rounded-full font-semibold text-sm text-white"
            style={{ backgroundColor: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>
            View All Properties
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 lg:px-10" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>Why Skyline</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>
              The Skyline Estate Difference
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, label: "Verified Listings", desc: "Every property is personally vetted by our team — no scams, no surprises." },
              { icon: Users, label: "Trusted Agents", desc: "RERA-certified advisors with deep local market expertise and integrity." },
              { icon: Calendar, label: "Easy Booking", desc: "Schedule site visits online in under 60 seconds. We handle the rest." },
              { icon: Clock, label: "24/7 Support", desc: "Round-the-clock assistance via call, WhatsApp, or live chat." },
            ].map(({ icon: Icon, label, desc }, i) => (
              <Reveal key={label} delay={i * 80}>
                <div className="group p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={{ borderColor: "rgba(26,26,24,0.08)", backgroundColor: "#FFF8EB" }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300 group-hover:scale-110"
                    style={{ backgroundColor: "#8F9D6818" }}>
                    <Icon size={22} style={{ color: "#8F9D68" }} />
                  </div>
                  <h3 className="font-semibold text-base mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>{label}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 px-6 lg:px-10" style={{ backgroundColor: "#8F9D68" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[["₹4,200 Cr+", "Properties Sold"], ["2,000+", "Happy Clients"], ["12+", "Cities"], ["98%", "Client Satisfaction"]].map(([n, l]) => (
            <Reveal key={l}>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{n}</div>
                <div className="text-white/70 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>Client Stories</p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>
            What Our Clients Say
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 70}>
              <div className="p-6 rounded-2xl h-full flex flex-col"
                style={{ backgroundColor: "#fff", border: "1px solid rgba(26,26,24,0.07)", boxShadow: "0 2px 12px rgba(26,26,24,0.05)" }}>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={13} fill="#c9a84c" stroke="#c9a84c" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed flex-1 mb-5 italic" style={{ color: "#3a3a32", fontFamily: "'Playfair Display', serif" }}>
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-sm" style={{ fontFamily: "'Inter', sans-serif", color: "#1a1a18" }}>{t.name}</div>
                    <div className="text-xs" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-10 mx-6 lg:mx-10 mb-16 rounded-3xl overflow-hidden relative"
        style={{ background: "linear-gradient(135deg, #1a1a18 0%, #2d2d28 60%, #3a3a30 100%)" }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 70% 50%, #8F9D68 0%, transparent 60%)" }} />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>Ready to Begin?</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Looking to Buy or Rent?<br />
              <span style={{ color: "#a8b87c" }}>Let's Find Your Perfect Property</span>
            </h2>
            <p className="text-white/60 mb-10 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>
              Our expert advisors are ready to guide you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => setPage("contact")}
                className="px-8 py-4 rounded-full font-semibold text-base text-white transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
                style={{ backgroundColor: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>
                Contact Now
              </button>
              <button onClick={() => setPage("listings")}
                className="px-8 py-4 rounded-full font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 border"
                style={{ borderColor: "rgba(255,255,255,0.3)", color: "#fff", fontFamily: "'Inter', sans-serif" }}>
                Browse Listings
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

// ─── ListingsPage ──────────────────────────────────────────────────────────────
function ListingsPage({ setPage, setDetailId }: { setPage: (p: string) => void; setDetailId: (id: number) => void }) {
  // Temporary states for filters (active controls in sidebar)
  const [tempPriceRange, setTempPriceRange] = useState(200);
  const [tempBeds, setTempBeds] = useState(0);
  const [tempType, setTempType] = useState("All");
  const [tempAmenities, setTempAmenities] = useState<string[]>([]);

  // Applied states (used for actual filtering)
  const [appliedPriceRange, setAppliedPriceRange] = useState(200);
  const [appliedBeds, setAppliedBeds] = useState(0);
  const [appliedType, setAppliedType] = useState("All");
  const [appliedAmenities, setAppliedAmenities] = useState<string[]>([]);

  const [view, setView] = useState<"grid" | "map">("grid");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleTempAmenity = (a: string) =>
    setTempAmenities((prev) => prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]);

  const handleApplyFilters = () => {
    setAppliedPriceRange(tempPriceRange);
    setAppliedBeds(tempBeds);
    setAppliedType(tempType);
    setAppliedAmenities(tempAmenities);
    setSidebarOpen(false);
  };

  const handleResetFilters = () => {
    setTempPriceRange(200);
    setTempBeds(0);
    setTempType("All");
    setTempAmenities([]);
    setAppliedPriceRange(200);
    setAppliedBeds(0);
    setAppliedType("All");
    setAppliedAmenities([]);
    setSidebarOpen(false);
  };

  const filtered = PROPERTIES.filter((p) => {
    if (appliedBeds > 0 && p.beds < appliedBeds) return false;
    if (appliedType !== "All" && p.type !== appliedType) return false;
    
    // Price range comparison
    const priceNum = parseFloat(p.price.replace(/[^0-9.]/g, ""));
    const maxPrice = appliedPriceRange / 10;
    if (appliedPriceRange < 200 && priceNum > maxPrice) return false;
    
    // Amenities check
    if (appliedAmenities.length > 0) {
      const propAmenities = (p as any).amenities || [];
      const hasAll = appliedAmenities.every((a) => propAmenities.includes(a));
      if (!hasAll) return false;
    }
    
    return true;
  });

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: "#FFF8EB" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <Reveal>
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>All Properties</p>
            <div className="flex items-center justify-between">
              <h1 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>
                Property Listings
              </h1>
              <div className="flex items-center gap-3">
                <button onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="md:hidden flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border"
                  style={{ borderColor: "rgba(26,26,24,0.12)", fontFamily: "'Inter', sans-serif" }}>
                  <Filter size={14} /> Filters
                </button>
                <div className="flex items-center gap-1 p-1 rounded-xl border" style={{ borderColor: "rgba(26,26,24,0.12)", backgroundColor: "#fff" }}>
                  <button onClick={() => setView("grid")} className="p-2 rounded-lg transition-colors"
                    style={{ backgroundColor: view === "grid" ? "#8F9D68" : "transparent" }}>
                    <Grid3X3 size={14} color={view === "grid" ? "#fff" : "#7a7568"} />
                  </button>
                  <button onClick={() => setView("map")} className="p-2 rounded-lg transition-colors"
                    style={{ backgroundColor: view === "map" ? "#8F9D68" : "transparent" }}>
                    <Map size={14} color={view === "map" ? "#fff" : "#7a7568"} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className={`md:block shrink-0 w-72 ${sidebarOpen ? "block" : "hidden"} md:block`}>
            <div className="rounded-2xl p-6 sticky top-24" style={{ backgroundColor: "#fff", border: "1px solid rgba(26,26,24,0.08)", boxShadow: "0 2px 16px rgba(26,26,24,0.05)" }}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>Filters</h3>
                <button className="text-xs font-medium" style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}
                  onClick={handleResetFilters}>
                  Reset All
                </button>
              </div>

              <div className="mb-6">
                <label className="text-xs font-semibold uppercase tracking-wider mb-3 block" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>Max Price</label>
                <div className="mb-2 flex justify-between items-center">
                  <span className="text-sm font-semibold" style={{ color: "#1a1a18", fontFamily: "'DM Mono', monospace" }}>₹{tempPriceRange > 150 ? `${(tempPriceRange / 10).toFixed(0)} Cr+` : `${(tempPriceRange / 10).toFixed(1)} Cr`}</span>
                </div>
                <input type="range" min={10} max={200} value={tempPriceRange} onChange={(e) => setTempPriceRange(+e.target.value)}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: "#8F9D68", backgroundColor: "#ede8dc" }} />
                <div className="flex justify-between text-xs mt-1" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>
                  <span>₹1 Cr</span><span>₹20 Cr+</span>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-xs font-semibold uppercase tracking-wider mb-3 block" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>Bedrooms</label>
                <div className="flex gap-2 flex-wrap">
                  {[0, 1, 2, 3, 4, 5].map((b) => (
                    <button key={b} onClick={() => setTempBeds(b)}
                      className="w-10 h-10 rounded-xl text-sm font-medium transition-all duration-150"
                      style={{
                        backgroundColor: tempBeds === b ? "#8F9D68" : "#f5efe0",
                        color: tempBeds === b ? "#fff" : "#1a1a18",
                        fontFamily: "'Inter', sans-serif"
                      }}>
                      {b === 0 ? "All" : b === 5 ? "5+" : b}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="text-xs font-semibold uppercase tracking-wider mb-3 block" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>Property Type</label>
                <div className="flex flex-col gap-2">
                  {["All", "Apartment", "Villa", "Penthouse", "Plot"].map((t) => (
                    <button key={t} onClick={() => setTempType(t)}
                      className="flex items-center gap-2 text-sm py-2 px-3 rounded-xl text-left transition-all"
                      style={{
                        backgroundColor: tempType === t ? "#8F9D6818" : "transparent",
                        color: tempType === t ? "#8F9D68" : "#1a1a18",
                        fontFamily: "'Inter', sans-serif"
                      }}>
                      {tempType === t && <Check size={12} style={{ color: "#8F9D68" }} />}
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="text-xs font-semibold uppercase tracking-wider mb-3 block" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>Amenities</label>
                <div className="flex flex-col gap-2">
                  {["Parking", "Swimming Pool", "Gym", "Garden", "Security", "Clubhouse"].map((a) => (
                    <label key={a} className="flex items-center gap-2 cursor-pointer">
                      <div onClick={() => toggleTempAmenity(a)}
                        className="w-4.5 h-4.5 rounded border flex items-center justify-center transition-all"
                        style={{
                          borderColor: tempAmenities.includes(a) ? "#8F9D68" : "rgba(26,26,24,0.2)",
                          backgroundColor: tempAmenities.includes(a) ? "#8F9D68" : "transparent"
                        }}>
                        {tempAmenities.includes(a) && <Check size={10} color="white" />}
                      </div>
                      <span className="text-sm" style={{ color: "#1a1a18", fontFamily: "'Inter', sans-serif" }}>{a}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t flex flex-col gap-3" style={{ borderColor: "rgba(26,26,24,0.08)" }}>
                <button
                  onClick={handleApplyFilters}
                  className="w-full py-3 rounded-xl font-semibold text-white text-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2"
                  style={{ backgroundColor: "#8F9D68", fontFamily: "'Inter', sans-serif" }}
                >
                  <SlidersHorizontal size={14} /> Apply Filters
                </button>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <p className="text-sm mb-6" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>
              Showing <span className="font-semibold" style={{ color: "#1a1a18" }}>{filtered.length}</span> properties
            </p>
            {view === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((p, i) => (
                  <Reveal key={p.id} delay={i * 50}>
                    <PropertyCard p={p} onClick={() => { setDetailId(p.id); setPage("detail"); }} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden h-[600px] flex items-center justify-center relative"
                style={{ backgroundColor: "#e8e2d6", border: "1px solid rgba(26,26,24,0.1)" }}>
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=600&fit=crop&auto=format"
                  alt="Map view" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white px-6 py-4 rounded-2xl shadow-lg text-center">
                    <Map size={28} style={{ color: "#8F9D68", margin: "0 auto 8px" }} />
                    <p className="font-semibold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>Interactive Map</p>
                    <p className="text-xs mt-1" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>Connect your Maps API key to enable</p>
                  </div>
                </div>
                {PROPERTIES.slice(0, 5).map((p, i) => (
                  <button key={p.id} onClick={() => { setDetailId(p.id); setPage("detail"); }}
                    className="absolute w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg transition-transform hover:scale-110"
                    style={{
                      backgroundColor: "#8F9D68",
                      top: `${20 + i * 12}%`,
                      left: `${15 + i * 17}%`,
                      fontFamily: "'DM Mono', monospace"
                    }}>
                    <MapPin size={14} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DetailPage ────────────────────────────────────────────────────────────────
function DetailPage({ id, setPage }: { id: number; setPage: (p: string) => void }) {
  const property = PROPERTIES.find((p) => p.id === id) || PROPERTIES[0];
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", date: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const nextImg = () => setGalleryIdx((i) => (i + 1) % GALLERY.length);
  const prevImg = () => setGalleryIdx((i) => (i - 1 + GALLERY.length) % GALLERY.length);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setBookingOpen(false); setSubmitted(false); }, 2000);
  };

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: "#FFF8EB" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        {/* Back */}
        <button onClick={() => setPage("listings")} className="flex items-center gap-2 mb-8 text-sm font-medium transition-all hover:gap-3"
          style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>
          <ChevronLeft size={16} /> Back to Listings
        </button>

        {/* Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10 rounded-2xl overflow-hidden" style={{ height: "480px" }}>
          <div className="lg:col-span-2 relative group overflow-hidden rounded-2xl bg-muted">
            <img src={GALLERY[galleryIdx]} alt="Property" className="w-full h-full object-cover transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <button onClick={prevImg} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ backgroundColor: "rgba(255,255,255,0.9)" }}>
              <ChevronLeft size={18} />
            </button>
            <button onClick={nextImg} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ backgroundColor: "rgba(255,255,255,0.9)" }}>
              <ChevronRight size={18} />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {GALLERY.map((_, i) => (
                <button key={i} onClick={() => setGalleryIdx(i)}
                  className="rounded-full transition-all duration-200"
                  style={{ width: galleryIdx === i ? "20px" : "8px", height: "8px", backgroundColor: galleryIdx === i ? "#8F9D68" : "rgba(255,255,255,0.6)" }} />
              ))}
            </div>
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="p-2 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.9)" }}><Share2 size={14} /></button>
              <button className="p-2 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.9)" }}><Heart size={14} /></button>
            </div>
          </div>
          <div className="hidden lg:grid grid-rows-2 gap-4">
            {GALLERY.slice(1, 3).map((img, i) => (
              <div key={i} className="rounded-2xl overflow-hidden cursor-pointer bg-muted" onClick={() => setGalleryIdx(i + 1)}>
                <img src={img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Info */}
          <div className="lg:col-span-2">
            <Reveal>
              <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                <div>
                  {property.badge && (
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white mb-3"
                      style={{ backgroundColor: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>{property.badge}</span>
                  )}
                  <h1 className="text-2xl md:text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>
                    {property.title}
                  </h1>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} style={{ color: "#8F9D68" }} />
                    <span style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{property.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#8F9D68" }}>{property.price}</div>
                  <div className="text-sm" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>All-inclusive price</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 p-5 rounded-2xl mb-8"
                style={{ backgroundColor: "#fff", border: "1px solid rgba(26,26,24,0.08)" }}>
                {[
                  { icon: BedDouble, label: "Bedrooms", val: `${property.beds} BHK` },
                  { icon: Bath, label: "Bathrooms", val: `${property.baths} Bath` },
                  { icon: Maximize2, label: "Area", val: property.area },
                ].map(({ icon: Icon, label, val }) => (
                  <div key={label} className="text-center">
                    <Icon size={20} className="mx-auto mb-1" style={{ color: "#8F9D68" }} />
                    <div className="font-semibold text-sm" style={{ fontFamily: "'Inter', sans-serif", color: "#1a1a18" }}>{val}</div>
                    <div className="text-xs" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{label}</div>
                  </div>
                ))}
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>Description</h2>
                <p className="leading-relaxed mb-3" style={{ color: "#3a3a32", fontFamily: "'Inter', sans-serif" }}>
                  Welcome to <strong>{property.title}</strong> — a rare opportunity to own a meticulously designed residence in one of {property.location.split(",")[0]}'s most sought-after addresses. This {property.bhk} unit spans {property.area} of intelligently designed living space, blending contemporary architecture with refined finishes.
                </p>
                <p className="leading-relaxed" style={{ color: "#3a3a32", fontFamily: "'Inter', sans-serif" }}>
                  The residence features floor-to-ceiling windows that frame panoramic city or landscape views, a chef's kitchen with premium European appliances, and expansive living areas ideal for entertaining. Each bedroom is en-suite with fitted wardrobes and premium sanitary fittings. Residents enjoy access to world-class amenities within a secure, landscaped complex.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-bold mb-5" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    { icon: Car, label: "Covered Parking" },
                    { icon: Waves, label: "Swimming Pool" },
                    { icon: Dumbbell, label: "Fitness Centre" },
                    { icon: Trees, label: "Landscaped Garden" },
                    { icon: Wifi, label: "High-Speed Wi-Fi" },
                    { icon: Shield, label: "24/7 Security" },
                    { icon: Users, label: "Clubhouse" },
                    { icon: Home, label: "Concierge Service" },
                    { icon: Eye, label: "CCTV Surveillance" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-2 p-3 rounded-xl"
                      style={{ backgroundColor: "#fff", border: "1px solid rgba(26,26,24,0.08)" }}>
                      <Icon size={15} style={{ color: "#8F9D68" }} />
                      <span className="text-sm" style={{ fontFamily: "'Inter', sans-serif", color: "#1a1a18" }}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden h-56 relative" style={{ backgroundColor: "#e8e2d6" }}>
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=300&fit=crop&auto=format"
                  alt="Map" className="w-full h-full object-cover opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                    <MapPin size={16} style={{ color: "#8F9D68" }} />
                    <span className="text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif", color: "#1a1a18" }}>{property.location}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sticky CTA */}
          <div>
            <div className="sticky top-24 rounded-2xl p-6" style={{ backgroundColor: "#fff", border: "1px solid rgba(26,26,24,0.08)", boxShadow: "0 4px 24px rgba(26,26,24,0.07)" }}>
              <div className="flex items-center gap-3 mb-5 pb-5 border-b" style={{ borderColor: "rgba(26,26,24,0.08)" }}>
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format"
                  alt="Agent" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-sm" style={{ fontFamily: "'Inter', sans-serif", color: "#1a1a18" }}>Vikram Rajan</div>
                  <div className="text-xs" style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>Senior Property Advisor</div>
                  <div className="flex items-center gap-1 mt-0.5">
                    {[1,2,3,4,5].map(i => <Star key={i} size={10} fill="#c9a84c" stroke="#c9a84c" />)}
                    <span className="text-xs ml-1" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>4.9</span>
                  </div>
                </div>
              </div>

              <button onClick={() => setBookingOpen(true)}
                className="w-full py-3.5 rounded-xl font-semibold text-white mb-3 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                style={{ backgroundColor: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>
                Book a Site Visit
              </button>
              <a href="tel:+919939503450"
                className="w-full py-3.5 rounded-xl font-semibold mb-3 flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 border"
                style={{ borderColor: "rgba(26,26,24,0.12)", color: "#1a1a18", fontFamily: "'Inter', sans-serif" }}>
                <Phone size={15} /> Contact Agent
              </a>
              <a href={`https://wa.me/919939503450?text=${encodeURIComponent(`Hi! I am interested in "${property.title}" in ${property.location}. Could you please share more details?`)}`} target="_blank" rel="noreferrer"
                className="w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
                style={{ backgroundColor: "#25D366", color: "#fff", fontFamily: "'Inter', sans-serif" }}>
                <MessageCircle size={15} /> WhatsApp
              </a>

              <div className="mt-5 pt-5 border-t space-y-2" style={{ borderColor: "rgba(26,26,24,0.08)" }}>
                {[["RERA Approved", "MH-2024-RERA-00823"], ["Possession", "Ready to Move"], ["Age", "0–2 Years"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs">
                    <span style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{k}</span>
                    <span className="font-medium" style={{ color: "#1a1a18", fontFamily: "'Inter', sans-serif" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(26,26,24,0.6)", backdropFilter: "blur(6px)" }}>
          <div className="w-full max-w-md rounded-2xl p-7 relative animate-in"
            style={{ backgroundColor: "#fff", boxShadow: "0 24px 60px rgba(26,26,24,0.2)" }}>
            <button onClick={() => setBookingOpen(false)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors">
              <X size={16} />
            </button>
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: "#8F9D6820" }}>
                  <Check size={28} style={{ color: "#8F9D68" }} />
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>Visit Booked!</h3>
                <p className="text-sm" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>Our agent will confirm your appointment within 2 hours.</p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>Book a Site Visit</h3>
                <p className="text-sm mb-6" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{property.title} — {property.location}</p>
                <form onSubmit={handleBook} className="flex flex-col gap-4">
                  {[
                    { label: "Full Name", key: "name", type: "text", placeholder: "Arjun Mehta" },
                    { label: "Phone Number", key: "phone", type: "tel", placeholder: "+91 9939503450" },
                    { label: "Preferred Date", key: "date", type: "date", placeholder: "" },
                  ].map(({ label, key, type, placeholder }) => (
                    <div key={key}>
                      <label className="text-xs font-semibold mb-1.5 block uppercase tracking-wider" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{label}</label>
                      <input
                        required
                        type={type}
                        placeholder={placeholder}
                        value={form[key as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-all focus:border-primary"
                        style={{ borderColor: "rgba(26,26,24,0.15)", backgroundColor: "#f5efe0", fontFamily: "'Inter', sans-serif", color: "#1a1a18" }}
                      />
                    </div>
                  ))}
                  <div>
                    <label className="text-xs font-semibold mb-1.5 block uppercase tracking-wider" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>Message (optional)</label>
                    <textarea
                      rows={2}
                      placeholder="Any specific requirements?"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-all resize-none focus:border-primary"
                      style={{ borderColor: "rgba(26,26,24,0.15)", backgroundColor: "#f5efe0", fontFamily: "'Inter', sans-serif", color: "#1a1a18" }}
                    />
                  </div>
                  <button type="submit" className="py-3.5 rounded-xl font-semibold text-white transition-all hover:shadow-lg hover:-translate-y-0.5"
                    style={{ backgroundColor: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>
                    Confirm Visit
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── AboutPage ─────────────────────────────────────────────────────────────────
function AboutPage({ setPage }: { setPage: (p: string) => void }) {
  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: "#FFF8EB" }}>
      {/* Hero */}
      <section className="relative py-32 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&h=700&fit=crop&auto=format"
            alt="Office" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(26,26,24,0.8) 0%, rgba(26,26,24,0.5) 100%)" }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#a8b87c", fontFamily: "'Inter', sans-serif" }}>Our Story</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Built on Trust.<br /><span style={{ color: "#a8b87c" }}>Driven by Excellence.</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
              Since 2012, Skyline Estate has been India's most trusted name in premium residential and commercial real estate — from Bangalore to Dubai.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>Who We Are</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>
                Redefining the Real Estate Experience
              </h2>
              <p className="leading-relaxed mb-4" style={{ color: "#3a3a32", fontFamily: "'Inter', sans-serif" }}>
                At Skyline Estate, we believe that finding a home is one of life's most significant milestones. Our team of over 120 certified advisors brings decades of collective expertise across residential, luxury, and commercial segments.
              </p>
              <p className="leading-relaxed mb-8" style={{ color: "#3a3a32", fontFamily: "'Inter', sans-serif" }}>
                We operate across 12 cities in India and maintain a strong presence in Dubai, catering to resident, NRI, and institutional clients with equal dedication. Every transaction is backed by thorough due diligence, legal verification, and post-sale support.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[["₹4,200 Cr+", "In Closed Deals"], ["12 Years", "Market Experience"], ["120+", "Certified Advisors"], ["12", "City Presence"]].map(([n, l]) => (
                  <div key={l} className="p-4 rounded-xl" style={{ backgroundColor: "#fff", border: "1px solid rgba(26,26,24,0.08)" }}>
                    <div className="text-2xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "#8F9D68" }}>{n}</div>
                    <div className="text-xs" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="rounded-2xl overflow-hidden h-96 bg-muted">
              <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&h=500&fit=crop&auto=format"
                alt="Team" className="w-full h-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission + Vision */}
      <section className="py-16 px-6 lg:px-10" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { label: "Our Mission", color: "#8F9D68", text: "To simplify the property buying and renting journey through verified listings, transparent processes, and personalised advisory — making premium real estate accessible to every aspiring homeowner." },
            { label: "Our Vision", color: "#7A57CD", text: "To become South Asia's most respected and digitally-forward real estate platform — where every client, from first-time buyer to seasoned investor, feels guided, valued, and empowered." },
          ].map(({ label, color, text }) => (
            <Reveal key={label}>
              <div className="p-8 rounded-2xl h-full" style={{ backgroundColor: "#FFF8EB", border: "1px solid rgba(26,26,24,0.08)" }}>
                <div className="w-10 h-1 rounded-full mb-5" style={{ backgroundColor: color }} />
                <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>{label}</h3>
                <p className="leading-relaxed" style={{ color: "#3a3a32", fontFamily: "'Inter', sans-serif" }}>{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <Reveal className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>The People Behind Skyline</p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>Meet Our Team</h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 80}>
              <div className="group text-center">
                <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 bg-muted">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h3 className="font-semibold text-base mb-0.5" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>{m.name}</h3>
                <p className="text-sm mb-1" style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>{m.role}</p>
                <span className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: "#f5efe0", color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{m.deals}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 lg:px-10 mb-16 mx-6 lg:mx-10 rounded-3xl text-center"
        style={{ background: "linear-gradient(135deg, #8F9D68 0%, #6a7a4e 100%)" }}>
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Ready to Work With Us?
          </h2>
          <p className="text-white/70 mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>Let's turn your property ambitions into reality.</p>
          <button onClick={() => setPage("contact")}
            className="px-8 py-4 rounded-full font-semibold text-base bg-white transition-all hover:shadow-xl hover:-translate-y-0.5"
            style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>
            Get in Touch
          </button>
        </Reveal>
      </section>
    </div>
  );
}

// ─── ContactPage ───────────────────────────────────────────────────────────────
function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "", type: "Buy" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", phone: "", email: "", message: "", type: "Buy" });
  };

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: "#FFF8EB" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <Reveal className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>Reach Out</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>
            Let's Talk Property
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>
            Whether you're buying, renting, or investing — our team is ready to guide you every step of the way.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Reveal>
              <div className="p-8 rounded-2xl" style={{ backgroundColor: "#fff", border: "1px solid rgba(26,26,24,0.08)" }}>
                <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>Contact Details</h2>
                {[
                  { icon: Phone, label: "Phone", val: "+91 9939503450" },
                  { icon: Mail, label: "Email", val: "divyanshrajbhagat@gmail.com" },
                  { icon: MapPin, label: "HQ", val: "Brigade Road, Bangalore 560 001" },
                  { icon: Clock, label: "Hours", val: "Mon–Sat, 9 AM – 7 PM IST" },
                ].map(({ icon: Icon, label, val }) => (
                  <div key={label} className="flex items-start gap-4 mb-5">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "#8F9D6818" }}>
                      <Icon size={17} style={{ color: "#8F9D68" }} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{label}</div>
                      <div className="text-sm font-medium" style={{ color: "#1a1a18", fontFamily: "'Inter', sans-serif" }}>{val}</div>
                    </div>
                  </div>
                ))}
                <div className="pt-5 border-t flex gap-3" style={{ borderColor: "rgba(26,26,24,0.08)" }}>
                  {[Instagram, Twitter, Facebook, Linkedin].map((Icon, i) => (
                    <a key={i} href="#" className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                      style={{ backgroundColor: "#f5efe0", color: "#8F9D68" }}>
                      <Icon size={15} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Map placeholder */}
            <Reveal delay={100}>
              <div className="rounded-2xl overflow-hidden h-48 relative bg-muted">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=700&h=300&fit=crop&auto=format"
                  alt="Location map" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow">
                    <MapPin size={15} style={{ color: "#8F9D68" }} />
                    <span className="text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Brigade Road, Bangalore</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal className="lg:col-span-3" delay={120}>
            <div className="p-8 rounded-2xl h-full" style={{ backgroundColor: "#fff", border: "1px solid rgba(26,26,24,0.08)" }}>
              <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>Send Us a Message</h2>
              <p className="text-sm mb-7" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>We typically respond within 2 business hours.</p>

              {sent ? (
                <div className="py-14 text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: "#8F9D6820" }}>
                    <Check size={28} style={{ color: "#8F9D68" }} />
                  </div>
                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a18" }}>Message Sent!</h3>
                  <p className="text-sm" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>Our team will be in touch shortly. Thank you.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                      { label: "Full Name", key: "name", type: "text", placeholder: "Arjun Mehta" },
                      { label: "Phone Number", key: "phone", type: "tel", placeholder: "+91 9939503450" },
                    ].map(({ label, key, type, placeholder }) => (
                      <div key={key}>
                        <label className="text-xs font-semibold mb-1.5 block uppercase tracking-wider" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>{label}</label>
                        <input required type={type} placeholder={placeholder}
                          value={form[key as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-all"
                          style={{ borderColor: "rgba(26,26,24,0.12)", backgroundColor: "#f5efe0", fontFamily: "'Inter', sans-serif", color: "#1a1a18" }}
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="text-xs font-semibold mb-1.5 block uppercase tracking-wider" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>Email Address</label>
                    <input required type="email" placeholder="arjun@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-all"
                      style={{ borderColor: "rgba(26,26,24,0.12)", backgroundColor: "#f5efe0", fontFamily: "'Inter', sans-serif", color: "#1a1a18" }}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold mb-1.5 block uppercase tracking-wider" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>I'm Looking To</label>
                    <div className="flex gap-3">
                      {["Buy", "Rent", "Invest", "Sell"].map((t) => (
                        <button key={t} type="button" onClick={() => setForm({ ...form, type: t })}
                          className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
                          style={{
                            backgroundColor: form.type === t ? "#8F9D68" : "#f5efe0",
                            color: form.type === t ? "#fff" : "#1a1a18",
                            fontFamily: "'Inter', sans-serif"
                          }}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold mb-1.5 block uppercase tracking-wider" style={{ color: "#7a7568", fontFamily: "'Inter', sans-serif" }}>Message</label>
                    <textarea required rows={5} placeholder="Tell us about your requirements, budget, preferred locations..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-all resize-none"
                      style={{ borderColor: "rgba(26,26,24,0.12)", backgroundColor: "#f5efe0", fontFamily: "'Inter', sans-serif", color: "#1a1a18" }}
                    />
                  </div>
                  <button type="submit" className="py-4 rounded-xl font-semibold text-white transition-all hover:shadow-lg hover:-translate-y-0.5"
                    style={{ backgroundColor: "#8F9D68", fontFamily: "'Inter', sans-serif" }}>
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────────
function Footer({ setPage }: { setPage: (p: string) => void }) {
  return (
    <footer style={{ backgroundColor: "#1a1a18", color: "#fff" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <button onClick={() => setPage("home")} className="flex items-center gap-2 mb-4 py-1">
              <img src={logoImg} alt="Skyline Estate Logo" className="h-8 md:h-9 w-auto object-contain transition-transform duration-300 hover:scale-102" />
            </button>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'Inter', sans-serif" }}>
              India's most trusted luxury real estate platform. From Bangalore to Dubai — we help you find, own, and invest with confidence.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                  style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}>
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-5 uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Inter', sans-serif" }}>Navigation</h4>
            <div className="flex flex-col gap-3">
              {["home", "listings", "about", "contact"].map((l) => (
                <button key={l} onClick={() => setPage(l)}
                  className="text-sm text-left capitalize transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'Inter', sans-serif" }}>
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-5 uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Inter', sans-serif" }}>Contact</h4>
            <div className="flex flex-col gap-3">
              {[
                [Phone, "+91 9939503450"],
                [Mail, "divyanshrajbhagat@gmail.com"],
                [MapPin, "Brigade Road, Bangalore"],
              ].map(([Icon, text], i) => (
                <div key={i} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'Inter', sans-serif" }}>
                  {/* @ts-ignore */}
                  <Icon size={13} style={{ color: "#8F9D68" }} />
                  {text as string}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'Inter', sans-serif" }}>
            © 2026 Skyline Estate. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'Inter', sans-serif" }}>
            Designed & Developed by <a href="https://blackforgeco.in" target="_blank" rel="noopener noreferrer" className="hover:underline transition-all" style={{ color: "#8F9D68" }}>BlackForgeCo</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── WhatsApp Float ────────────────────────────────────────────────────────────
function WhatsAppButton() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href="https://wa.me/919939503450?text=Hi!%20I%20am%20interested%20in%20your%20real%20estate%20services%20at%20Skyline%20Estate.%20Could%20you%20please%20help%20me%3F"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-500 hover:scale-110"
      style={{
        backgroundColor: "#25D366",
        opacity: show ? 1 : 0,
        transform: show ? "scale(1)" : "scale(0.5)",
        boxShadow: "0 4px 24px rgba(37,211,102,0.4)"
      }}
      title="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="w-7 h-7 text-white" fill="currentColor">
        <path d="M12.004 2C6.48 2 2 6.48 2 12.004c0 1.83.496 3.614 1.437 5.184l-1.53 5.586 5.717-1.5c1.513.826 3.216 1.26 4.966 1.26 5.525 0 10.005-4.48 10.005-10.005C22.009 6.48 17.529 2 12.004 2zm0 18.009c-1.564 0-3.097-.42-4.437-1.217l-.318-.19-3.298.864.88-3.21-.208-.332c-.876-1.393-1.338-3.003-1.338-4.66 0-4.414 3.59-8.004 8.005-8.004 4.414 0 8.004 3.59 8.004 8.004 0 4.415-3.59 8.005-8.004 8.005zm4.39-6.002c-.24-.12-1.423-.703-1.644-.783-.22-.08-.382-.12-.543.12-.162.24-.623.784-.764.945-.14.161-.282.18-.522.06-.24-.12-1.015-.374-1.933-1.193-.715-.638-1.197-1.427-1.338-1.667-.14-.24-.015-.37.106-.49.11-.107.242-.28.363-.42.12-.14.162-.24.243-.4.08-.162.04-.303-.02-.423-.06-.12-.543-1.308-.744-1.792-.196-.473-.393-.41-.543-.418-.14-.007-.302-.007-.463-.007-.162 0-.423.06-.644.3-.22.24-.845.827-.845 2.016s.865 2.338.986 2.5c.12.16 1.7 2.595 4.12 3.64.575.248 1.025.396 1.375.508.577.184 1.102.158 1.517.096.463-.068 1.424-.582 1.625-1.144.2-.562.2-1.044.14-1.144-.06-.1-.22-.16-.46-.28z"/>
      </svg>
    </a>
  );
}

// ─── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [detailId, setDetailId] = useState(1);

  const navigate = useCallback((p: string) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setPage(p);
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFF8EB", fontFamily: "'Inter', sans-serif" }}>
      <Navbar page={page} setPage={navigate} />

      {page === "home" && <HomePage setPage={navigate} setDetailId={setDetailId} />}
      {page === "listings" && <ListingsPage setPage={navigate} setDetailId={setDetailId} />}
      {page === "detail" && <DetailPage id={detailId} setPage={navigate} />}
      {page === "about" && <AboutPage setPage={navigate} />}
      {page === "contact" && <ContactPage />}

      <Footer setPage={navigate} />
      <WhatsAppButton />
    </div>
  );
}

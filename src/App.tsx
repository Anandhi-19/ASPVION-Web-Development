import { motion, AnimatePresence } from "motion/react";
import { 
  Code2, Globe, Smartphone, Palette, BarChart3, MessageSquare, Cloud, 
  Building2, GraduationCap, ShoppingCart, HeartPulse, Wallet, Factory, 
  Truck, Store, Palmtree, CheckCircle2, ArrowRight, MapPin, Mail, Phone, 
  MessageCircle, Star, Quote, ChevronLeft, ChevronRight, Rocket, Zap, Shield, Layers, DollarSign, Github, Twitter, Linkedin, Instagram, Sun
} from "lucide-react";
import React, { useState, useEffect } from "react";

// --- Shared Components ---

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="section-label">
    <span className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-pulse" />
    {children}
  </div>
);

const Navbar = ({ isLight, toggleTheme }: { isLight: boolean, toggleTheme: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? "bg-brand-bg/90 backdrop-blur-xl border-b border-brand-border py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(var(--accent-rgb),0.1)] overflow-hidden border border-brand-border ${isLight ? "bg-brand-secondary" : "bg-black"}`}>
            <img 
              src="https://a19-chat-gpt-s6ta.vercel.app/assets/AS2-DRoAo1zP.png" 
              alt="Aspvion Logo" 
              className="w-full h-full object-contain p-1"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="text-xl font-display font-bold tracking-tight leading-none text-brand-text">Aspvion</div>
            <div className="text-[10px] text-brand-gray uppercase tracking-widest mt-1">Web Development</div>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-8">
          {["Home", "About", "Services", "Industries", "Portfolio", "Why Us", "Testimonials", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "")}`} className="nav-link">{item}</a>
          ))}
          <a href="#contact" className="gold-button !py-2.5 !px-6 !text-xs uppercase tracking-widest">Start Your Project</a>
        </div>
      </div>
    </nav>
  );
};

const TestimonialSlider = () => {
  const [index, setIndex] = useState(0);
  const testimonials = [
    {
      name: "Arjun Nair", role: "Founder & CEO", company: "ShopSphere Commerce",
      text: "Working with Aspvion was a game-changer for our e-commerce business. They built a mobile app that increased our conversion rate by 38% within the first quarter of launch.",
      avatar: "AN"
    },
    {
      name: "Sunita Krishnan", role: "Director of Operations", company: "LogiTrack Solutions",
      text: "Aspvion's cloud migration expertise saved us 40% in infrastructure costs while dramatically improving our system reliability. A truly world-class technology partner.",
      avatar: "SK"
    },
    {
      name: "Priya Sharma", role: "VP of Product", company: "HealthBridge India",
      text: "The team at Aspvion transformed our legacy healthcare system into a modern, scalable platform. Their attention to security and compliance was exceptional throughout the engagement.",
      avatar: "PS"
    },
    {
      name: "Rajesh Mehta", role: "CTO", company: "FinEdge Technologies",
      text: "Aspvion delivered our digital banking platform on time and beyond expectations. Their technical depth and enterprise-grade approach set them apart from every other vendor we evaluated.",
      avatar: "RM"
    }
  ];

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="relative max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="glass-card p-10 md:p-16 rounded-[2.5rem] relative overflow-hidden"
        >
          <Quote className="w-12 h-12 text-brand-gold/20 absolute top-10 left-10" />
          <div className="flex gap-1 mb-8">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-brand-gold fill-brand-gold" />)}
          </div>
          <p className="text-2xl md:text-3xl font-display font-medium leading-relaxed mb-12 italic text-brand-text/90">
            "{testimonials[index].text}"
          </p>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-brand-gold flex items-center justify-center text-brand-bg font-bold text-xl shadow-lg">
              {testimonials[index].avatar}
            </div>
            <div>
              <div className="text-xl font-bold text-brand-text">{testimonials[index].name}</div>
              <div className="text-sm text-brand-gold font-medium">{testimonials[index].role}</div>
              <div className="text-xs text-brand-gray uppercase tracking-widest mt-1">{testimonials[index].company}</div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="flex justify-center items-center gap-6 mt-12">
        <button onClick={prev} className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center hover:bg-brand-gold hover:text-brand-bg transition-all"><ChevronLeft /></button>
        <div className="flex gap-3">
          {testimonials.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${index === i ? "w-8 bg-brand-gold" : "w-2 bg-brand-border"}`} />
          ))}
        </div>
        <button onClick={next} className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center hover:bg-brand-gold hover:text-brand-bg transition-all"><ChevronRight /></button>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [filter, setFilter] = useState("All");
  const [showIntro, setShowIntro] = useState(true);
  const [isLight, setIsLight] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    details: ""
  });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setFormStatus("success");
        setFormData({ name: "", email: "", phone: "", details: "" });
        setTimeout(() => setFormStatus("idle"), 5000);
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setFormStatus("error");
    }
  };

  const toggleTheme = () => {
    setIsLight(!isLight);
  };

  const handleVideoEnd = () => {
    setShowIntro(false);
  };

  return (
    <div className={`min-h-screen selection:bg-brand-gold selection:text-brand-bg transition-colors duration-500 text-brand-text bg-brand-bg ${isLight ? "light-theme" : ""}`}>
      <AnimatePresence mode="wait">
        {showIntro ? (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
          >
            <video
              autoPlay
              muted
              playsInline
              onEnded={handleVideoEnd}
              className="w-full h-full object-cover"
            >
              <source src="https://a19-chat-gpt-s6ta.vercel.app/A3.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <button
              onClick={() => setShowIntro(false)}
              className="absolute bottom-10 right-10 glass-card px-8 py-3 rounded-full text-white/50 hover:text-white transition-all text-xs uppercase tracking-[0.3em] font-bold border border-white/10"
            >
              Skip Intro
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar isLight={isLight} toggleTheme={toggleTheme} />
            
            {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden pt-20">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-brand-border rounded-full pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-brand-border rounded-full pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-brand-border rounded-full pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <SectionLabel>Ready to Transform?</SectionLabel>
          <h1 className="text-6xl md:text-8xl font-display font-bold text-brand-text mb-8 leading-[1.1]">
            Ready to Build Something <br />
            <span className="gold-gradient-text">Extraordinary?</span>
          </h1>
          <p className="text-xl md:text-2xl text-brand-gray max-w-2xl mx-auto mb-12 leading-relaxed">
            Let's turn your vision into scalable digital reality.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#contact" className="gold-button flex items-center gap-3">
              <Rocket className="w-5 h-5" /> Start Your Project
            </a>
            <a href="#services" className="outline-button flex items-center gap-3">
              View Our Work <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce opacity-30">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll Down</span>
          <ArrowRight className="w-4 h-4 rotate-90" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 border-y border-brand-border bg-brand-secondary/50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { val: "50+", label: "Projects Delivered" },
            { val: "45+", label: "Happy Clients" },
            { val: "3+", label: "Years Experience" },
            { val: "99%", label: "Client Satisfaction" }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-5xl font-display font-bold gold-gradient-text mb-2">{stat.val}</div>
              <div className="text-xs uppercase tracking-widest text-brand-gray font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <SectionLabel>About Us</SectionLabel>
            <h2 className="text-5xl md:text-6xl font-display font-bold text-brand-text mb-10 leading-tight">
              Empowering Enterprises Through <span className="gold-gradient-text">Strategic Technology Innovation</span>
            </h2>
            <p className="text-brand-gray text-lg leading-relaxed mb-8">
              Aspvion Web Development is a Bangalore-based technology solutions company focused on building secure, scalable, and performance-driven digital platforms.
            </p>
            <p className="text-brand-gray text-lg leading-relaxed mb-12">
              With 3+ years of industry expertise and 50+ successful deployments, we partner with startups, SMEs, and enterprises to architect future-ready systems that drive measurable growth.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {["Innovation-First Approach", "Agile & Transparent Development", "Enterprise-Grade Security", "24/7 Support & Maintenance"].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold" />
                  <span className="font-medium text-brand-text/80">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="relative">
            <div className="glass-card p-4 rounded-[2.5rem] rotate-3 hover:rotate-0 transition-transform duration-700">
              <img src="https://picsum.photos/seed/office2/1000/1000" alt="Innovation" className="rounded-[2rem] shadow-2xl" referrerPolicy="no-referrer" />
              <div className="absolute top-10 right-10 glass-card px-6 py-4 rounded-2xl">
                <div className="text-3xl font-bold text-brand-gold">99%</div>
                <div className="text-[10px] uppercase tracking-widest text-brand-gray">Satisfaction</div>
              </div>
              <div className="absolute bottom-10 left-10 glass-card px-6 py-4 rounded-2xl">
                <div className="text-3xl font-bold text-brand-gold">50+</div>
                <div className="text-[10px] uppercase tracking-widest text-brand-gray">Projects Delivered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-brand-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <SectionLabel>Our Services</SectionLabel>
            <h2 className="text-5xl font-display font-bold text-brand-text mb-6">Enterprise-Grade <span className="gold-gradient-text">Technology Solutions</span></h2>
            <p className="text-brand-gray text-lg">From concept to deployment, we deliver end-to-end digital solutions that power business growth.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Code2, title: "Custom Software Development", desc: "Enterprise-grade solutions tailored to complex business workflows, built for scale and performance." },
              { icon: Globe, title: "Web Application Development", desc: "Modern, scalable web platforms using cutting-edge frameworks that deliver exceptional user experiences." },
              { icon: Smartphone, title: "Mobile App Development", desc: "High-performance iOS & Android applications crafted for seamless cross-platform experiences." },
              { icon: Palette, title: "UI/UX Engineering", desc: "User-focused design that maximizes engagement and conversion through intuitive, beautiful interfaces." },
              { icon: BarChart3, title: "Business Intelligence & Analytics", desc: "Transform raw data into actionable insights with powerful dashboards and reporting systems." },
              { icon: MessageSquare, title: "AI Chatbot & Automation", desc: "Smart conversational systems and intelligent automation for 24/7 customer engagement." }
            ].map((s, i) => (
              <motion.div key={i} whileHover={{ y: -10 }} className="glass-card p-10 rounded-3xl group">
                <div className="w-14 h-14 rounded-2xl bg-brand-gold/5 border border-brand-gold/10 flex items-center justify-center mb-8 group-hover:bg-brand-gold group-hover:text-brand-bg transition-all duration-500">
                  <s.icon className="w-7 h-7 text-brand-gold transition-colors duration-500" />
                </div>
                <h3 className="text-2xl font-display font-bold text-brand-text mb-4">{s.title}</h3>
                <p className="text-brand-gray leading-relaxed mb-6">{s.desc}</p>
                <div className="w-10 h-[1px] bg-brand-gold/30 group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <SectionLabel>Industries We Serve</SectionLabel>
            <h2 className="text-5xl font-display font-bold text-brand-text mb-6">Powering Growth Across <span className="gold-gradient-text">Every Sector</span></h2>
            <p className="text-brand-gray text-lg max-w-2xl mx-auto">Our expertise spans diverse industries, delivering tailored solutions that address unique sector challenges.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { icon: Building2, name: "Real Estate" }, { icon: GraduationCap, name: "Education" }, { icon: ShoppingCart, name: "E-Commerce" },
              { icon: HeartPulse, name: "Healthcare" }, { icon: Wallet, name: "FinTech" }, { icon: Factory, name: "Manufacturing" },
              { icon: Truck, name: "Logistics" }, { icon: Store, name: "Retail" }, { icon: Palmtree, name: "Travel & Hospitality" }
            ].map((ind, i) => (
              <motion.div key={i} whileHover={{ scale: 1.02 }} className="glass-card p-10 rounded-3xl flex flex-col items-center justify-center text-center group border-brand-border hover:border-brand-gold/30 transition-all">
                <div className="w-16 h-16 rounded-2xl bg-brand-secondary flex items-center justify-center mb-6 group-hover:glow-gold transition-all">
                  <ind.icon className="w-8 h-8 text-brand-gold" />
                </div>
                <span className="text-lg font-display font-bold text-brand-text group-hover:text-brand-gold transition-colors">{ind.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-32 bg-brand-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <SectionLabel>Our Portfolio</SectionLabel>
            <h2 className="text-5xl font-display font-bold text-brand-text mb-6">Transformative <span className="gold-gradient-text">Digital Solutions</span></h2>
            <p className="text-brand-gray text-lg max-w-2xl mx-auto">Explore our portfolio of enterprise-grade projects that have driven measurable business impact.</p>
          </div>
          <div className="flex justify-center gap-4 mb-16 overflow-x-auto pb-4 no-scrollbar">
            {["All", "Web", "Mobile", "Cloud", "AI", "BI"].map((t) => (
              <button key={t} onClick={() => setFilter(t)} className={`px-8 py-3 rounded-full text-sm font-bold transition-all whitespace-nowrap ${filter === t ? "bg-brand-gold text-brand-bg shadow-[0_0_20px_rgba(var(--accent-rgb),0.3)]" : "bg-brand-secondary border border-brand-border text-brand-gray hover:bg-brand-border"}`}>{t}</button>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "FinEdge — Digital Banking Platform", cat: "FinTech", img: "project-fintech", desc: "A comprehensive digital banking solution with real-time transaction processing, fraud detection, and multi-currency support." },
              { title: "ShopSphere — E-Commerce Mobile App", cat: "E-Commerce", img: "project-ecommerce", desc: "Feature-rich mobile commerce platform with AI-powered recommendations, seamless checkout, and inventory management." },
              { title: "MediConnect — Healthcare Portal", cat: "Healthcare", img: "project-healthcare", desc: "Integrated healthcare management system enabling telemedicine, patient records, and appointment scheduling." },
              { title: "CloudVault — Enterprise Infrastructure", cat: "Cloud", img: "project-cloud", desc: "Multi-cloud architecture migration for a Fortune 500 company, achieving 40% cost reduction and 99.99% uptime." },
              { title: "NexusBot — AI Customer Assistant", cat: "AI", img: "project-ai", desc: "Intelligent conversational AI platform handling 10,000+ daily interactions with 94% resolution rate." },
              { title: "DataPulse — BI Analytics Suite", cat: "BI", img: "project-bi", desc: "Real-time business intelligence dashboard transforming complex data into actionable executive insights." }
            ].filter(p => filter === "All" || p.cat.includes(filter) || (filter === "Web" && p.title.includes("Portal"))).map((p, i) => (
              <motion.div layout key={i} className="glass-card rounded-[2.5rem] overflow-hidden group">
                <div className="relative h-72 overflow-hidden">
                  <img src={`https://picsum.photos/seed/${p.img}/800/600`} alt={p.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute top-6 left-6 bg-brand-gold/90 backdrop-blur-md text-brand-bg px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest">{p.cat}</div>
                </div>
                <div className="p-10">
                  <h3 className="text-2xl font-display font-bold text-brand-text mb-4 leading-tight">{p.title}</h3>
                  <p className="text-brand-gray leading-relaxed mb-8 line-clamp-3">{p.desc}</p>
                  <button className="flex items-center gap-2 text-brand-gold font-bold text-sm group/btn">
                    View Case Study <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="whyus" className="py-32">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-brand-gold/10 blur-[120px] rounded-full" />
            <div className="relative glass-card p-12 rounded-[3rem] aspect-square flex flex-col items-center justify-center text-center border-brand-border">
              <div className="w-32 h-32 rounded-full bg-black border border-brand-border flex items-center justify-center mb-10 animate-pulse overflow-hidden p-4">
                <img 
                  src="https://a19-chat-gpt-s6ta.vercel.app/assets/AS2-DRoAo1zP.png" 
                  alt="Aspvion Logo Large" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="grid grid-cols-3 gap-12 w-full mt-auto">
                <div><div className="text-3xl font-bold text-brand-gold">50+</div><div className="text-[10px] text-brand-gray uppercase tracking-widest mt-1">Projects</div></div>
                <div><div className="text-3xl font-bold text-brand-gold">3+</div><div className="text-[10px] text-brand-gray uppercase tracking-widest mt-1">Years</div></div>
                <div><div className="text-3xl font-bold text-brand-gold">99%</div><div className="text-[10px] text-brand-gray uppercase tracking-widest mt-1">Satisfaction</div></div>
              </div>
            </div>
          </div>
          <div>
            <SectionLabel>Why Choose Us</SectionLabel>
            <h2 className="text-5xl md:text-6xl font-display font-bold text-brand-text mb-12">Your Strategic <br /><span className="gold-gradient-text">Technology Partner</span></h2>
            <div className="space-y-10">
              {[
                { icon: Layers, title: "End-to-End Execution", desc: "From strategy and design to development and deployment, we own the entire product lifecycle with zero handoff gaps." },
                { icon: Zap, title: "Scalable Architecture", desc: "Systems built to grow with your business — from 100 to 10 million users without architectural rewrites." },
                { icon: Rocket, title: "Future-Proof Technology Stack", desc: "We leverage cutting-edge, battle-tested technologies that ensure longevity and adaptability." },
                { icon: DollarSign, title: "Transparent Pricing", desc: "No hidden costs, no surprises. Clear milestones, fixed-scope contracts, and honest communication throughout." }
              ].map((item, i) => (
                <div key={i} className="flex gap-8 group">
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-brand-secondary border border-brand-border flex items-center justify-center group-hover:border-brand-gold/30 transition-all">
                    <item.icon className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-brand-text mb-2 group-hover:text-brand-gold transition-colors">{item.title}</h3>
                    <p className="text-brand-gray leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-32 bg-brand-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <SectionLabel>Testimonials</SectionLabel>
            <h2 className="text-5xl font-display font-bold text-brand-text mb-6">Trusted by <span className="gold-gradient-text">Industry Leaders</span></h2>
            <p className="text-brand-gray text-lg max-w-2xl mx-auto">Don't take our word for it — hear from the enterprises we've helped transform.</p>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <SectionLabel>Get In Touch</SectionLabel>
            <h2 className="text-5xl font-display font-bold text-brand-text mb-6">Let's Build Your <span className="gold-gradient-text">Next Big Thing</span></h2>
            <p className="text-brand-gray text-lg max-w-2xl mx-auto">Share your project vision and we'll get back to you within 24 hours with a tailored proposal.</p>
          </div>
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div className="glass-card p-10 rounded-3xl h-full flex flex-col justify-between">
                <div className="space-y-10">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-brand-secondary flex items-center justify-center shrink-0"><MapPin className="w-5 h-5 text-brand-gold" /></div>
                    <div><div className="text-xs text-brand-gray uppercase tracking-widest font-bold mb-1">Our Location</div><div className="text-lg font-bold text-brand-text">Bangalore, Karnataka, India</div></div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-brand-secondary flex items-center justify-center shrink-0"><Mail className="w-5 h-5 text-brand-gold" /></div>
                    <div><div className="text-xs text-brand-gray uppercase tracking-widest font-bold mb-1">Email Us</div><div className="text-lg font-bold text-brand-text">anandi.ramadas19@gmail.com</div></div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-brand-secondary flex items-center justify-center shrink-0"><Phone className="w-5 h-5 text-brand-gold" /></div>
                    <div><div className="text-xs text-brand-gray uppercase tracking-widest font-bold mb-1">Call Us</div><div className="text-lg font-bold text-brand-text">+91-9591457182</div></div>
                  </div>
                </div>
                <div className="mt-12 pt-10 border-t border-brand-border">
                  <div className="text-xl font-bold text-brand-text mb-4">Response Time</div>
                  <p className="text-brand-gray text-sm leading-relaxed">We typically respond within <span className="text-brand-gold font-bold">24 hours</span> on business days. For urgent inquiries, reach us directly via phone or WhatsApp.</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <form onSubmit={handleFormSubmit} className="glass-card p-12 rounded-[2.5rem] space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-gray">Full Name *</label>
                    <input 
                      type="text" 
                      className="w-full bg-brand-secondary border border-brand-border rounded-xl px-6 py-4 text-brand-text outline-none focus:border-brand-gold transition-all" 
                      placeholder="John Doe" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-gray">Email Address *</label>
                    <input 
                      type="email" 
                      className="w-full bg-brand-secondary border border-brand-border rounded-xl px-6 py-4 text-brand-text outline-none focus:border-brand-gold transition-all" 
                      placeholder="john@company.com" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-gray">Phone Number *</label>
                  <input 
                    type="tel" 
                    className="w-full bg-brand-secondary border border-brand-border rounded-xl px-6 py-4 text-brand-text outline-none focus:border-brand-gold transition-all" 
                    placeholder="+91 98765 43210" 
                    required 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-gray">Project Details *</label>
                  <textarea 
                    className="w-full bg-brand-secondary border border-brand-border rounded-xl px-6 py-4 text-brand-text outline-none focus:border-brand-gold transition-all h-40 resize-none" 
                    placeholder="Describe your project, goals, and any specific requirements..." 
                    required
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={formStatus === "submitting"}
                  className="gold-button w-full !py-5 !text-lg shadow-xl disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  {formStatus === "submitting" ? (
                    <>
                      <div className="w-5 h-5 border-2 border-brand-bg border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : formStatus === "success" ? (
                    <>
                      <CheckCircle2 className="w-6 h-6" /> Message Sent!
                    </>
                  ) : formStatus === "error" ? (
                    "Error Sending Message"
                  ) : (
                    "Send Message"
                  )}
                </button>
                {formStatus === "success" && (
                  <p className="text-center text-brand-gold font-medium animate-pulse">
                    Thank you! We'll get back to you within 24 hours.
                  </p>
                )}
                {formStatus === "error" && (
                  <p className="text-center text-red-500 font-medium">
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-secondary pt-32 pb-12 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-16 mb-24">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center overflow-hidden p-1 border border-brand-border">
                  <img 
                    src="https://a19-chat-gpt-s6ta.vercel.app/assets/AS2-DRoAo1zP.png" 
                    alt="Aspvion Logo Footer" 
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-xl font-display font-bold text-brand-text">Aspvion</div>
              </div>
              <p className="text-brand-gray leading-relaxed mb-10">Technology Innovation Partner delivering enterprise-grade digital transformation solutions from Bangalore, India.</p>
              <div className="flex gap-4">
                {[Linkedin, Twitter, Instagram, Github].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-lg bg-brand-secondary border border-brand-border flex items-center justify-center hover:bg-brand-gold hover:text-brand-bg transition-all"><Icon className="w-5 h-5" /></a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-brand-text mb-8">Quick Links</h4>
              <ul className="space-y-4 text-brand-gray text-sm">
                {["Home", "About", "Services", "Industries", "Portfolio", "Why Us", "Testimonials", "Contact"].map(l => <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-brand-gold transition-colors">{l}</a></li>)}
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-brand-text mb-8">Services</h4>
              <ul className="space-y-4 text-brand-gray text-sm">
                {["Custom Software Development", "Web Application Development", "Mobile App Development", "UI/UX Engineering", "Business Intelligence", "AI Chatbot & Automation"].map(s => <li key={s}><a href="#services" className="hover:text-brand-gold transition-colors">{s}</a></li>)}
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-brand-text mb-8">Contact</h4>
              <ul className="space-y-6">
                <li className="flex gap-4 text-brand-gray text-sm"><MapPin className="w-5 h-5 text-brand-gold shrink-0" /> Bangalore, Karnataka, India</li>
                <li className="flex gap-4 text-brand-gray text-sm"><Mail className="w-5 h-5 text-brand-gold shrink-0" /> anandi.ramadas19@gmail.com</li>
                <li className="flex gap-4 text-brand-gray text-sm"><Phone className="w-5 h-5 text-brand-gold shrink-0" /> +91-9591457182</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-brand-border flex flex-col md:row justify-between items-center gap-6">
            <div className="text-brand-gray text-xs uppercase tracking-widest">© 2026 Aspvion Web Development. All rights reserved.</div>
            <div className="text-brand-gray text-[10px] uppercase tracking-widest flex items-center gap-2">Built with <Star className="w-3 h-3 text-brand-gold fill-brand-gold" /> using <span className="text-brand-text font-bold">caffeine.ai</span></div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <a href="https://wa.me/919591457182" target="_blank" rel="noreferrer" className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50">
        <MessageCircle className="w-8 h-8 text-white" />
      </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

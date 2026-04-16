'use client';

// DESIGN DECISIONS:
// Layout Energy: editorial
// Depth Treatment: glassmorphic
// Divider Style: D-QUOTE
// Typography Personality: editorial

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Heart, 
  Timer, 
  Layers, 
  Palette, 
  CheckCheck, 
  ArrowRight, 
  Loader2, 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Cake, 
  Menu, 
  X,
  ImageOff
} from 'lucide-react';

// --- Types ---
interface SectionProps {
  isVisible: boolean;
}

// --- Components ---

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean; fallbackClassName?: string;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--accent)]/20 ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={28} className="text-secondary/20" />
      </div>
    );
  }
  return (
    <Image src={src} alt={alt} fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} priority={priority}
      onError={() => setError(true)} />
  );
}

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, isVisible };
};

const brand = {
  name: "Lauras Cakes Foodies",
  tagline: "Celebrating Life's Sweetest Moments",
  description: "Warri's premier luxury bakery specializing in bespoke wedding cakes and gourmet treats designed to turn every milestone into a masterpiece of flavor and art.",
  industry: "food",
  region: "nigeria",
  currency: "₦",
  vibe: "funky-premium"
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1560274981-e65fd71bcd24?q=80&w=1080",
  products: [
    "https://images.unsplash.com/photo-1576739658997-4a53d5b49906?q=80&w=1080",
    "https://images.unsplash.com/photo-1649773288716-4640be330759?q=80&w=1080",
    "https://images.unsplash.com/photo-1585197777265-55e8aa597603?q=80&w=1080"
  ],
  gallery: [
    "https://images.unsplash.com/photo-1568827999250-3f6afff96e66?q=80&w=1080",
    "https://images.unsplash.com/photo-1584982890941-b788ae5a54df?q=80&w=1080",
    "https://images.unsplash.com/photo-1609737930633-73ce90feff1a?q=80&w=1080",
    "https://images.unsplash.com/photo-1648018620144-f01408d6691f?q=80&w=1080",
    "https://images.unsplash.com/photo-1574340530086-022a54b37aa9?q=80&w=1080",
    "https://images.unsplash.com/photo-1603953267108-648d2275e7e6?q=80&w=1080"
  ]
};

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <main className="min-h-screen">
      {/* --- Navigation --- */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-4 bg-primary/90 backdrop-blur-xl shadow-lg' : 'py-8 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#hero" className="flex flex-col">
            <span className="text-secondary font-heading text-2xl font-black tracking-tighter leading-none">LAURA'S.</span>
            <span className="text-accent text-[10px] uppercase font-bold tracking-[0.3em] leading-none">Foodies</span>
          </a>
          
          <div className="hidden md:flex items-center gap-10">
            {['Home', 'Gallery', 'Products', 'About', 'FAQ'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-secondary/70 hover:text-accent font-medium text-sm transition-colors uppercase tracking-widest">
                {link}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href="#contact" className="hidden sm:block bg-secondary text-primary px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-accent hover:text-secondary transition-all">
              Book a Cake
            </a>
            <button onClick={() => setMobileMenu(true)} className="md:hidden text-secondary p-2">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* --- Mobile Sidebar --- */}
      <div className={`fixed inset-0 z-[100] transition-transform duration-500 ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 bg-secondary/40 backdrop-blur-sm" onClick={() => setMobileMenu(false)} />
        <div className="absolute right-0 top-0 h-full w-[80%] max-w-sm bg-primary p-10 flex flex-col">
          <button onClick={() => setMobileMenu(false)} className="self-end text-secondary mb-12">
            <X size={32} />
          </button>
          <div className="flex flex-col gap-8">
            {['Home', 'Gallery', 'Products', 'About', 'FAQ', 'Contact'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileMenu(false)} className="text-secondary text-4xl font-heading font-black lowercase hover:text-accent transition-colors">
                {link}
              </a>
            ))}
          </div>
          <div className="mt-auto">
            <p className="text-secondary/40 text-sm font-medium uppercase tracking-widest">Warri, Delta State</p>
          </div>
        </div>
      </div>

      {/* --- Sections --- */}
      <Hero />
      <Features />
      <Gallery />
      <Divider />
      <Products />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}

function Hero() {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="hero" ref={ref} className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-primary via-primary to-accent/20 px-6 overflow-hidden pt-20">
      <div className="absolute top-1/4 left-1/4 w-[32rem] h-[32rem] bg-accent/10 rounded-full blur-[120px] pointer-events-none animate-float" />
      <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-accent/5 rounded-full blur-[80px] pointer-events-none" />
      
      <div className={`relative z-10 text-center max-w-6xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <h1 className="font-heading text-6xl md:text-[10vw] font-black text-secondary leading-[0.85] tracking-tighter lowercase">
          life is short,<br />
          <span className="text-accent italic">make it sweet.</span>
        </h1>
        <p className="text-secondary/60 mt-10 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Luxury wedding cakes and gourmet treats in the heart of Warri. Experience the glassmorphic touch of Laura's artistry.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center mt-12">
          <a href="#products" className="bg-secondary text-primary px-12 py-5 font-black text-sm uppercase tracking-[0.2em] hover:bg-accent hover:text-secondary hover:scale-105 transition-all duration-300 rounded-full shadow-xl">
            Order Your Moment
          </a>
          <a href="#gallery" className="border border-secondary/20 text-secondary px-12 py-5 font-bold text-sm uppercase tracking-[0.2em] hover:bg-secondary hover:text-primary transition-all duration-300 rounded-full">
            The Sweet Portfolio
          </a>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const { ref, isVisible } = useScrollReveal();
  const features = [
    { title: "Wedding Specialist", desc: "Expertly crafted wedding cakes that serve as the centerpiece of your celebration.", icon: <Heart size={24} /> },
    { title: "Express Delivery", desc: "From our ovens to your doorstep in record time. Freshness guaranteed across Warri.", icon: <Timer size={24} /> },
    { title: "Glassmorphic Finishes", desc: "A unique depth-driven aesthetic in our designs that mirrors the texture of premium frosting.", icon: <Layers size={24} /> },
    { title: "Bespoke Artistry", desc: "No two cakes are the same. We bake your personality into every sweet project.", icon: <Palette size={24} /> }
  ];

  return (
    <section id="features" ref={ref} className="py-28 px-6 bg-accent/5">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <p className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4">The sweet standards</p>
          <h2 className="font-heading text-5xl md:text-7xl font-black text-secondary lowercase">Why Laura’s?</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={i} 
              style={{ transitionDelay: `${i * 120}ms` }}
              className={`glass-layer p-10 rounded-3xl transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-primary mb-8">
                {f.icon}
              </div>
              <h3 className="font-heading text-2xl font-bold text-secondary mb-4">{f.title}</h3>
              <p className="text-secondary/60 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="gallery" ref={ref} className="py-28 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <h2 className="font-heading text-5xl md:text-7xl font-black text-primary lowercase">the sweet portfolio</h2>
            <p className="text-primary/40 mt-4 text-lg">A visual feast of 900+ sweet projects completed with love.</p>
          </div>
          <div className="text-accent font-mono text-sm tracking-widest transition-all duration-1000 delay-300">
            WARRI / DELTA / NIGERIA
          </div>
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {IMAGES.gallery.map((src, i) => (
            <div key={i} 
              style={{ transitionDelay: `${i * 80}ms` }}
              className={`break-inside-avoid relative rounded-[2rem] overflow-hidden group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'}`}>
              <SafeImage src={src} alt={`Cake design ${i + 1}`} width={600} height={800} className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Divider() {
  return (
    <div className="py-24 px-8 text-center bg-accent/10 border-y border-accent/15 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--accent)/5,transparent_70%)]" />
      <p className="relative font-heading text-3xl md:text-6xl font-black text-secondary max-w-4xl mx-auto leading-[0.9] lowercase">
        &ldquo;Celebrating Life's Sweetest Moments&rdquo;
      </p>
      <p className="relative text-secondary/30 mt-8 text-xs tracking-[0.5em] uppercase font-bold">{brand.name}</p>
    </div>
  );
}

function Products() {
  const { ref, isVisible } = useScrollReveal();
  const products = [
    { name: "The Signature Wedding Tier", desc: "An architectural masterpiece of sponge and cream, custom-designed for your big day.", price: "₦250,000", img: IMAGES.products[0] },
    { name: "Strawberry Honey Luxury Box", desc: "A curated collection of our finest pastries infused with pure honey and fresh strawberries.", price: "₦18,500", img: IMAGES.products[1] },
    { name: "Celebration Drip Cake", desc: "Our iconic funky-premium drip cake. Perfect for birthdays and spontaneous moments.", price: "₦35,000", img: IMAGES.products[2] }
  ];

  return (
    <section id="products" ref={ref} className="py-28 bg-primary">
      <div className="px-6 max-w-7xl mx-auto mb-16">
        <p className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4">Handcrafted delights</p>
        <h2 className="font-heading text-5xl md:text-7xl font-black text-secondary lowercase">current obsessions</h2>
      </div>
      <div className="flex gap-8 overflow-x-auto pb-12 px-6 snap-x snap-mandatory scrollbar-hide">
        {products.map((p, i) => (
          <div key={i} 
            className={`snap-start shrink-0 w-[320px] md:w-[450px] group transition-all duration-1000 ease-out ${isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
            <div className="relative h-[450px] rounded-[3rem] overflow-hidden mb-8 shadow-2xl">
              <SafeImage src={p.img} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="glass-layer-dark p-6 rounded-3xl">
                  <span className="text-accent font-black text-2xl">{p.price}</span>
                  <h3 className="font-heading text-2xl font-bold text-primary mt-1">{p.name}</h3>
                </div>
              </div>
            </div>
            <p className="text-secondary/50 text-base px-4 leading-relaxed line-clamp-2 mb-6">{p.desc}</p>
            <a href="#contact" className="ml-4 inline-flex items-center gap-3 text-secondary font-black text-sm uppercase tracking-widest border-b-2 border-accent pb-1 hover:text-accent transition-colors">
              Order Now <ArrowRight size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  const { ref, isVisible } = useScrollReveal();
  const stats = [
    { number: '5k+', label: 'Sweet Followers' },
    { number: '900+', label: 'Sweet Projects' },
    { number: '100%', label: 'Handcrafted' }
  ];

  return (
    <section id="about" ref={ref} className="py-28 bg-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
          <h2 className="font-heading text-5xl md:text-7xl font-black text-primary lowercase leading-none mb-10">the bakery behind<br /><span className="text-accent">the magic.</span></h2>
          <p className="text-primary/60 text-xl leading-relaxed mb-12">
            Founded on the belief that every celebration deserves a centerpiece, Laura's Cakes Foodies blends traditional baking with modern, funky-premium aesthetics. We don't just bake; we celebrate life with you.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {stats.map((s, i) => (
              <div key={i} 
                style={{ transitionDelay: `${i * 150}ms` }}
                className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <p className="font-heading text-4xl font-black text-accent">{s.number}</p>
                <p className="text-primary/40 text-xs uppercase tracking-widest mt-2 font-bold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={`relative aspect-square transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
          <div className="absolute inset-0 bg-accent rounded-[4rem] rotate-3 scale-95 opacity-20" />
          <div className="relative h-full w-full rounded-[4rem] overflow-hidden shadow-2xl border-8 border-primary/5">
            <SafeImage src={IMAGES.gallery[2]} alt="Laura's bakery" fill className="object-cover" />
          </div>
          <div className="absolute -bottom-8 -left-8 glass-layer-dark p-8 rounded-3xl shadow-2xl">
            <p className="text-primary font-heading text-xl italic">"Sweet treats, sharp delivery across Delta State"</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { ref, isVisible } = useScrollReveal();
  const items = [
    { name: "Efe Okoro", text: "The wedding cake was more than we dreamed of. That strawberry cream flavor is legendary in Warri!", role: "Happy Bride" },
    { name: "Nneka Adeyemi", text: "Fastest delivery I've experienced. The glassmorphic packaging is so premium, I didn't want to open it!", role: "Corporate Client" }
  ];

  return (
    <section id="testimonials" ref={ref} className="py-28 px-6 bg-accent/10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-heading text-5xl md:text-7xl font-black text-secondary mb-16 lowercase">love notes</h2>
        <div className="space-y-12">
          {items.map((t, i) => (
            <div key={i} 
              className={`relative py-14 px-10 rounded-[3rem] glass-layer transition-all duration-700 ${isVisible ? 'opacity-100 skew-y-0 translate-y-0' : 'opacity-0 skew-y-2 translate-y-8'}`}>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-secondary text-accent flex items-center justify-center text-3xl font-black leading-none">
                &ldquo;
              </div>
              <p className="text-secondary/80 text-2xl md:text-3xl font-medium leading-relaxed italic">{t.text}</p>
              <div className="mt-10 flex items-center justify-center gap-5">
                <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center text-secondary font-black text-xl border-2 border-accent">
                  {t.name.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="font-heading font-bold text-secondary text-xl">{t.name}</p>
                  <p className="text-secondary/40 text-sm font-bold uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const { ref, isVisible } = useScrollReveal();
  const items = [
    { q: "How far in advance should I book a wedding cake?", a: "We recommend at least 4-6 weeks for wedding cakes to ensure we can perfect your bespoke design." },
    { q: "Do you offer express delivery for all items?", a: "Yes! Our standard treats are eligible for express delivery within Warri and surrounding areas." }
  ];

  return (
    <section id="faq" ref={ref} className="py-28 px-6 bg-primary">
      <div className="max-w-3xl mx-auto">
        <h2 className={`font-heading text-5xl md:text-7xl font-black text-secondary mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-6 scale-75'} lowercase`}>
          sweet inquiries
        </h2>
        <div className="space-y-4">
          {items.map((item, i) => (
            <details key={i} className="group glass-layer rounded-[2rem] overflow-hidden hover:border-accent transition-colors">
              <summary className="flex items-center justify-between p-8 cursor-pointer text-secondary font-bold text-xl list-none">
                {item.q}
                <span className="text-accent text-2xl group-open:rotate-45 transition-transform duration-300">+</span>
              </summary>
              <div className="px-8 pb-8 text-secondary/60 text-lg leading-relaxed">{item.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { ref, isVisible } = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <section id="contact" ref={ref} className="py-32 px-6 bg-accent">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <h2 className="font-heading text-[12vw] md:text-[8vw] font-black text-secondary leading-none mb-12 lowercase">
            let's start<br />celebrating
          </h2>
          <div className="space-y-8 border-l-4 border-secondary/20 pl-8">
            <div className="flex items-center gap-4 text-secondary/80 hover:text-secondary transition-colors group">
              <Instagram size={24} className="group-hover:scale-110 transition-transform" />
              <p className="text-xl font-bold">@laurascakesfoodies</p>
            </div>
            <div className="flex items-center gap-4 text-secondary/80">
              <MapPin size={24} />
              <p className="text-xl font-bold">Warri, Delta State</p>
            </div>
          </div>
        </div>

        <div className="w-full relative z-10">
          {sent ? (
            <div className="flex flex-col items-center justify-center p-16 text-center animate-scaleIn glass-layer-dark rounded-[3rem] shadow-2xl">
              <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mb-8 border border-accent/40 relative z-10">
                <CheckCheck size={40} className="text-accent" />
              </div>
              <h3 className="font-heading text-4xl font-black text-primary mb-4">Inquiry Sent</h3>
              <p className="text-primary/60 max-w-sm text-lg leading-relaxed">Thank you. Our kitchen team will review your sweet request and respond shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 glass-layer-dark p-10 md:p-14 rounded-[3rem] shadow-2xl">
              <h3 className="font-heading text-3xl font-bold text-primary mb-8 lowercase">send a message</h3>
              <div className="space-y-4">
                {(['name', 'email', 'phone'] as const).map(field => (
                  <input
                    key={field}
                    type={field === 'email' ? 'email' : 'text'}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    value={form[field]}
                    onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                    required={field !== 'phone'}
                    className="w-full bg-primary/5 border border-primary/10 rounded-2xl px-6 py-5 text-primary placeholder-primary/30 text-base outline-none transition-all duration-300 focus:bg-primary/10 focus:border-accent focus:ring-1 focus:ring-accent"
                  />
                ))}
                <textarea 
                  rows={4} 
                  placeholder="Tell us about your event..."
                  value={form.message}
                  onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                  required
                  className="w-full bg-primary/5 border border-primary/10 rounded-2xl px-6 py-5 text-primary placeholder-primary/30 text-base outline-none resize-none transition-all duration-300 focus:bg-primary/10 focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>
              <button type="submit" disabled={loading}
                className="w-full mt-10 bg-accent text-secondary py-5 rounded-2xl font-black text-sm uppercase tracking-[0.3em] hover:brightness-110 hover:shadow-xl transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center gap-3">
                {loading ? <Loader2 className="animate-spin" size={20} /> : "Send Inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-secondary pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
        <div className="md:col-span-2">
          <a href="#hero" className="flex flex-col mb-8">
            <span className="text-primary font-heading text-4xl font-black tracking-tighter leading-none">LAURA'S.</span>
            <span className="text-accent text-xs uppercase font-bold tracking-[0.4em]">Foodies</span>
          </a>
          <p className="text-primary/40 text-lg max-w-sm leading-relaxed mb-8">
            Specializing in bespoke wedding cakes and luxury gourmet treats in the heart of Warri, Delta State.
          </p>
          <div className="flex gap-4">
            <a href="https://instagram.com/laurascakesfoodies" className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center text-primary/60 hover:text-accent hover:border-accent transition-all">
              <Instagram size={20} />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="text-primary font-bold uppercase tracking-widest text-xs mb-8">Navigation</h4>
          <div className="flex flex-col gap-4">
            {['Home', 'Gallery', 'Products', 'About', 'FAQ', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-primary/40 hover:text-accent transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-primary font-bold uppercase tracking-widest text-xs mb-8">Contact</h4>
          <div className="space-y-4">
            <p className="text-primary/40 leading-relaxed">Warri, Delta State,<br />Nigeria</p>
            <p className="text-primary/40">laurascakesfoodies@gmail.com</p>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-12 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-primary/20 text-sm font-medium tracking-widest">
          © {new Date().getFullYear()} LAURA'S CAKES FOODIES. ALL RIGHTS RESERVED.
        </p>
        <p className="text-primary/10 text-[10px] tracking-[0.5em] uppercase font-bold">
          Bespoke Artistry in every bite
        </p>
      </div>
    </footer>
  );
}
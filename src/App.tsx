import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BestSellers } from './components/BestSellers';
import { StrategyAudit } from './components/StrategyAudit';
import { ShieldCheck, Truck, Sparkles, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const Features = () => (
  <section className="py-20 bg-natural border-y border-primary/10 relative">
    <div className="grain-overlay" />
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
      {[
        { icon: ShieldCheck, title: "Lab Certified", desc: "100% Purity" },
        { icon: Truck, title: "Global Shipping", desc: "Farm to Fork" },
        { icon: Sparkles, title: "Aroma Lock", desc: "Triple Layered" },
        { icon: MapPin, title: "Traceable", desc: "Direct Origin" }
      ].map((feat, i) => (
        <div key={i} className="flex flex-col items-center text-center gap-4 group">
          <div className="w-10 h-10 border border-primary/20 flex items-center justify-center group-hover:border-primary transition-all">
            <feat.icon className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h5 className="font-serif text-primary text-sm uppercase tracking-widest">{feat.title}</h5>
            <p className="text-[9px] text-text-main/40 uppercase tracking-[0.25em] mt-1">{feat.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const StorySection = () => (
  <section className="py-24 bg-bg-dark overflow-hidden relative">
    <div className="grain-overlay" />
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
      <div className="relative order-2 lg:order-1">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
        <div className="p-4 bg-natural gold-border">
          <img 
            src="https://images.unsplash.com/photo-1532139130419-260127214406?auto=format&fit=crop&q=80&w=1000" 
            alt="Traditional Sourcing"
            className="w-full aspect-[4/5] object-cover grayscale opacity-60 hover:opacity-100 transition-opacity duration-1000"
          />
        </div>
        <div className="absolute -bottom-8 -right-8 bg-bg-dark p-10 text-text-main z-20 hidden md:block max-w-xs border border-primary/20 shadow-[-20px_20px_60px_rgba(0,0,0,0.8)]">
          <p className="text-xl font-serif italic mb-4 leading-relaxed tracking-tight text-primary">"Freshness is not a goal, it's our generational oath."</p>
          <div className="h-[1px] w-8 bg-accent mb-2"></div>
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-text-main/40">- Rani, Hereditary Founder</span>
        </div>
      </div>
      <div className="order-1 lg:order-2">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-[1px] w-8 bg-primary"></div>
          <span className="text-primary font-bold tracking-[0.4em] text-[10px] uppercase">Her Vision, Your Taste</span>
        </div>
        <h3 className="text-6xl font-serif mb-10 leading-[1.1]">The Artisanal <br /><span className="text-text-main italic">Process.</span></h3>
        <p className="text-text-main/60 font-light text-lg leading-relaxed mb-10">
          Born from a small kitchen in Rajasthan, we carry the legacy of spice-masters. We don't just sell powders; we sell the soul of Indian cuisine preserved through stone-grinding.
        </p>
        <div className="grid gap-8 mb-12">
          <div className="flex gap-6 items-start">
            <span className="text-primary text-sm font-bold tracking-widest font-display pt-1">01/</span>
            <div>
              <h6 className="font-bold uppercase text-[11px] tracking-[0.2em] text-primary mb-2">Ethical Sourcing</h6>
              <p className="text-text-main/40 text-xs uppercase tracking-widest leading-loose">Directly from rain-fed farms in Kerala and dry hills of Rajasthan.</p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <span className="text-primary text-sm font-bold tracking-widest font-display pt-1">02/</span>
            <div>
              <h6 className="font-bold uppercase text-[11px] tracking-[0.2em] text-primary mb-2">Cold Grinding</h6>
              <p className="text-text-main/40 text-xs uppercase tracking-widest leading-loose">Preserving essential oils that define the true sensory experience.</p>
            </div>
          </div>
        </div>
        <button className="group flex items-center gap-4 text-primary font-bold uppercase text-[10px] tracking-[0.4em] pt-4 border-b border-primary/20 pb-2 hover:border-primary transition-all">
          Explore Our Heritage <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
        </button>
      </div>
    </div>
  </section>
);

const DistributionSection = () => (
  <section className="py-24 bg-natural border-y border-primary/10 relative overflow-hidden text-text-main">
    <div className="grain-overlay" />
    <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <div className="space-y-8">
        <div className="space-y-4">
          <h3 className="text-5xl font-serif leading-tight">Partner with <br /> <span className="text-primary italic">Rani Masala</span></h3>
          <p className="text-text-main/50 text-lg font-light leading-relaxed max-w-md">
            Join a global network of premium distributors. We provide marketing support, white-labeled collections, and priority shipping for our B2B partners.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8">
          {[
            { t: "Global Compliance", d: "Export-ready docs" },
            { t: "Tiered Pricing", d: "High margin ROI" },
            { t: "Asset Portal", d: "Commercial imagery" },
            { t: "Region Rights", d: "Exclusive zones" }
          ].map((item, i) => (
            <div key={i} className="space-y-1">
              <h6 className="text-[10px] font-bold uppercase tracking-widest text-primary">{item.t}</h6>
              <p className="text-[9px] uppercase tracking-widest text-text-main/30">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[#0D0D0D] p-12 border border-primary/20 shadow-2xl relative group">
        <div className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-50 group-hover:scale-x-100 transition-transform duration-700" />
        <h4 className="text-2xl font-serif text-primary mb-8">Wholesale Inquiry <span className="text-xs font-sans italic opacity-40 ml-2 tracking-normal">(Tier 1 Only)</span></h4>
        <form className="space-y-6">
          <input 
            type="text" 
            placeholder="Enterprise Entity" 
            className="w-full bg-transparent border-b border-white/10 py-4 text-text-main focus:border-primary outline-none text-xs uppercase tracking-widest"
          />
          <div className="grid grid-cols-2 gap-6">
            <input 
              type="email" 
              placeholder="Official Email" 
              className="w-full bg-transparent border-b border-white/10 py-4 text-text-main focus:border-primary outline-none text-xs uppercase tracking-widest"
            />
            <input 
              type="text" 
              placeholder="Target Region" 
              className="w-full bg-transparent border-b border-white/10 py-4 text-text-main focus:border-primary outline-none text-xs uppercase tracking-widest"
            />
          </div>
          <textarea 
            placeholder="Expansion Strategy Details" 
            rows={2}
            className="w-full bg-transparent border-b border-white/10 py-4 text-text-main focus:border-primary outline-none text-xs uppercase tracking-widest resize-none"
          />
          <button className="w-full bg-primary text-bg-dark py-6 font-bold uppercase text-[10px] tracking-[0.4em] hover:brightness-110 transition-all shadow-xl">
            Initial Submission
          </button>
        </form>
      </div>
    </div>
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <StorySection />
      <BestSellers />
      <DistributionSection />
      
      {/* Footer */}
      <footer className="bg-[#0A0A0A] py-20 border-t border-primary/10 relative">
        <div className="grain-overlay" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-bg-dark font-serif text-2xl font-bold italic">R</span>
              </div>
              <div className="leading-none text-left">
                <h2 className="text-xl font-serif font-bold text-primary tracking-widest uppercase">
                  Rani Masala
                </h2>
                <p className="text-[9px] uppercase tracking-[0.3em] opacity-40 text-text-main mt-1 italic">The Queen of Spices</p>
              </div>
            </div>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-10 text-[10px] font-bold uppercase tracking-[0.3em] text-text-main/40">
            <a href="#" className="hover:text-primary transition-colors text-primary border-b border-primary/20">Our Heritage</a>
            <a href="#" className="hover:text-primary transition-colors">Collections</a>
            <a href="#" className="hover:text-primary transition-colors">Recipes</a>
            <a href="#" className="hover:text-primary transition-colors">Wholesale</a>
          </nav>

          <div className="flex items-center gap-8">
            <span className="text-[10px] uppercase tracking-widest opacity-20 hidden lg:block">Follow the aroma</span>
            <div className="flex gap-6 text-primary">
              {['Instagram', 'Facebook', 'LinkedIn'].map(social => (
                <a key={social} href="#" className="text-[10px] uppercase tracking-widest font-bold hover:text-text-main transition-colors">{social}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center">
           <p className="text-[9px] text-text-main/20 uppercase tracking-[0.5em]">
             &copy; 1954 - 2026 Rani Masala Exports. Artisanal Mastery Guaranteed.
           </p>
        </div>
      </footer>

      {/* Floating Audit Tool */}
      <StrategyAudit />
    </div>
  );
}


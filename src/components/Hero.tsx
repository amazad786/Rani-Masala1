import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-bg-dark flex items-center">
      {/* Decorative Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Cinematic Background Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/40 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=2000" 
          alt="Premium Indian Spices"
          className="w-full h-full object-cover scale-110 grayscale opacity-40"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full flex">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl text-text-main"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="text-primary uppercase tracking-[0.4em] text-[11px] font-bold">
              Export Quality Spices
            </span>
          </div>
          
          <h2 className="text-7xl md:text-8xl font-serif italic leading-[1.1] mb-8">
            A Royal Symphony <br />
            of <span className="text-primary">Authenticity.</span>
          </h2>
          
          <p className="text-lg text-text-main/70 font-light max-w-md mb-12 leading-relaxed">
            Sourced from the fertile heartlands of India. Stone-ground by artisans to preserve essential oils and the soul of traditional kitchens.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <button className="bg-primary text-bg-dark px-10 py-5 rounded-sm font-bold uppercase tracking-[0.2em] text-xs hover:brightness-110 shadow-2xl transition-all">
              Shop the Blends
            </button>
            <button className="border border-text-main/20 px-10 py-5 rounded-sm font-bold uppercase tracking-[0.2em] text-xs hover:bg-white/5 transition-all">
              The Secret Process
            </button>
          </div>

          <div className="grid grid-cols-3 gap-12 mt-20 pt-12 border-t border-primary/10">
            {[
              { val: "100%", label: "Pure & Natural" },
              { val: "Stone", label: "Ground Texture" },
              { val: "Family", label: "Owned Heritage" }
            ].map((stat, i) => (
              <div key={i}>
                <h4 className="text-primary font-bold text-2xl font-serif mb-1">{stat.val}</h4>
                <p className="text-[10px] uppercase tracking-widest opacity-40">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Floating Artisan Badge */}
      <div className="absolute bottom-10 right-10 z-20 hidden lg:block">
        <div className="flex items-center gap-6 text-primary/30">
          <span className="[writing-mode:vertical-lr] rotate-180 uppercase tracking-[0.8em] text-[10px] font-bold">
            Established 1954 • Artisanal Mastery
          </span>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 rounded-full border border-primary/20 flex items-center justify-center p-2"
          >
             <div className="w-full h-full rounded-full border border-primary/40" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

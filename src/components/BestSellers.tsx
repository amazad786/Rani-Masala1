import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, ShoppingBag } from 'lucide-react';

const PRODUCTS = [
  {
    id: 1,
    name: "Royal Kashmiri Mirch",
    price: "₹450",
    image: "https://images.unsplash.com/photo-1596797038530-2c39efb07b39?auto=format&fit=crop&q=80&w=600",
    type: "Powdered"
  },
  {
    id: 2,
    name: "Golden Turmeric",
    price: "₹280",
    image: "https://images.unsplash.com/photo-1615485244952-9784dd581202?auto=format&fit=crop&q=80&w=600",
    type: "Ancient Root"
  },
  {
    id: 3,
    name: "Green Cardamom pods",
    price: "₹890",
    image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=600",
    type: "Whole Spice"
  },
  {
    id: 4,
    name: "Garam Masala Blend",
    price: "₹350",
    image: "https://images.unsplash.com/photo-1532139130419-260127214406?auto=format&fit=crop&q=80&w=600",
    type: "Secret Recipe"
  }
];

export const BestSellers = () => {
  return (
    <section className="py-24 bg-[#0A0A0A] relative">
      <div className="grain-overlay" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-[1px] w-8 bg-primary"></div>
              <span className="text-primary font-bold tracking-[0.3em] text-[10px] uppercase">The Gold Standard</span>
            </div>
            <h3 className="text-6xl font-serif">Curated <br /><span className="italic text-primary">Collections.</span></h3>
          </div>
          <p className="max-w-md text-text-main/50 font-light leading-relaxed text-sm">
            Our most sought-after spices, trusted by Michelin-starred chefs and generations of artisanal kitchens.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {PRODUCTS.map((pkg, idx) => (
            <motion.div 
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden mb-6 relative bg-natural gold-border">
                <img 
                  src={pkg.image} 
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100"
                />
                <div className="absolute top-4 left-4 bg-bg-dark/80 backdrop-blur-sm px-3 py-1 text-[9px] font-bold tracking-widest uppercase border border-primary/30 text-primary">
                  {pkg.type}
                </div>
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                   <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-full scale-50 group-hover:scale-100 transition-transform">
                      <ShoppingBag className="w-5 h-5 text-bg-dark" />
                   </div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <h4 className="text-lg font-serif text-text-main group-hover:text-primary transition-colors">{pkg.name}</h4>
                  <span className="text-primary font-bold text-sm tracking-tight">{pkg.price}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-text-main/30 text-[10px] uppercase tracking-widest">500g Artisanal Pack</p>
                  <div className="flex items-center text-primary/40">
                    <Star className="w-2.5 h-2.5 fill-primary/40 mr-1" />
                    <span className="text-[9px] font-bold">4.9 Rare</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <button className="px-12 py-5 border border-primary/30 text-primary font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-primary hover:text-bg-dark transition-all duration-500 rounded-sm">
            Explore All Master-Blends
          </button>
        </div>
      </div>
    </section>
  );
};

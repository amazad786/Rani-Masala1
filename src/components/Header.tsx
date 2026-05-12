import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Menu, Phone, User, Search } from 'lucide-react';

export const Header = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-bg-dark/80 backdrop-blur-md border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Menu className="w-6 h-6 text-primary cursor-pointer hover:scale-110 transition-transform" />
          <nav className="hidden md:flex items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-primary transition-colors text-primary border-b border-primary/40">Our Spices</a>
            <a href="#" className="hover:text-primary transition-colors">Recipes</a>
            <a href="#" className="hover:text-primary transition-colors">Heritage</a>
            <a href="#" className="hover:text-primary transition-colors text-accent">Wholesale</a>
          </nav>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-bg-dark font-serif text-xl font-bold italic">R</span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-primary tracking-widest uppercase">
            Rani<span className="text-text-main/60 lowercase italic font-light ml-1">Masala</span>
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <Search className="w-4 h-4 text-text-main/60 cursor-pointer hidden sm:block hover:text-primary transition-colors" />
          <div className="px-5 py-2 border border-primary/30 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-primary hover:text-bg-dark transition-all cursor-pointer hidden lg:block">
            Distributor Login
          </div>
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-primary cursor-pointer" />
            <span className="absolute -top-2 -right-2 bg-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
          </div>
        </div>
      </div>
    </header>
  );
};

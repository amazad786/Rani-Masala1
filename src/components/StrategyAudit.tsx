import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, X, ChevronRight, Target, Lightbulb, TrendingUp, Users } from 'lucide-react';
import { BRAND_STRATEGY } from '../strategyData';

export const StrategyAudit = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(BRAND_STRATEGY[0].section);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 left-8 z-[100] bg-primary text-bg-dark p-4 rounded-full shadow-2xl hover:brightness-110 transition-all group flex items-center gap-3 border border-bg-dark/10"
      >
        <BookOpen className="w-5 h-5" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all whitespace-nowrap font-bold uppercase text-[9px] tracking-[0.3em]">
          Strategy Blueprint
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-bg-dark/95 backdrop-blur-xl p-4 md:p-12 overflow-y-auto"
          >
            <div className="max-w-6xl mx-auto bg-natural rounded-none h-full flex flex-col shadow-2xl relative border border-primary/20">
              <div className="grain-overlay" />
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 text-primary hover:text-text-main transition-colors z-20"
              >
                <X className="w-8 h-8 font-light" />
              </button>

              <div className="flex flex-col md:flex-row h-full overflow-hidden relative z-10">
                {/* Sidebar Navigation */}
                <div className="w-full md:w-80 bg-bg-dark border-r border-primary/10 p-8 overflow-y-auto">
                  <div className="mb-12">
                    <h2 className="text-2xl font-serif text-primary leading-tight uppercase tracking-widest">Strategy <br /><span className="text-text-main italic lowercase font-light">Blueprint</span></h2>
                    <p className="text-[9px] text-text-main/30 uppercase tracking-[0.4em] mt-3">Rani Masala v1.0 • Dark Mode</p>
                  </div>
                  
                  <nav className="space-y-3">
                    {BRAND_STRATEGY.map((section) => (
                      <button
                        key={section.section}
                        onClick={() => setActiveTab(section.section)}
                        className={`w-full text-left px-5 py-4 text-[9px] font-bold uppercase tracking-[0.3em] transition-all border ${
                          activeTab === section.section 
                            ? 'bg-primary text-bg-dark border-primary' 
                            : 'text-text-main/40 border-primary/10 hover:border-primary/40'
                        }`}
                      >
                        Section {section.section}: {section.title}
                      </button>
                    ))}
                  </nav>
                </div>

                {/* Content Area */}
                <div className="flex-1 p-8 md:p-20 overflow-y-auto bg-bg-dark/50">
                  {BRAND_STRATEGY.filter(s => s.section === activeTab).map(section => (
                    <motion.div 
                      key={section.section}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <h3 className="text-5xl font-serif mb-16 text-primary italic border-b border-primary/10 pb-10">
                        {section.title}
                      </h3>

                      <div className="grid gap-12">
                        {section.subsections.map((sub, idx) => (
                          <div key={idx} className="bg-bg-dark p-10 border border-primary/20 shadow-xl group">
                            <h4 className="text-xl font-serif mb-6 flex items-center gap-4 text-text-main">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full group-hover:scale-150 transition-transform" />
                              {sub.title}
                            </h4>
                            
                            <div className="text-text-main/60 leading-relaxed mb-10 font-light text-sm tracking-wide">
                              {Array.isArray(sub.content) ? (
                                <ul className="space-y-4">
                                  {sub.content.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                      <span className="text-primary font-bold text-[9px] translate-y-1 tracking-tighter">0{i+1}/</span>
                                      <span className="uppercase tracking-widest text-[10px] opacity-80">{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <p>{sub.content}</p>
                              )}
                            </div>

                            <div className="grid md:grid-cols-3 gap-10 pt-10 border-t border-primary/10">
                              {sub.importance && (
                                <div className="space-y-2">
                                  <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-primary flex items-center gap-2 opacity-60">
                                    Strategic Value
                                  </span>
                                  <p className="text-[10px] text-text-main/40 uppercase tracking-widest italic">{sub.importance}</p>
                                </div>
                              )}
                              {sub.conversionBenefit && (
                                <div className="space-y-2">
                                  <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-primary flex items-center gap-2 opacity-60">
                                    CRO Leverage
                                  </span>
                                  <p className="text-[10px] text-text-main/40 uppercase tracking-widest italic">{sub.conversionBenefit}</p>
                                </div>
                              )}
                              {sub.psychology && (
                                <div className="space-y-2">
                                  <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-primary flex items-center gap-2 opacity-60">
                                    UX Psychology
                                  </span>
                                  <p className="text-[10px] text-text-main/40 uppercase tracking-widest italic">{sub.psychology}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Cta() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-24 max-w-7xl mx-auto my-16">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative rounded-3xl overflow-hidden glass-card p-8 md:p-16 text-center shadow-[0_0_50px_rgba(20,184,166,0.15)] bg-gradient-to-br from-dark-card to-dark border border-brand-500/20"
      >
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/20 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]" />
        
        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
          <div className="inline-flex items-center justify-center p-3 bg-brand-500/10 rounded-2xl mb-2 border border-brand-500/20">
            <Sparkles className="w-8 h-8 text-brand-400" />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            Ready to find your <br />
            <span className="text-gradient">true potential?</span>
          </h2>
          
          <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
            Stop guessing your future. Let our AI analyze your fundamental skills, suggest the best educational paths, and guide you towards a fulfilling career.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <button className="w-full sm:w-auto btn-primary text-lg px-8 py-4 group shadow-lg shadow-brand-500/25">
              Start Free AI Assessment
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-sm text-gray-500 sm:hidden mt-2">No credit card required for basic tier.</p>
          </div>
          <p className="text-sm text-gray-500 hidden sm:block mt-4">No credit card required to start the basic assessment.</p>
        </div>
      </motion.div>
    </section>
  );
}

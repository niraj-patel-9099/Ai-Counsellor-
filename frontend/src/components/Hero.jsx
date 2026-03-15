import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Brain, Target, Compass } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradients & Effects */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] mix-blend-screen" />
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/95 to-dark" />
      
      <div className="absolute top-1/4 left-1/4 glow-orb" />
      <div className="absolute bottom-1/4 right-1/4 glow-orb bg-blue-500/20" style={{ animationDelay: '2s' }} />

      <div className="section-padding relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>The Next Generation of Career Guidance</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
              Find Your <br />
              <span className="text-gradient">Perfect Career Path</span> <br />
              with AI Guidance.
            </h1>

            <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
              Our advanced AI engine analyzes your intrinsic interests, skills, and personality traits to recommend the best educational courses and long-term career trajectories.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="btn-primary group">
                Start AI Career Test
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-secondary">
                Explore Courses
              </button>
            </div>

            {/* Micro Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-dark-border/50">
              <div>
                <p className="text-3xl font-bold text-white mb-1">95%</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Match Accuracy</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white mb-1">10k+</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Students Guided</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white mb-1">300+</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Curated Courses</p>
              </div>
            </div>
          </motion.div>

          {/* Right Visualizer */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block h-[600px]"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/20 to-blue-500/20 rounded-full blur-[100px] animate-blob" />
            
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Central AI Brain */}
              <div className="relative z-20 p-8 glass-card rounded-full shadow-[0_0_50px_rgba(20,184,166,0.3)] animate-float">
                <Brain className="w-24 h-24 text-brand-400" />
              </div>

              {/* Orbiting Elements */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-dark-border/50 rounded-full w-[400px] h-[400px] m-auto"
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 p-4 glass-card rounded-xl">
                  <Target className="w-6 h-6 text-blue-400" />
                </div>
                <div className="absolute top-1/2 -right-6 -translate-y-1/2 p-4 glass-card rounded-xl">
                  <Compass className="w-6 h-6 text-purple-400" />
                </div>
              </motion.div>

              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-dark-border/30 border-dashed rounded-full w-[550px] h-[550px] m-auto"
              >
                 <div className="absolute bottom-1/4 -left-4 p-3 glass-card rounded-lg">
                  <span className="text-xs font-semibold text-brand-300">Data Science</span>
                </div>
                <div className="absolute -bottom-4 right-1/4 p-3 glass-card rounded-lg">
                  <span className="text-xs font-semibold text-brand-300">UX Design</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

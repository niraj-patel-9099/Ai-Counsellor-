import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, LineChart, MessageSquare, BookOpen, Target } from 'lucide-react';

const features = [
  {
    icon: <BrainCircuit className="w-6 h-6 text-brand-400" />,
    title: "AI Career Engine",
    description: "Our proprietary algorithm analyzes thousands of career paths to find your perfect match based on personality and trends."
  },
  {
    icon: <Target className="w-6 h-6 text-blue-400" />,
    title: "Smart Skill Assessment",
    description: "Take interactive tests that accurately gauge your current skillset and identify areas for high-value improvement."
  },
  {
    icon: <MessageSquare className="w-6 h-6 text-purple-400" />,
    title: "Real-Time AI Chat",
    description: "Get instant answers to your career questions, interview prep, and guidance 24/7 with our specialized LLM counsellor."
  },
  {
    icon: <BookOpen className="w-6 h-6 text-pink-400" />,
    title: "Personalized Paths",
    description: "Receive a dynamic, step-by-step roadmap of courses, certifications, and projects tailored to your chosen career."
  },
  {
    icon: <LineChart className="w-6 h-6 text-green-400" />,
    title: "Progress Tracking",
    description: "Visualize your journey with an intuitive dashboard that tracks course completions and skill acquisitions over time."
  }
];

export default function Features() {
  return (
    <section id="features" className="relative section-padding border-t border-dark-border/50">
      
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h2 className="subhead">Platform Capabilities</h2>
        <h3 className="text-3xl md:text-5xl font-bold">Intelligent Tools for <span className="text-gradient">Smarter Choices</span></h3>
        <p className="text-gray-400 text-lg">
          Experience the power of advanced artificial intelligence applied directly to your career planning and educational journey.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`glass-card p-8 group hover:-translate-y-2 transition-all duration-300 ${
              index === 0 ? 'md:col-span-2 lg:col-span-2' : ''
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-12 h-12 rounded-xl bg-dark-border/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
              <p className="text-gray-400 leading-relaxed max-w-md">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
        
        {/* Decorative Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="glass-card p-8 bg-gradient-to-br from-brand-900/40 to-dark flex items-center justify-center text-center group"
        >
          <div>
            <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-brand-400 transition-colors">More Features</h4>
            <p className="text-brand-400/80">Coming Soon <span className="animate-pulse">...</span></p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

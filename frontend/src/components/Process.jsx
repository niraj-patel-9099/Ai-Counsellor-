import React from 'react';
import { User, Activity, Brain, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: <User className="w-8 h-8 text-brand-400" />,
    title: "1. Input Goals",
    description: "Student inputs interests, past grades, and career aspirations into the system."
  },
  {
    icon: <Activity className="w-8 h-8 text-blue-400" />,
    title: "2. AI Analysis",
    description: "The engine analyzes the data, running skills assessments and personality tests."
  },
  {
    icon: <Brain className="w-8 h-8 text-purple-400" />,
    title: "3. Path Generation",
    description: "Deep learning models suggest the most optimal, future-proof career trajectories."
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-brand-500" />,
    title: "4. Explore Courses",
    description: "Students receive curated course recommendations to achieve their goals."
  }
];

export default function Process() {
  return (
    <section id="process" className="relative section-padding py-24">
      {/* Background Decor */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent max-w-5xl mx-auto hidden lg:block" />
      
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <h2 className="subhead">How It Works</h2>
        <h3 className="text-3xl md:text-5xl font-bold">The <span className="text-gradient">AI Counselling</span> Process</h3>
        <p className="text-gray-400 text-lg">
          Four simple steps to transform confusion into clarity. Let algorithms do the heavy lifting for your future.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative max-w-6xl mx-auto">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className="flex flex-col items-center text-center relative group"
          >
            {/* Connecting line for mobile/tablet */}
            {idx !== steps.length - 1 && (
              <div className="w-0.5 h-12 bg-gradient-to-b from-brand-500/50 to-transparent my-4 lg:hidden" />
            )}

            <div className="relative mb-6">
              <span className="absolute inset-0 rounded-full bg-brand-500/20 animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
              <div className="w-20 h-20 rounded-2xl glass-card border border-brand-500/30 flex items-center justify-center bg-dark relative z-10 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300">
                {step.icon}
              </div>
            </div>
            
            <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
            <p className="text-gray-400 text-sm leading-relaxed px-4">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

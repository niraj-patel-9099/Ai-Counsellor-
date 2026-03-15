import React, { useEffect, useState } from 'react';
import { Users, BookOpen, GraduationCap, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { label: "Students Guided", value: 10000, suffix: "+", icon: <Users className="w-6 h-6 text-brand-400" /> },
  { label: "Curated Courses", value: 300, suffix: "+", icon: <BookOpen className="w-6 h-6 text-blue-400" /> },
  { label: "Match Accuracy", value: 95, suffix: "%", icon: <GraduationCap className="w-6 h-6 text-emerald-400" /> },
  { label: "Partner Institutions", value: 50, suffix: "+", icon: <Building2 className="w-6 h-6 text-purple-400" /> },
];

function Counter({ end, suffix }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const duration = 2000;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * end));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [end]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function Statistics() {
  return (
    <section className="border-t border-dark-border/50 bg-brand-900/10 py-16 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-dark-border/50">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`flex flex-col items-center justify-center text-center pt-8 md:pt-0 ${idx > 1 ? 'pt-8' : ''}`}
            >
              <div className="mb-4 p-3 glass-card rounded-xl">
                {stat.icon}
              </div>
              <p className="text-4xl lg:text-5xl font-bold text-white mb-2 tracking-tight">
                <Counter end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

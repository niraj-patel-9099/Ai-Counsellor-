import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';

const posts = [
  {
    title: "The Rise of Agentic AI in Career Planning",
    category: "Technology trends",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&h=400&fit=crop",
    date: "Oct 15, 2024",
    author: "Dr. Elena Rostova",
    excerpt: "How autonomous AI agents are replacing traditional aptitude tests by deeply understanding human nuance..."
  },
  {
    title: "5 Future-Proof Careers for the Next Decade",
    category: "Career Guidance",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&h=400&fit=crop",
    date: "Oct 10, 2024",
    author: "Mark Evans",
    excerpt: "The landscape of work is shifting rapidly. Here are five industries guaranteed to see massive growth by 2030."
  },
  {
    title: "Maximizing Your ROI with Tech Bootcamps",
    category: "Study strategy",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&h=400&fit=crop",
    date: "Sep 28, 2024",
    author: "Sarah Jenkins",
    excerpt: "Are expensive degrees still worth it? We analyze the true return on investment of modern intensive bootcamps."
  }
];

export default function Blog() {
  return (
    <section id="blog" className="relative section-padding border-t border-dark-border/50">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl space-y-4">
          <h2 className="subhead">Latest Insights</h2>
          <h3 className="text-3xl md:text-5xl font-bold">News & <span className="text-gradient">Resources</span></h3>
          <p className="text-gray-400 text-lg">
            Stay ahead of the curve with our expert analysis on education, technology, and the future of work.
          </p>
        </div>
        <button className="btn-secondary whitespace-nowrap hidden md:flex">
          View All Articles
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {posts.map((post, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className="glass-card group flex flex-col cursor-pointer hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="relative h-48 overflow-hidden rounded-t-2xl">
              <div className="absolute inset-0 bg-dark/20 group-hover:bg-transparent transition-colors z-10" />
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 z-20">
                <span className="px-3 py-1 bg-dark/80 backdrop-blur-md text-xs font-semibold text-brand-400 rounded-full border border-brand-500/20">
                  {post.category}
                </span>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5" /> {post.author}
                </span>
              </div>

              <h4 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">
                {post.title}
              </h4>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                {post.excerpt}
              </p>

              <div className="flex items-center text-brand-500 font-medium text-sm group-hover:text-brand-400 transition-colors">
                Read Article <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-10 flex justify-center md:hidden">
         <button className="btn-secondary w-full">
          View All Articles
        </button>
      </div>
    </section>
  );
}

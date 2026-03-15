import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Now a Data Scientist at TechCorp",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
    text: "I was completely lost about what to do after graduation. The AI Career process analyzed my strong math scores and creative hobbies, pointing me towards Data Science. It was a perfect match!",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "UX Design Student",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    text: "The personalized learning path saved me months of research. I followed the recommended courses step-by-step and landed my first internship before even finishing the track.",
    rating: 5
  },
  {
    name: "Priya Patel",
    role: "Transitioned to Cybersecurity",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
    text: "Having the AI chatbot available 24/7 to answer my specific industry questions gave me so much confidence. Highly recommend this platform to anyone feeling stuck.",
    rating: 4.5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative section-padding border-t border-dark-border/50 bg-dark/30">
      
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h2 className="subhead">Success Stories</h2>
        <h3 className="text-3xl md:text-5xl font-bold">Don't Just Take <span className="text-gradient">Our Word</span> For It</h3>
        <p className="text-gray-400 text-lg">
          Join thousands of students who found their true calling through our AI-driven insights.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            className="glass-card p-8 relative group"
          >
            <Quote className="absolute top-6 right-6 w-12 h-12 text-dark-border/50 group-hover:text-brand-500/20 transition-colors" />
            
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-4 h-4 ${i < Math.floor(testimonial.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'}`} 
                />
              ))}
            </div>

            <p className="text-gray-300 italic leading-relaxed mb-8 relative z-10">
              "{testimonial.text}"
            </p>

            <div className="flex items-center gap-4 border-t border-dark-border/50 pt-6">
              <img 
                src={testimonial.image} 
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-brand-500/20"
              />
              <div>
                <h5 className="text-white font-bold">{testimonial.name}</h5>
                <p className="text-brand-400 text-xs">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

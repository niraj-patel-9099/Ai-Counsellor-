import React from 'react';
import { BrainCircuit, Twitter, Linkedin, Github, Mail, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark pt-20 pb-10 border-t border-dark-border mt-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-brand-500/10 rounded-xl">
                <BrainCircuit className="w-8 h-8 text-brand-400" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Agentic<span className="text-brand-400">AI</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Empowering students to find their perfect career path through intelligent AI analysis, personalized learning recommendations, and expert guidance.
            </p>
            <div className="flex space-x-4">
              <span className="p-2 bg-dark-card rounded-full hover:bg-brand-500/20 text-gray-400 hover:text-brand-400 transition-colors cursor-pointer">
                <Twitter className="w-5 h-5" />
              </span>
              <span className="p-2 bg-dark-card rounded-full hover:bg-brand-500/20 text-gray-400 hover:text-brand-400 transition-colors cursor-pointer">
                <Linkedin className="w-5 h-5" />
              </span>
              <span className="p-2 bg-dark-card rounded-full hover:bg-brand-500/20 text-gray-400 hover:text-brand-400 transition-colors cursor-pointer">
                <Github className="w-5 h-5" />
              </span>
              <span className="p-2 bg-dark-card rounded-full hover:bg-brand-500/20 text-gray-400 hover:text-brand-400 transition-colors cursor-pointer">
                <Instagram className="w-5 h-5" />
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Platform</h4>
            <ul className="space-y-4">
              {['Home', 'Courses', 'AI Counsellor', 'Pricing', 'Testimonials'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-brand-400 text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-6">Resources</h4>
            <ul className="space-y-4">
              {['Blog & Insights', 'Career Guide', 'Student Success', 'Community Forum', 'Help Center'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-brand-400 text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to our newsletter for the latest career insights and platform updates.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-brand-500 w-full"
              />
              <button className="bg-brand-600 hover:bg-brand-500 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors">
                Subscribe
              </button>
            </div>
            <div className="mt-6 flex items-center gap-3 text-gray-400 text-sm">
              <Mail className="w-5 h-5 text-brand-400" />
              hello@agenticai.com
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-dark-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Agentic AI Counsellor. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

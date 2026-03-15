import React, { useState, useEffect } from 'react';
import { Star, Clock, BarChart, ArrowRight, Code, Database, BrainCircuit, Shield, Cloud, Briefcase, PenTool } from 'lucide-react';
import { motion } from 'framer-motion';

const defaultCourses = [
  {
    id: 1,
    title: "Artificial Intelligence",
    description: "Master neural networks, deep learning, and advanced AI systems.",
    duration: "24 Weeks",
    level: "Advanced",
    rating: 4.9,
    icon: <BrainCircuit className="w-8 h-8 text-brand-400" />,
    color: "from-brand-500/20"
  },
  {
    id: 2,
    title: "Data Science & ML",
    description: "Learn Python, pandas, and predictive modeling for real-world data.",
    duration: "16 Weeks",
    level: "Intermediate",
    rating: 4.8,
    icon: <Database className="w-8 h-8 text-blue-400" />,
    color: "from-blue-500/20"
  },
  {
    id: 3,
    title: "Full-Stack Web Dev",
    description: "Build scalable applications from front to back with modern frameworks.",
    duration: "20 Weeks",
    level: "Beginner",
    rating: 4.7,
    icon: <Code className="w-8 h-8 text-purple-400" />,
    color: "from-purple-500/20"
  },
  {
    id: 4,
    title: "Cybersecurity Analyst",
    description: "Defend networks, analyze threats, and secure IT infrastructures.",
    duration: "18 Weeks",
    level: "Intermediate",
    rating: 4.9,
    icon: <Shield className="w-8 h-8 text-red-400" />,
    color: "from-red-500/20"
  },
  {
    id: 5,
    title: "Cloud Computing Architect",
    description: "Deploy and manage robust cloud architectures on AWS and Azure.",
    duration: "14 Weeks",
    level: "Advanced",
    rating: 4.8,
    icon: <Cloud className="w-8 h-8 text-sky-400" />,
    color: "from-sky-500/20"
  },
  {
    id: 6,
    title: "Business Analytics",
    description: "Translate data into actionable business strategies and decisions.",
    duration: "12 Weeks",
    level: "Beginner",
    rating: 4.6,
    icon: <Briefcase className="w-8 h-8 text-green-400" />,
    color: "from-green-500/20"
  },
  {
    id: 7,
    title: "UI/UX Product Design",
    description: "Design stunning interfaces and user experiences with Figma.",
    duration: "10 Weeks",
    level: "Beginner",
    rating: 4.9,
    icon: <PenTool className="w-8 h-8 text-pink-400" />,
    color: "from-pink-500/20"
  }
];

export default function Courses() {
  const [courses, setCourses] = useState(defaultCourses);

  useEffect(() => {
    fetch('http://localhost:8000/courses')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          const mappedCourses = data.map((c, i) => {
            const design = defaultCourses[i % defaultCourses.length];
            return {
              id: c.id || i,
              title: c.name || "Unknown Course",
              description: c.career_path || "Explore exciting new opportunities.",
              duration: c.duration || design.duration,
              level: c.degree_level || design.level,
              rating: design.rating,
              icon: design.icon,
              color: design.color
            };
          });
          setCourses(mappedCourses);
        }
      })
      .catch(err => console.error("Failed to load backend courses:", err));
  }, []);

  return (
    <section id="courses" className="relative section-padding bg-dark/50">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl space-y-4">
          <h2 className="subhead">Recommended Pathways</h2>
          <h3 className="text-3xl md:text-5xl font-bold">Explore Premium <span className="text-gradient">Courses</span></h3>
          <p className="text-gray-400 text-lg">
            High-demand skills tailored by our AI to match your unique profile and market trends.
          </p>
        </div>
        <button className="btn-secondary whitespace-nowrap hidden md:flex">
          View All Courses
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {courses.map((course, idx) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`glass-card group hover:-translate-y-2 transition-all duration-300 flex flex-col ${
              idx === 0 ? 'lg:col-span-2' : ''
            }`}
          >
            {/* Card Header Gradient */}
            <div className={`h-24 bg-gradient-to-br ${course.color} to-transparent relative`} />
            
            <div className="p-6 pt-0 flex-1 flex flex-col relative">
              {/* Floating Icon */}
              <div className="w-16 h-16 rounded-2xl bg-dark border border-dark-border shadow-lg flex items-center justify-center -mt-8 mb-4 relative z-10 group-hover:scale-110 transition-transform">
                {course.icon}
              </div>

              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-white group-hover:text-brand-400 transition-colors">{course.title}</h4>
                <div className="flex items-center gap-1 bg-dark-border/50 px-2 py-1 rounded-md">
                  <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                  <span className="text-xs font-medium text-white">{course.rating}</span>
                </div>
              </div>

              <p className="text-gray-400 text-sm mb-6 flex-1">
                {course.description}
              </p>

              {/* Meta data */}
              <div className="flex items-center gap-4 text-xs font-medium text-gray-400 mb-6 border-t border-dark-border/50 pt-4">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-500" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-1.5">
                  <BarChart className="w-4 h-4 text-blue-500" />
                  {course.level}
                </div>
              </div>

              <button className="w-full py-3 rounded-lg border border-dark-border font-medium text-gray-300 hover:text-white hover:bg-brand-600 hover:border-brand-500 transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(20,184,166,0.3)]">
                View Details
                <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 flex justify-center md:hidden">
         <button className="btn-secondary w-full">
          View All Courses
        </button>
      </div>
    </section>
  );
}

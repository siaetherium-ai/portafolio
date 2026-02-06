import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { HoloCard } from '../neuro/HoloCard'

const experiences = [
  {
  "role": "Software Engineering Student",
  "company": "Instituto Tecnológico de Santo Domingo (INTEC)",
  "date": "2025 - Present",
  "location": "Santo Domingo, Dominican Republic",
  "description": "Currently pursuing a Bachelor's degree in Software Engineering with a focus on modern web technologies and software architecture. Building a strong theoretical foundation in computer science principles while applying them through practical full-stack development projects.",
  "tech": ["JavaScript", "TypeScript", "React", "Node.js", "Python", "Databases", "Software Architecture"]
  },
  {
  "role": "Full-Stack Development Student",
  "company": "Instituto Tecnológico de Las Américas (ITLA)",
  "date": "2021 - Present",
  "location": "Santo Domingo, Dominican Republic",
  "description": "Completing technical education in software development with hands-on experience in modern web technologies. Developing production-ready applications using the MERN stack while following industry best practices for code quality and documentation.",
  "tech": ["JavaScript", "MongoDB", "Express", "React", "Node.js", "Git", "REST APIs", "Responsive Design"]
  },
  {
    role: "Full-Stack Developer (Freelance)",
    company: "Independent",
    date: "2023 - Present",
    location: "Remote",
    description: "Architecting and deploying scalable web applications for international clients. Specialized in React, Node.js, and Supabase ecosystems to deliver high-performance solutions.",
    tech: ["React", "Supabase", "TypeScript", "Tailwind"]
  },
  {
    role: "Samsung Trainer",
    company: "Alorica",
    date: "2023 - 2026",
    location: "Santo Domingo, DR",
    description: "Led technical training sessions for new hires, focusing on product knowledge and software troubleshooting. Improved team performance metrics by 15%.",
    tech: ["Communication", "Leadership", "Technical Support"]
  },
  {
    role: "Junior Web Developer",
    company: "Personal Projects",
    date: "Current Events",
    location: "Remote",
    description: "Developed various full-stack applications to master the MERN stack. Collaborated with open-source communities to improve code quality and documentation.",
    tech: ["JavaScript", "MongoDB", "Express", "Node.js"]
  }
]

export const Experience = () => {
  return (
    <section className="py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Trajectory</span>
          </motion.h2>
          <p className="text-gray-400">My journey through the tech landscape.</p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content Side */}
                <div className="flex-1 pl-8 md:pl-0">
                  <HoloCard intensity={5} className="p-6 md:p-8 h-full border-l-4 border-l-cyan-500 md:border-l-[1px] md:border-white/10">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                        <span className="hidden md:flex items-center gap-2 text-xs text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                            <Briefcase size={12} /> {exp.company}
                        </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
                        <div className="flex items-center gap-1"><Calendar size={14}/> {exp.date}</div>
                        <div className="flex items-center gap-1"><MapPin size={14}/> {exp.location}</div>
                        <div className="md:hidden flex items-center gap-1 text-cyan-400"><Briefcase size={14}/> {exp.company}</div>
                    </div>

                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                        {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {exp.tech.map(t => (
                            <span key={t} className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded border border-white/5">{t}</span>
                        ))}
                    </div>
                  </HoloCard>
                </div>

                {/* Center Node */}
                <div className="absolute left-[-5px] md:left-1/2 transform md:-translate-x-1/2 w-3 h-3 bg-cyan-500 rounded-full shadow-[0_0_20px_#00DBDE] border-4 border-[#0A0A0F] z-10 mt-8" />

                {/* Empty Side for balance */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    title: "Data Analyst Intern",
    company: "Infosys Springboard",
    period: "Sep 2025 - Nov 2025",
    location: "Remote",
    type: "experience",
    highlights: ["Python", "EDA", "Excel"],
    description: [
      "Performed exploratory data analysis using Python and Excel.",
      "Generated reports from business datasets to support decision-making.",
      "Improved data quality by handling missing values and inconsistencies."
    ]
  },
  {
    title: "Data Visualization Intern",
    company: "Deloitte",
    period: "Jul 2025 - Sep 2025",
    location: "Remote",
    type: "experience",
    highlights: ["React", "Dashboards", "Vite"],
    description: [
      "Analyzed structured datasets to identify trends and performance insights.",
      "Built interactive dashboards to present data clearly.",
      "Performed data cleaning and transformation for accuracy."
    ]
  },
  {
    title: "Bachelor of Computer Application (BCA)",
    company: "Dwaraka Doss Goverdhan Doss Vaishnav College",
    period: "May 2023 - May 2026",
    location: "Chennai, Tamil Nadu",
    type: "education",
    highlights: ["CGPA: 8.2", "Core CS"],
    description: [
      "Pursuing degree with a current CGPA of 8.2.",
      "Focusing on data analysis, visualization, and web development technologies.",
      "Actively participating in technical symposiums and academic projects."
    ]
  },
  {
    title: "12th Standard",
    company: "Daniel Matriculation Higher Secondary School",
    period: "May 2022 - May 2023",
    location: "Chennai, Tamil Nadu",
    type: "education",
    highlights: ["Score: 96.5%"],
    description: [
      "Completed Higher Secondary School with a score of 96.5%.",
      "Developed foundational skills in Mathematics and Computer Science."
    ]
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-center"
        >
          <span className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Timeline</span>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
            PROFESSIONAL <span className="text-primary italic">CHRONICLES</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full opacity-50" />
        </motion.div>

        <div className="relative">
          {/* Vertical Line with glow */}
          <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-white/10 overflow-hidden">
             <motion.div 
               initial={{ y: "-100%" }}
               whileInView={{ y: "100%" }}
               transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
               className="w-full h-1/2 bg-gradient-to-b from-transparent via-primary to-transparent"
             />
          </div>

          <div className="space-y-32">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-start gap-12 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-10 w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_rgba(0,242,255,1)] z-20" />

                {/* Content Card */}
                <div className="w-full md:w-[calc(50%-4rem)] group relative">
                   {/* Background Glow */}
                   <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity blur-[10px] -z-10" />
                   
                    <div className="relative p-10 rounded-[2.5rem] glass bg-dark/60 border border-white/10 group-hover:border-primary/50 transition-all duration-500 h-full backdrop-blur-xl">
                      <div className="flex flex-col gap-6 mb-8">
                        <div className="flex items-center justify-between">
                           <div className="p-4 rounded-2xl bg-primary/10 text-primary">
                             {exp.type === 'experience' ? <Briefcase className="w-6 h-6" /> : <GraduationCap className="w-6 h-6" />}
                           </div>
                           <div className="text-right">
                              <span className="text-xs font-mono text-primary block mb-1 uppercase tracking-[0.2em]">{exp.period}</span>
                              <span className="text-[10px] flex items-center justify-end gap-1 text-slate-500 font-bold uppercase"><MapPin className="w-3 h-3" /> {exp.location}</span>
                           </div>
                        </div>
                        
                        <div>
                           <h3 className="text-3xl font-bold text-white group-hover:text-primary transition-colors leading-tight mb-2">{exp.title}</h3>
                           <p className="text-xl font-medium text-secondary/80">{exp.company}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-10">
                         {exp.highlights.map((h, i) => (
                            <span key={i} className="text-[10px] font-mono tracking-widest px-3 py-1 rounded-full bg-white/5 text-slate-400 border border-white/10 group-hover:border-primary/30 group-hover:text-primary transition-all">
                               {h}
                            </span>
                         ))}
                      </div>

                      <ul className="space-y-5">
                        {exp.description.map((desc, i) => (
                          <li key={i} className="text-slate-300 text-[15px] leading-relaxed flex items-start gap-4">
                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0 shadow-[0_0_5px_rgba(0,242,255,1)]" />
                            {desc}
                          </li>
                        ))}
                      </ul>
                    </div>
                </div>

                {/* Animated Year Label for desktop */}
                <div className={`hidden md:flex w-[calc(50%-4rem)] items-center h-full pt-10 ${
                  index % 2 === 0 ? 'justify-end' : 'justify-start'
                }`}>
                  <span className="text-8xl font-black text-white/[0.03] group-hover:text-primary/[0.15] transition-all duration-1000 select-none tracking-tighter">
                    {exp.period.split(' ').pop()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

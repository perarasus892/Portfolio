'use client'

import { motion } from 'framer-motion'
import { Code2, Terminal, Library, Wrench, Award, CheckCircle2 } from 'lucide-react'

const skillCategories = [
  {
    title: "Languages",
    icon: <Code2 className="w-5 h-5" />,
    color: "from-blue-500/20 to-cyan-500/20",
    skills: ["Python", "SQL", "JavaScript", "HTML", "CSS"]
  },
  {
    title: "Frameworks",
    icon: <Terminal className="w-5 h-5" />,
    color: "from-purple-500/20 to-pink-500/20",
    skills: ["React", "Node.js", "Flask"]
  },
  {
    title: "Libraries",
    icon: <Library className="w-5 h-5" />,
    color: "from-orange-500/20 to-red-500/20",
    skills: ["Pandas", "NumPy", "Matplotlib"]
  },
  {
    title: "Tools",
    icon: <Wrench className="w-5 h-5" />,
    color: "from-green-500/20 to-emerald-500/20",
    skills: ["Excel", "VS Code", "Git", "Google Cloud Platform", "Basic WordPress"]
  }
]

const achievements = [
  "Participated in Code Debugging competition.",
  "Completed projects demonstrating data analysis, visualization, and web development skills.",
  "Continuously learning new technologies and improving analytical abilities."
]

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-left md:text-center"
        >
          <span className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Skills & Achievements</span>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
            TECHNICAL <span className="text-primary italic">ARSENAL</span>
          </h2>
          <div className="w-24 h-1 bg-primary md:mx-auto rounded-full opacity-50" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-10 rounded-[2.5rem] glass overflow-hidden border-white/5 hover:border-primary/20 transition-all duration-500"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  {category.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-8 tracking-tight">{category.title}</h3>
                
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-[11px] font-mono text-slate-400 uppercase tracking-wider group-hover:border-primary/20 group-hover:text-white transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-12 rounded-[3rem] glass bg-gradient-to-br from-primary/10 via-transparent to-transparent border-primary/10"
            >
               <h3 className="text-3xl font-bold text-white mb-10 flex items-center gap-4">
                  <Award className="text-primary w-8 h-8" />
                  ACHIEVEMENTS
               </h3>
               <ul className="space-y-6">
                  {achievements.map((item, i) => (
                     <li key={i} className="flex items-start gap-4 text-slate-300 group">
                        <CheckCircle2 className="w-6 h-6 text-primary/40 group-hover:text-primary transition-colors shrink-0 mt-0.5" />
                        <span className="text-lg leading-relaxed">{item}</span>
                     </li>
                  ))}
               </ul>
            </motion.div>

            <motion.div
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="space-y-8"
            >
               <div className="p-8 rounded-3xl glass border-white/5 hover:bg-white/[0.02] transition-colors text-center">
                  <h4 className="text-sm font-mono text-secondary uppercase tracking-[0.2em] mb-4">Professional Summary</h4>
                  <p className="text-lg text-slate-400 font-light leading-relaxed">
                     "Detail-oriented Computer Applications student with strong analytical and problem-solving skills. Experienced in data analysis, visualization, and web development. Eager to apply technical knowledge and contribute effectively in a professional environment."
                  </p>
               </div>
            </motion.div>
        </div>
      </div>
    </section>
  )
}

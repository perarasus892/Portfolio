'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Code2, Database, BrainCircuit, Globe } from 'lucide-react'

const projects = [
  {
    title: "Online Voting Application",
    description: "Developed a secure online voting platform with role-based dashboards for voters and admins. Aimed at providing a transparent and efficient election process.",
    features: [
      "Implemented real-time election results visualization using dynamic charts.",
      "Designed responsive UI using React, Vite, and Tailwind CSS.",
      "Secured application with role-based dashboards for distinct users."
    ],
    tech: ["React", "Node.js", "MongoDB", "Vite", "Tailwind CSS"],
    icon: <Globe className="w-6 h-6" />,
    stats: "Real-time Visualization",
    links: { github: "https://github.com/perarasus892", live: "#" }
  },
  {
    title: "Online Leave Application System",
    description: "Built a web-based leave management system with role-based access for Students, Staff, HODs, and Admin. Streamlining academic leave requests and approvals.",
    features: [
      "Implemented approval workflows and real-time leave tracking.",
      "Developed responsive frontend using React.js, Vite, and Tailwind CSS.",
      "Designed scalable backend using Node.js, Express.js, and MongoDB."
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Vite", "Tailwind"],
    icon: <Database className="w-6 h-6" />,
    stats: "Role-based Access",
    links: { github: "https://github.com/perarasus892", live: "#" }
  },
  {
    title: "Job Prediction System",
    description: "Developed a job prediction system based on education background and skills. Leveraging data analysis to assist in career path identification.",
    features: [
      "Performed data cleaning, preprocessing and exploratory data analysis to identify patterns.",
      "Handled incomplete records using mean/median imputation or row removal to prevent model bias.",
      "Utilized Python libraries for robust data processing."
    ],
    tech: ["Flask API", "Python", "Pandas", "NumPy", "Matplotlib"],
    icon: <BrainCircuit className="w-6 h-6" />,
    stats: "Data Analysis",
    links: { github: "https://github.com/perarasus892", live: "#" }
  }
]

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 bg-dark/50 relative overflow-hidden">
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 blur-[150px] -z-10" />

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <span className="text-secondary font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Projects</span>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
               THE <span className="text-secondary italic">FORGE</span>
            </h2>
            <div className="w-24 h-1 bg-secondary rounded-full opacity-50" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative flex flex-col p-10 rounded-[2.5rem] glass hover:bg-white/[0.05] transition-all duration-700 border-white/5 hover:border-secondary/30 h-full"
            >
              <div className="mb-10">
                <div className="w-16 h-16 rounded-[1.25rem] bg-secondary/10 flex items-center justify-center text-secondary mb-8 group-hover:scale-110 group-hover:bg-secondary/20 group-hover:rotate-6 transition-all duration-700 shadow-lg">
                  {project.icon}
                </div>
                <h3 className="text-3xl font-bold text-white mb-6 leading-tight group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8 font-light">
                  {project.description}
                </p>

                <ul className="space-y-3 mb-8">
                   {project.features.map((feat, i) => (
                      <li key={i} className="text-[13px] text-slate-500 flex items-start gap-3">
                         <Code2 className="w-4 h-4 text-secondary/40 mt-0.5 shrink-0" />
                         {feat}
                      </li>
                   ))}
                </ul>
              </div>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-10">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="text-[11px] font-mono tracking-widest px-3 py-1.5 rounded-full bg-white/5 text-slate-400 border border-white/5 group-hover:border-secondary/20 transition-colors">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-8">
                  <div className="text-[10px] font-mono text-secondary tracking-[0.2em] uppercase font-bold">
                    {project.stats}
                  </div>
                  <div className="flex items-center gap-6">
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white hover:scale-110 transition-all">
                      <Github className="w-6 h-6" />
                    </a>
                    <a href={project.links.live} className="text-slate-500 hover:text-white hover:scale-110 transition-all">
                      <ExternalLink className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

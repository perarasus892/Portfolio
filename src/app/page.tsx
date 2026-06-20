import Scene from "@/components/canvas/Scene";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import { MoveRight, Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Scene />
      
      {/* Hero Content */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <div className="max-w-4xl space-y-8">
          <div className="inline-block px-4 py-1.5 mb-2 text-xs font-mono tracking-widest uppercase rounded-full glass border-primary/20 text-primary animate-pulse-slow">
            Available for Internships 2026
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white">
            <span className="block opacity-80">PERARASU S</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-glow">
              DATA ARCHITECT
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            Detail-oriented Computer Applications student with strong analytical and problem-solving skills. Experienced in data analysis, visualization, and web development.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a href="#projects" className="group relative px-8 py-4 bg-primary text-dark font-bold rounded-lg overflow-hidden transition-all hover:scale-105 active:scale-95">
              <span className="relative z-10 flex items-center gap-2">
                Explore My Work <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            
            <a href="/Perarasu_Resume.pdf" download className="group px-8 py-4 glass border-white/10 hover:border-primary/50 text-white font-bold rounded-lg transition-all hover:scale-105 active:scale-95">
              Download Resume
            </a>
            
            <div className="flex items-center gap-4 ml-4">
              <a href="https://github.com/perarasus892" target="_blank" rel="noopener noreferrer" className="p-4 glass rounded-full hover:text-primary transition-all hover:scale-110">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/perarasu-s-2b2891386/" target="_blank" rel="noopener noreferrer" className="p-4 glass rounded-full hover:text-primary transition-all hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Experience />
      <Projects />
      <Skills />

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 relative border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-12 tracking-tighter">
            READY TO <span className="text-secondary italic">COLLABORATE?</span>
          </h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-20">
             <a href="mailto:perarasu892@gmail.com" className="group text-2xl font-mono text-slate-300 hover:text-primary transition-all">
                perarasu892@gmail.com
                <div className="h-px w-0 group-hover:w-full bg-primary transition-all duration-500" />
             </a>
             <div className="hidden md:block w-px h-8 bg-white/10" />
             <div className="text-2xl font-mono text-slate-300">+91 7358301661</div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[
                { name: 'LINKEDIN', url: 'https://www.linkedin.com/in/perarasu-s-2b2891386/' },
                { name: 'GITHUB', url: 'https://github.com/perarasus892' },
                { name: 'RESUME', url: '/Perarasu_Resume.pdf' },
                { name: 'NAUKRI', url: 'https://www.naukri.com/mnjuser/profile?id=&altresid' }
             ].map((social) => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-6 glass rounded-2xl group hover:border-secondary transition-all">
                   <span className="text-xs font-mono tracking-widest">{social.name}</span>
                   <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-secondary transition-colors" />
                </a>
             ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <p className="text-xs font-mono text-slate-600 tracking-widest uppercase">
          &copy; 2026 Perarasu S — Designed with precision
        </p>
      </footer>

      {/* Floating Header */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-center bg-gradient-to-b from-dark/80 to-transparent backdrop-blur-sm pointer-events-none">
        <div className="text-xl font-bold tracking-tighter text-primary pointer-events-auto">PERARASU</div>
        <div className="hidden md:flex items-center gap-8 text-sm font-mono uppercase tracking-widest text-slate-400 pointer-events-auto">
          <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
          <a href="#contact" className="hover:text-primary transition-colors border-l border-slate-800 pl-8">Contact</a>
        </div>
      </nav>
      
      {/* Background Glow */}
      <div className="fixed bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none -z-10" />
    </main>
  );
}

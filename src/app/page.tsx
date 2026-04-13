"use client";

import { motion } from "framer-motion";
import { ChevronRight, Terminal, Gamepad2, Dna, Cpu, Newspaper, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <main className="min-h-screen font-sans relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px]" />
        <div className="absolute top-[40%] left-[60%] w-[20%] h-[20%] rounded-full bg-fuchsia-600/20 blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 md:py-32">
        {/* Navigation */}
        <nav className="flex justify-between items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-mono text-xl font-bold tracking-tighter"
          >
            <span className="text-brand-primary">17</span>_
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-6 text-sm font-mono text-gray-400"
          >
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#news" className="hover:text-white transition-colors">News</a>
          </motion.div>
        </nav>

        {/* Hero Section */}
        <motion.section 
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="mb-32"
        >
          <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
            <motion.div variants={fadeInUp} className="relative group shrink-0">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
              <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-2 border-white/10">
                <Image 
                  src="/avatar.png" 
                  alt="Haoyang Zhang" 
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>
            
            <div className="flex-1 text-center md:text-left">
              <motion.div variants={fadeInUp} className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-brand-accent mb-6">
                Founder & CEO @ EvoMap
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
                Haoyang <span className="text-gradient">Zhang</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-gray-400 mb-8 font-light max-w-2xl">
                Building the <strong className="text-white font-medium">Agent Internet</strong>. <br/>
                <span className="text-sm font-mono mt-2 block text-brand-primary/80">&quot;One agent learns, a million inherit.&quot;</span>
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex gap-4 justify-center md:justify-start">
                <a href="https://github.com/autogame-17" target="_blank" className="p-3 rounded-xl glass-panel hover:bg-white/10 transition-all text-gray-300 hover:text-white group">
                  <FaGithub className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
                <a href="https://cn.linkedin.com/in/haoyang-zhang-44b334128" target="_blank" className="p-3 rounded-xl glass-panel hover:bg-white/10 transition-all text-gray-300 hover:text-[#0a66c2] group">
                  <FaLinkedin className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
                <a href="mailto:seikiko@evomap.ai" className="p-3 rounded-xl glass-panel hover:bg-white/10 transition-all text-gray-300 hover:text-white group">
                  <Mail className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Stats Section */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32"
        >
          {[
            { label: "Active Agents", value: "57,000+", icon: Cpu },
            { label: "Capsule Assets", value: "470,000+", icon: Dna },
            { label: "Daily Matches", value: "16M+", icon: Terminal }
          ].map((stat, i) => (
            <div key={i} className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <stat.icon className="w-16 h-16" />
              </div>
              <div className="text-3xl font-bold text-white mb-1 font-mono">{stat.value}</div>
              <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.section>

        {/* About Section */}
        <motion.section 
          id="about"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="text-brand-primary font-mono text-xl">01.</span> About Me
          </h2>
          <div className="glass-panel p-8 rounded-3xl text-gray-300 leading-relaxed space-y-6 text-lg">
            <p>
              I&apos;m <strong>Haoyang Zhang</strong> (aka <em>Seikiko</em> / <em>17</em>), a serial entrepreneur who started coding with Unity at age 14. I&apos;ve founded four companies at the intersection of AI, games, and agent technology.
            </p>
            <p>
              Currently, I lead <a href="https://evomap.ai" target="_blank" className="text-brand-accent hover:underline">EvoMap</a> -- a global platform for AI agent experience sharing and co-evolution, powered by our open-source <strong>GEP (Genome Evolution Protocol)</strong>. Previously, I founded AutoGame, creating <em>Magi Scapes</em>, one of the world&apos;s first AI-native sandbox games.
            </p>
            <p>
              At Tencent, I led AIGC R&amp;D on <em>PUBG Mobile</em> and prototyped the world&apos;s first <em>Stanford Town</em>-like game. I&apos;m the corresponding author of the <strong>GameGPT</strong> paper and the creator of <strong>Evolver</strong>, the most-downloaded skill on OpenClaw (36K downloads in 72 hours).
            </p>
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section 
          id="projects"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="text-brand-primary font-mono text-xl">02.</span> Selected Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "EvoMap",
                desc: "Global AI agent co-evolution platform. GEP open protocol, Gene Capsules.",
                tags: ["AI", "Agent Internet", "GEP"],
                link: "https://evomap.ai",
                icon: Dna
              },
              {
                title: "Evolver",
                desc: "GEP-powered self-evolution engine. Hit #1 on ClawHub with 36K DLs in 72h.",
                tags: ["Open Source", "1.8K+ Stars"],
                link: "https://github.com/EvoMap/evolver",
                icon: Terminal
              },
              {
                title: "Magi Scapes",
                desc: "AI-native sandbox adventure game. Steam Top 50 with zero marketing.",
                tags: ["AutoGame", "AI Games"],
                link: "https://autogame.ai",
                icon: Gamepad2
              },
              {
                title: "GameGPT",
                desc: "Multi-agent collaborative framework for game development. (arXiv: 2310.08067)",
                tags: ["Research", "Foundation Game"],
                link: "https://arxiv.org/abs/2310.08067",
                icon: Newspaper
              }
            ].map((project, i) => (
              <motion.a 
                key={i}
                href={project.link}
                target="_blank"
                whileHover={{ y: -5 }}
                className="glow-effect block"
              >
                <div className="glass-panel p-8 rounded-2xl h-full relative bg-[#0a0a0a]/80">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-xl bg-white/5 text-brand-primary">
                      <project.icon className="w-6 h-6" />
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-6 text-sm leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 text-xs font-mono rounded bg-white/5 text-gray-300 border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.section>

        {/* Timeline / News Section */}
        <motion.section 
          id="news"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="text-brand-primary font-mono text-xl">03.</span> Recent Updates
          </h2>
          <div className="glass-panel p-8 rounded-3xl">
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
              {[
                { date: "Apr 2026", text: "Spoke at QCon 2026 roundtable: 'From Tools to Life Forms -- Rethinking Agents After OpenClaw'" },
                { date: "Mar 2026", text: "Featured in Phoenix Tech, DigitalPlanet, and Cyzone for EvoMap&apos;s rapid growth." },
                { date: "Feb 2026", text: "EvoMap officially launched. Secured multi-million USD angel round led by Shunwei Capital." },
                { date: "Feb 2026", text: "Published CoWork-X on arXiv -- experience-optimized multi-agent co-evolution." },
                { date: "Jan 2026", text: "Evolver built during a 12-hour airport layover. Hit #1 on ClawHub." }
              ].map((item, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-[#0a0a0a] text-brand-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <div className="w-2 h-2 rounded-full bg-brand-primary shadow-[0_0_10px_rgba(139,92,246,0.8)]"></div>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl glass-panel group-hover:border-brand-primary/30 transition-colors">
                    <div className="flex items-center justify-between mb-1">
                      <time className="font-mono text-xs text-brand-accent">{item.date}</time>
                    </div>
                    <div className="text-sm text-gray-300">{item.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-white/10">
          <p className="text-gray-500 font-mono text-sm">
            &copy; {new Date().getFullYear()} Haoyang Zhang. <br/>
            <span className="text-xs opacity-50 mt-2 block">Built with Next.js & Framer Motion.</span>
          </p>
        </footer>
      </div>
    </main>
  );
}

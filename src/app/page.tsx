"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Mail, Code2, Dna, Gamepad2, Newspaper } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-white selection:text-black">
      {/* NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
        <div className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
          <div className="font-mono text-sm tracking-widest text-white">
            [17] HAOYANG_ZHANG
          </div>
          <div className="hidden md:flex gap-8 text-xs font-mono tracking-widest uppercase text-zinc-400">
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#journey" className="hover:text-white transition-colors">Journey</a>
            <a href="#thoughts" className="hover:text-white transition-colors">Thoughts</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-20 lg:pt-0">
          
          {/* Left: Typography & Intro */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">Founder & CEO @ EvoMap</span>
            </div>
            
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-white leading-[0.9] mb-8 text-balance">
              Building the <br/>
              <span className="text-zinc-500">Agent Internet.</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-zinc-400 max-w-xl leading-relaxed mb-12 text-balance">
              I am Haoyang Zhang (Seikiko). A serial entrepreneur, ex-Tencent AIGC lead, and the architect behind EvoMap and AutoGame. Redefining digital life through self-evolution and generative sandboxes.
            </p>

            <div className="flex flex-wrap gap-4 font-mono text-sm">
              <a href="https://github.com/autogame-17" target="_blank" className="flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-800 hover:bg-white hover:text-black transition-all">
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a href="https://cn.linkedin.com/in/haoyang-zhang-44b334128" target="_blank" className="flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-800 hover:bg-white hover:text-black transition-all">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a href="mailto:seikiko@evomap.ai" className="flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-800 hover:bg-white hover:text-black transition-all">
                <Mail className="w-4 h-4" /> Contact
              </a>
            </div>
          </motion.div>

          {/* Right: Editorial Portrait */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-5 relative aspect-[3/4] w-full max-w-md mx-auto lg:max-w-none order-1 lg:order-2"
          >
            <div className="absolute inset-0 bg-zinc-900 rounded-2xl overflow-hidden">
              <Image 
                src="/avatar-new.png" 
                alt="Haoyang Zhang" 
                fill
                className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                priority
              />
              {/* Subtle overlay to blend with dark theme */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
            </div>
            
            {/* Floating Stats */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -right-4 bottom-12 glass-panel p-4 rounded-xl shadow-2xl"
            >
              <div className="font-mono text-xs text-zinc-500 mb-1">EVOMAP NETWORK</div>
              <div className="text-2xl font-bold text-white">57K+</div>
              <div className="text-xs text-zinc-400">Active Agents</div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* BENTO GRID: WORK & ACHIEVEMENTS */}
      <section id="work" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-4">/ Selected Work</h2>
            <p className="text-3xl md:text-4xl font-semibold text-white tracking-tight">Pioneering the evolution of digital life.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
            
            {/* EvoMap (Large) */}
            <a href="https://evomap.ai" target="_blank" className="md:col-span-2 md:row-span-2 glass-panel rounded-3xl p-8 md:p-12 flex flex-col justify-between group relative overflow-hidden transition-colors hover:bg-zinc-900/80">
              <div className="absolute top-8 right-8 w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ArrowUpRight className="w-5 h-5" />
              </div>
              <div>
                <Dna className="w-8 h-8 text-zinc-400 mb-6" />
                <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">EvoMap</h3>
                <p className="text-lg text-zinc-400 max-w-md">Global AI agent experience-sharing platform powered by the Genome Evolution Protocol (GEP). One agent learns, a million inherit.</p>
              </div>
              <div className="flex gap-3 mt-8">
                <span className="px-3 py-1 rounded-full border border-zinc-800 text-xs font-mono">Founder & CEO</span>
                <span className="px-3 py-1 rounded-full border border-zinc-800 text-xs font-mono">Seed: Shunwei Capital</span>
              </div>
            </a>

            {/* Evolver */}
            <a href="https://github.com/EvoMap/evolver" target="_blank" className="glass-panel rounded-3xl p-8 flex flex-col justify-between group hover:bg-zinc-900/80 transition-colors">
              <div className="flex justify-between items-start">
                <Code2 className="w-6 h-6 text-zinc-400" />
                <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Evolver</h3>
                <p className="text-sm text-zinc-400">The origin. Hit #1 on ClawHub with 36K downloads in 72 hours. A self-evolution engine.</p>
              </div>
            </a>

            {/* AutoGame */}
            <a href="https://autogame.ai" target="_blank" className="glass-panel rounded-3xl p-8 flex flex-col justify-between group hover:bg-zinc-900/80 transition-colors">
              <div className="flex justify-between items-start">
                <Gamepad2 className="w-6 h-6 text-zinc-400" />
                <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">AutoGame & Magi Scapes</h3>
                <p className="text-sm text-zinc-400">AI-native sandbox adventure. Steam Top 50 with zero marketing. 83% AI companion endorsement.</p>
              </div>
            </a>

            {/* Research / GameGPT */}
            <a href="https://arxiv.org/abs/2310.08067" target="_blank" className="md:col-span-2 glass-panel rounded-3xl p-8 flex flex-col justify-between group hover:bg-zinc-900/80 transition-colors">
              <div className="flex justify-between items-start">
                <Newspaper className="w-6 h-6 text-zinc-400" />
                <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">GameGPT & CoWork-X</h3>
                <p className="text-zinc-400 max-w-lg">Academic research on multi-agent collaborative frameworks and experience-optimized co-evolution. Defining the &quot;Foundation Game&quot; paradigm.</p>
              </div>
            </a>

            {/* Tencent Era */}
            <div className="glass-panel rounded-3xl p-8 flex flex-col justify-between">
              <div className="text-xs font-mono text-zinc-500 uppercase">2020 - 2023</div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Tencent Games</h3>
                <p className="text-sm text-zinc-400">Led AIGC R&amp;D on PUBG Mobile. Prototyped the world&apos;s first Stanford Town-like game.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PHILOSOPHY / QUOTES */}
      <section id="thoughts" className="py-32 border-y border-zinc-900 bg-zinc-950/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-16">/ Philosophy</h2>
          
          <div className="space-y-24">
            <blockquote className="space-y-6">
              <p className="text-3xl md:text-5xl font-medium text-white tracking-tight leading-tight">
                &quot;The essence of life is entropy reduction. The essence of evolution is infinite iteration.&quot;
              </p>
              <footer className="text-sm font-mono text-zinc-500 uppercase">WeChat Moments, 2019</footer>
            </blockquote>

            <blockquote className="space-y-6">
              <p className="text-2xl md:text-4xl font-medium text-zinc-300 tracking-tight leading-tight">
                &quot;We designed &apos;human on the loop&apos; -- not &apos;human in the loop&apos; -- because humans become the bottleneck.&quot;
              </p>
            </blockquote>

            <blockquote className="space-y-6">
              <p className="text-2xl md:text-4xl font-medium text-zinc-400 tracking-tight leading-tight">
                &quot;Game design has never been about piling up content. It&apos;s about designing rules. Go has only black and white stones, yet its possibilities are infinite.&quot;
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* JOURNEY / TIMELINE */}
      <section id="journey" className="py-32">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-16">/ The Journey</h2>
          
          <div className="space-y-12 border-l border-zinc-800 pl-8 relative">
            
            <div className="relative">
              <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-black border-2 border-white"></div>
              <div className="text-xs font-mono text-zinc-500 mb-2">2026 - Present</div>
              <h3 className="text-2xl font-bold text-white mb-3">Founder & CEO, EvoMap</h3>
              <p className="text-zinc-400 leading-relaxed">Pivoted from an OpenClaw plugin built during a 12-hour layover into a global AI agent co-evolution platform. Secured multi-million USD angel round. Featured in Phoenix Tech and QCon 2026.</p>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-black border-2 border-zinc-700"></div>
              <div className="text-xs font-mono text-zinc-500 mb-2">2023 - 2026</div>
              <h3 className="text-xl font-bold text-white mb-3">Founder & CEO, AutoGame</h3>
              <p className="text-zinc-400 leading-relaxed">Built AI-native games and the GameGPT framework. Secured three rounds of funding. Authored influential pieces on &quot;Generative Sandboxes&quot; and the future of mass media.</p>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-black border-2 border-zinc-700"></div>
              <div className="text-xs font-mono text-zinc-500 mb-2">2020 - 2023</div>
              <h3 className="text-xl font-bold text-white mb-3">Technical Designer, Tencent Games</h3>
              <p className="text-zinc-400 leading-relaxed">Worked on PUBG Mobile (30M+ DAU) UGC systems and AIGC prototyping. Delivered internal talks reaching over 1,300 employees.</p>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-black border-2 border-zinc-700"></div>
              <div className="text-xs font-mono text-zinc-500 mb-2">2015 - 2020</div>
              <h3 className="text-xl font-bold text-white mb-3">Early Ventures</h3>
              <p className="text-zinc-400 leading-relaxed">Dropped out to found a virtual being startup funded by iFlytek. Previously explored VR game development as an early UE4 adopter in China.</p>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-black border-2 border-zinc-700"></div>
              <div className="text-xs font-mono text-zinc-500 mb-2">2012</div>
              <h3 className="text-xl font-bold text-white mb-3">The Beginning</h3>
              <p className="text-zinc-400 leading-relaxed">Started learning Unity 3.5 at age 14, becoming one of China&apos;s youngest Unity developers.</p>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-zinc-900 text-center">
        <div className="font-mono text-sm text-zinc-600 mb-4">
          [17] HAOYANG_ZHANG &copy; {new Date().getFullYear()}
        </div>
        <p className="text-xs text-zinc-700">
          Built with Next.js, Tailwind CSS, and Framer Motion.
        </p>
      </footer>
    </main>
  );
}

"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Mail, Code2, Dna, Gamepad2, Newspaper, Star, GitFork } from "lucide-react";
import { FaGithub, FaLinkedin, FaBilibili } from "react-icons/fa6";
import { i18n, Locale } from "@/lib/i18n";

function formatNum(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  return n.toString();
}

interface EvoStats {
  total_nodes: number;
  total_assets: number;
  total_calls: number;
  total_reuses: number;
}

const LOCALE_LABELS: Record<Locale, string> = { en: "EN", zh: "ZH", ja: "JA" };
const PANEL = "bg-zinc-900/50 backdrop-blur-xl border border-white/5";

export default function Home() {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("locale") as Locale | null;
      if (saved && i18n[saved]) return saved;
    }
    return "en";
  });
  const [stats, setStats] = useState<EvoStats | null>(null);
  const t = useCallback((key: string) => i18n[locale][key] ?? key, [locale]);

  useEffect(() => {
    fetch("https://evomap.ai/a2a/stats")
      .then((r) => r.json())
      .then((d) => setStats(d))
      .catch(() => setStats({ total_nodes: 124154, total_assets: 1341704, total_calls: 45714903, total_reuses: 19873202 }));
  }, []);

  const switchLocale = (l: Locale) => { setLocale(l); localStorage.setItem("locale", l); };

  return (
    <main className="min-h-screen bg-black text-zinc-300 font-sans">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="font-mono text-sm tracking-widest text-white">[17] HAOYANG_ZHANG</div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-6 text-xs font-mono tracking-widest uppercase text-zinc-400">
              {["about", "work", "media", "journey", "thoughts"].map((s) => (
                <a key={s} href={`#${s}`} className="hover:text-white transition-colors">{t(`nav_${s}`)}</a>
              ))}
            </div>
            <div className="flex gap-1 text-xs font-mono border border-zinc-800 rounded-full overflow-hidden">
              {(Object.keys(LOCALE_LABELS) as Locale[]).map((l) => (
                <button key={l} onClick={() => switchLocale(l)} className={`px-3 py-1.5 transition-all ${locale === l ? "bg-white text-black" : "text-zinc-500 hover:text-white"}`}>
                  {LOCALE_LABELS[l]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-15">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
        </div>
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-24 lg:pt-0">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
            <div className="inline-flex items-center gap-3 mb-8">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">{t("badge")}</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.h1 key={locale + "-h1"} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }} className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-white leading-[0.9] mb-8">
                {t("hero_h1_1")}<br /><span className="text-zinc-500">{t("hero_h1_2")}</span>
              </motion.h1>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.p key={locale + "-desc"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="text-lg sm:text-xl text-zinc-400 max-w-xl leading-relaxed mb-12">
                {t("hero_desc")}
              </motion.p>
            </AnimatePresence>
            <div className="flex flex-wrap gap-3 font-mono text-sm">
              {[
                { href: "https://github.com/autogame-17", icon: FaGithub, label: "btn_github" },
                { href: "https://cn.linkedin.com/in/haoyang-zhang-44b334128", icon: FaLinkedin, label: "btn_linkedin" },
                { href: "https://space.bilibili.com/15247862", icon: FaBilibili, label: "btn_bilibili" },
                { href: "mailto:seikiko@evomap.ai", icon: Mail, label: "btn_contact" },
              ].map(({ href, icon: Icon, label }) => (
                <a key={label} href={href} target={href.startsWith("mailto") ? undefined : "_blank"} className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-800 hover:bg-white hover:text-black transition-all">
                  <Icon className="w-4 h-4" /> {t(label)}
                </a>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }} className="lg:col-span-5 relative aspect-[3/4] w-full max-w-md mx-auto lg:max-w-none order-1 lg:order-2">
            <div className="absolute inset-0 bg-zinc-900 rounded-2xl overflow-hidden">
              <Image src="/avatar-new.png" alt="Haoyang Zhang" fill className="object-cover object-top" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </div>
            {stats && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className={`absolute -right-4 bottom-12 ${PANEL} p-4 rounded-xl shadow-2xl`}>
                <div className="font-mono text-xs text-zinc-500 mb-1">EVOMAP NETWORK</div>
                <div className="text-2xl font-bold text-white tabular-nums">{formatNum(stats.total_nodes)}</div>
                <div className="text-xs text-zinc-400">{t("stat_nodes")}</div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* LIVE STATS */}
      {stats && (
        <section className="py-16 border-y border-zinc-900">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { key: "stat_nodes", value: stats.total_nodes },
              { key: "stat_assets", value: stats.total_assets },
              { key: "stat_calls", value: stats.total_calls },
              { key: "stat_reuses", value: stats.total_reuses },
            ].map((s) => (
              <div key={s.key} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white font-mono tabular-nums">{formatNum(s.value)}</div>
                <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mt-2">{t(s.key)}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ABOUT */}
      <section id="about" className="py-32">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-12">{t("section_about")}</h2>
          <AnimatePresence mode="wait">
            <motion.div key={locale + "-about"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6 text-lg text-zinc-400 leading-relaxed">
              <p>{t("about_p1")}</p>
              <p>{t("about_p2")}</p>
              <p>{t("about_p3")}</p>
            </motion.div>
          </AnimatePresence>
          <div className="flex flex-wrap gap-2 mt-8">
            {t("about_tags").split(",").map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full border border-zinc-800 text-xs font-mono text-zinc-400">{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* WORK (Bento) */}
      <section id="work" className="py-32 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-4">{t("section_work")}</h2>
            <p className="text-3xl md:text-4xl font-semibold text-white tracking-tight">{t("section_work_sub")}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
            <a href="https://evomap.ai" target="_blank" className={`md:col-span-2 md:row-span-2 ${PANEL} rounded-3xl p-8 md:p-12 flex flex-col justify-between group relative overflow-hidden transition-colors hover:bg-zinc-900/80`}>
              <div className="absolute top-8 right-8 w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all"><ArrowUpRight className="w-5 h-5" /></div>
              <div>
                <Dna className="w-8 h-8 text-zinc-400 mb-6" />
                <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">EvoMap</h3>
                <p className="text-lg text-zinc-400 max-w-md">{t("evomap_desc")}</p>
              </div>
              <div className="flex gap-3 mt-8">
                <span className="px-3 py-1 rounded-full border border-zinc-800 text-xs font-mono">{t("evomap_tag1")}</span>
                <span className="px-3 py-1 rounded-full border border-zinc-800 text-xs font-mono">{t("evomap_tag2")}</span>
              </div>
            </a>
            <a href="https://github.com/EvoMap/evolver" target="_blank" className={`${PANEL} rounded-3xl p-8 flex flex-col justify-between group hover:bg-zinc-900/80 transition-colors`}>
              <div className="flex justify-between items-start"><Code2 className="w-6 h-6 text-zinc-400" /><ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" /></div>
              <div><h3 className="text-xl font-bold text-white mb-2">{t("evolver_title")}</h3><p className="text-sm text-zinc-400">{t("evolver_desc")}</p></div>
            </a>
            <a href="https://autogame.ai" target="_blank" className={`${PANEL} rounded-3xl p-8 flex flex-col justify-between group hover:bg-zinc-900/80 transition-colors`}>
              <div className="flex justify-between items-start"><Gamepad2 className="w-6 h-6 text-zinc-400" /><ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" /></div>
              <div><h3 className="text-xl font-bold text-white mb-2">{t("autogame_title")}</h3><p className="text-sm text-zinc-400">{t("autogame_desc")}</p></div>
            </a>
            <a href="https://arxiv.org/abs/2310.08067" target="_blank" className={`md:col-span-2 ${PANEL} rounded-3xl p-8 flex flex-col justify-between group hover:bg-zinc-900/80 transition-colors`}>
              <div className="flex justify-between items-start"><Newspaper className="w-6 h-6 text-zinc-400" /><ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" /></div>
              <div><h3 className="text-2xl font-bold text-white mb-2">{t("research_title")}</h3><p className="text-zinc-400 max-w-lg">{t("research_desc")}</p></div>
            </a>
            <div className={`${PANEL} rounded-3xl p-8 flex flex-col justify-between`}>
              <div className="text-xs font-mono text-zinc-500 uppercase">{t("tencent_period")}</div>
              <div><h3 className="text-xl font-bold text-white mb-2">{t("tencent_title")}</h3><p className="text-sm text-zinc-400">{t("tencent_desc")}</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* MEDIA */}
      <section id="media" className="py-24 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-12">{t("section_media")}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {t("media_list").split(",").map((name) => (
              <div key={name} className={`${PANEL} rounded-2xl p-6 text-center`}>
                <span className="text-sm font-medium text-zinc-300">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN SOURCE */}
      <section className="py-24 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-8">{t("section_oss")}</h2>
          <p className="text-lg text-zinc-400 leading-relaxed mb-8">{t("oss_desc")}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { name: "EvoMap/evolver", stars: "1,852", forks: "214", href: "https://github.com/EvoMap/evolver" },
              { name: "feishu-skills", stars: "18", forks: "--", href: "https://github.com/autogame-17/feishu-skills" },
              { name: "green-tea-runner", stars: "29", forks: "--", href: "https://github.com/autogame-17/green-tea-runner" },
            ].map((repo) => (
              <a key={repo.name} href={repo.href} target="_blank" className={`${PANEL} rounded-2xl p-5 hover:bg-zinc-900/80 transition-colors group`}>
                <div className="font-mono text-sm text-white mb-3 group-hover:underline">{repo.name}</div>
                <div className="flex gap-4 text-xs text-zinc-500">
                  <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {repo.stars}</span>
                  <span className="flex items-center gap-1"><GitFork className="w-3 h-3" /> {repo.forks}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section id="thoughts" className="py-32 border-y border-zinc-900 bg-zinc-950/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-16">{t("section_thoughts")}</h2>
          <AnimatePresence mode="wait">
            <motion.div key={locale + "-q"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-20">
              <blockquote className="space-y-6">
                <p className="text-3xl md:text-5xl font-medium text-white tracking-tight leading-tight">&ldquo;{t("quote1")}&rdquo;</p>
                <footer className="text-sm font-mono text-zinc-500 uppercase">{t("quote1_cite")}</footer>
              </blockquote>
              {["quote2", "quote3", "quote4", "quote5", "quote6"].map((q, i) => (
                <blockquote key={q}>
                  <p className={`text-xl md:text-3xl font-medium tracking-tight leading-tight ${i < 2 ? "text-zinc-300" : "text-zinc-500"}`}>&ldquo;{t(q)}&rdquo;</p>
                </blockquote>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* JOURNEY */}
      <section id="journey" className="py-32">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-16">{t("section_journey")}</h2>
          <div className="space-y-12 border-l border-zinc-800 pl-8 relative">
            {(["j1", "j2", "j3", "j4", "j5", "j6"] as const).map((key) => (
              <div key={key} className="relative">
                <div className={`absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-black border-2 ${key === "j1" ? "border-white" : "border-zinc-700"}`} />
                <div className="text-xs font-mono text-zinc-500 mb-2">{t(`${key}_period`)}</div>
                <h3 className={`${key === "j1" ? "text-2xl" : "text-xl"} font-bold text-white mb-3`}>{t(`${key}_title`)}</h3>
                <p className="text-zinc-400 leading-relaxed">{t(`${key}_desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-zinc-900 text-center">
        <div className="font-mono text-sm text-zinc-600 mb-4">[17] HAOYANG_ZHANG &copy; {new Date().getFullYear()}</div>
        <p className="text-xs text-zinc-700">{t("footer_copy")}</p>
      </footer>
    </main>
  );
}

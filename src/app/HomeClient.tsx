"use client";

import { useEffect, useState, useCallback, useSyncExternalStore } from "react";
import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Mail, Code2, Gamepad2, GraduationCap, FlaskConical } from "lucide-react";
import { FaGithub, FaLinkedin, FaBilibili } from "react-icons/fa6";
import { i18n, Locale } from "@/lib/i18n";
import type { EvoStats } from "@/lib/evomap";
import { publications, scholarUrl } from "@/lib/publications";

function formatNum(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  return n.toString();
}

const LOCALE_LABELS: Record<Locale, string> = { en: "EN", zh: "ZH", ja: "JA" };
const PANEL = "bg-zinc-900/50 backdrop-blur-xl border border-white/5";
let currentLocale: Locale = "en";

function subscribeLocale(onChange: () => void) {
  const sync = () => {
    try {
      const saved = localStorage.getItem("locale");
      if (saved === "en" || saved === "zh" || saved === "ja") currentLocale = saved;
    } catch {
      // Language switching remains available when browser storage is disabled.
    }
    onChange();
  };
  sync();
  window.addEventListener("storage", sync);
  window.addEventListener("localechange", sync);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener("localechange", sync);
  };
}

const getLocale = () => currentLocale;
const getServerLocale = (): Locale => "en";

function switchLocale(locale: Locale) {
  currentLocale = locale;
  try {
    localStorage.setItem("locale", locale);
  } catch {
    // Storage is optional; the current tab still keeps the selected language.
  }
  window.dispatchEvent(new Event("localechange"));
}

interface HomeClientProps {
  initialStats: EvoStats;
}

export default function HomeClient({ initialStats }: HomeClientProps) {
  const locale = useSyncExternalStore(subscribeLocale, getLocale, getServerLocale);
  const [portraitYear, setPortraitYear] = useState<2026 | 2021>(2026);
  const [stats, setStats] = useState<EvoStats>(initialStats);
  const t = useCallback((key: string) => i18n[locale][key] ?? key, [locale]);

  useEffect(() => {
    let cancelled = false;
    fetch("https://evomap.ai/a2a/stats")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: EvoStats | null) => {
        if (!cancelled && d && typeof d.total_nodes === "number") setStats(d);
      })
      .catch(() => {
        // CORS or network error: keep build-time stats from initialStats
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : locale;
  }, [locale]);

  return (
    <MotionConfig reducedMotion="user">
    <main className="min-h-screen bg-black text-zinc-300 font-sans">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/85 backdrop-blur-lg" aria-label={t("nav_label")}>
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center gap-4">
          <a href="#top" className="font-mono text-sm tracking-widest text-white">[17]<span className="hidden sm:inline"> HAOYANG_ZHANG</span></a>
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex gap-6 text-xs font-mono tracking-widest uppercase text-zinc-400">
              {["about", "work", "research", "journey", "thoughts"].map((s) => (
                <a key={s} href={`#${s}`} className="hover:text-white transition-colors">{t(`nav_${s}`)}</a>
              ))}
            </div>
            <div className="flex gap-1 text-xs font-mono border border-zinc-800 rounded-full overflow-hidden" role="group" aria-label={t("language_label")}>
              {(Object.keys(LOCALE_LABELS) as Locale[]).map((l) => (
                <button key={l} type="button" aria-pressed={locale === l} aria-label={{ en: "English", zh: "中文", ja: "日本語" }[l]} onClick={() => switchLocale(l)} className={`px-3 min-h-11 transition-colors ${locale === l ? "bg-white text-black" : "text-zinc-400 hover:text-white"}`}>
                  {LOCALE_LABELS[l]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden py-28 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-3 mb-8">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">{t("badge")}</span>
            </div>
            <>
              <motion.h1 key={locale + "-h1"} initial={false} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }} className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-white leading-[0.9] mb-8">
                {t("hero_h1_1")}<br /><span className="text-zinc-500">{t("hero_h1_2")}</span>
              </motion.h1>
            </>
            <>
              <motion.p key={locale + "-desc"} initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="text-lg sm:text-xl text-zinc-400 max-w-xl leading-relaxed mb-12">
                {t("hero_desc")}
              </motion.p>
            </>
            <div className="flex flex-wrap gap-3 font-mono text-sm">
              {[
                { href: scholarUrl, icon: GraduationCap, label: "btn_scholar" },
                { href: "https://github.com/autogame-17", icon: FaGithub, label: "btn_github" },
                { href: "https://cn.linkedin.com/in/haoyang-zhang-44b334128", icon: FaLinkedin, label: "btn_linkedin" },
                { href: "https://space.bilibili.com/15247862", icon: FaBilibili, label: "btn_bilibili" },
                { href: "mailto:seikiko@evomap.ai", icon: Mail, label: "btn_contact" },
              ].map(({ href, icon: Icon, label }) => (
                <a key={label} href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-800 hover:bg-white hover:text-black transition-all">
                  <Icon className="w-4 h-4" /> {t(label)}
                </a>
              ))}
            </div>
          </motion.div>
          <motion.figure initial={false} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }} className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
            <div className="relative aspect-[4/5] bg-zinc-900 rounded-2xl">
              <Image id="portrait" src={portraitYear === 2026 ? "/portrait-2026.jpg" : "/avatar-new.png"} alt={`${t("portrait_alt")} — ${portraitYear}`} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-top rounded-2xl" priority />
              <a href="https://evomap.ai" target="_blank" rel="noopener noreferrer" aria-label={t("network_link")} className="absolute -right-2 bottom-6 bg-zinc-950/90 backdrop-blur-xl border border-white/10 p-4 rounded-xl shadow-2xl group">
                <div className="flex items-center gap-4 mb-2">
                  <Image src="/evomap-logo-white.svg" alt="EvoMap" width={110} height={25} />
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                </div>
                <div className="text-xs text-zinc-400 mb-1">EvoMap Network</div>
                <div className="text-2xl font-bold text-white tabular-nums">{formatNum(stats.total_nodes)}</div>
                <div className="text-xs text-zinc-400">{t("stat_nodes")}</div>
              </a>
            </div>
            <figcaption className="flex items-center justify-between gap-4 pt-4 text-sm text-zinc-400">
              <span aria-live="polite">{t("portrait_label")} · {portraitYear}</span>
              <div className="flex gap-1 rounded-full border border-zinc-800 p-1" role="group" aria-label={t("portrait_select")}>
                {([2026, 2021] as const).map((year) => (
                  <button key={year} type="button" aria-pressed={portraitYear === year} aria-controls="portrait" onClick={() => setPortraitYear(year)} className={`px-4 min-h-10 rounded-full ${portraitYear === year ? "bg-white text-black" : "hover:text-white"}`}>
                    {year}
                  </button>
                ))}
              </div>
            </figcaption>
          </motion.figure>
        </div>
      </section>

      {/* LIVE STATS */}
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

      {/* ABOUT */}
      <section id="about" className="py-32">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-12">{t("section_about")}</h2>
          <>
            <motion.div key={locale + "-about"} initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6 text-lg text-zinc-400 leading-relaxed">
              <p>{t("about_p1")}</p>
              <p>{t("about_p2")}</p>
              <p>{t("about_p3")}</p>
            </motion.div>
          </>
          <div className="flex flex-wrap gap-2 mt-8">
            {t("about_tags").split(",").map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full border border-zinc-800 text-xs font-mono text-zinc-400">{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="py-24 md:py-32 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-4">{t("section_work")}</h2>
            <p className="text-3xl md:text-4xl font-semibold text-white tracking-tight">{t("section_work_sub")}</p>
          </div>
          <a href="https://evomap.ai" target="_blank" rel="noopener noreferrer" className={`${PANEL} rounded-3xl p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-8 group hover:bg-zinc-900/80 transition-colors`}>
            <div className="md:w-1/3 shrink-0">
              <Image src="/evomap-logo-white.svg" alt="EvoMap" width={220} height={50} className="mb-5" />
              <span className="text-sm text-zinc-400">{t("evomap_tag1")}</span>
            </div>
            <p className="text-lg text-zinc-300 leading-relaxed flex-1">{t("evomap_desc")}</p>
            <ArrowUpRight className="w-6 h-6 text-zinc-500 group-hover:text-white shrink-0" />
          </a>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {[
              { id: "evolver", href: "https://github.com/EvoMap/evolver", icon: Code2, honors: ["evolver_rank", "evolver_clawhub"] },
              { id: "autoresearch", href: "https://github.com/EvoMap/AutoResearch", icon: FlaskConical, honors: ["autoresearch_rank", "autoresearch_hf"] },
            ].map(({ id, href, icon: Icon, honors }) => (
              <article key={id} className={`${PANEL} rounded-3xl p-8 md:p-10 flex flex-col`}>
                <div className="flex items-center gap-3 mb-6">
                  <Icon className="w-6 h-6 text-zinc-400" />
                  <h3 className="text-2xl md:text-3xl font-bold text-white">{t(`${id}_title`)}</h3>
                </div>
                <p className="text-zinc-400 leading-relaxed mb-6">{t(`${id}_desc`)}</p>
                <ul className="space-y-2 text-sm text-zinc-200 mb-8">
                  {honors.map((key) => <li key={key} className="border-l-2 border-zinc-600 pl-3">{t(key)}</li>)}
                </ul>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-auto text-sm">
                  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white hover:underline"><FaGithub /> {t("view_project")} <ArrowUpRight className="w-4 h-4" /></a>
                  <a href={id === "evolver" ? "https://trendshift.io/repositories/26015" : "https://github.com/EvoMap/AutoResearch#readme"} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white underline underline-offset-4">{t("project_record")}</a>
                </div>
                {id === "evolver" && (
                  <a href="https://evomap.ai/en/blog/hermes-agent-evolver-similarity-analysis" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-400 hover:text-white underline underline-offset-4 mt-5">{t("hermes_analysis")}</a>
                )}
              </article>
            ))}
            <a href="https://autogame.ai" target="_blank" rel="noopener noreferrer" className={`${PANEL} rounded-3xl p-8 group hover:bg-zinc-900/80 transition-colors`}>
              <div className="flex justify-between items-start mb-6"><Gamepad2 className="w-6 h-6 text-zinc-400" /><ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white" /></div>
              <h3 className="text-xl font-bold text-white mb-3">{t("autogame_title")}</h3>
              <p className="text-zinc-400 leading-relaxed">{t("autogame_desc")}</p>
            </a>
            <div className={`${PANEL} rounded-3xl p-8`}>
              <div className="text-sm font-mono text-zinc-500 mb-6">{t("tencent_period")}</div>
              <h3 className="text-xl font-bold text-white mb-3">{t("tencent_title")}</h3>
              <p className="text-zinc-400 leading-relaxed">{t("tencent_desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="py-24 md:py-32 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-wrap items-start justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-4">{t("section_research")}</h2>
              <p className="text-lg text-zinc-400 leading-relaxed">{t("research_intro")}</p>
            </div>
            <a href={scholarUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-zinc-700 px-5 py-3 rounded-full text-sm text-white hover:bg-white hover:text-black transition-colors"><GraduationCap className="w-5 h-5" /> Google Scholar <ArrowUpRight className="w-4 h-4" /></a>
          </div>
          <div className="divide-y divide-zinc-800">
            {publications.map((paper) => (
              <article key={paper.id} className="py-8 first:pt-0 grid grid-cols-1 md:grid-cols-[72px_1fr] gap-3 md:gap-8">
                <div className="font-mono text-sm text-zinc-500 pt-1">{paper.year}</div>
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-white leading-snug mb-3"><a href={`https://arxiv.org/abs/${paper.arxiv}`} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">{paper.title}</a></h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-4">{paper.authors.split("Haoyang Zhang").map((part, index) => <span key={index}>{index > 0 && <strong className="text-zinc-200 font-medium">Haoyang Zhang</strong>}{part}</span>)}</p>
                  <p className="text-zinc-300 leading-relaxed mb-5">{t(`paper_${paper.id}`)}</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
                    <a href={`https://arxiv.org/abs/${paper.arxiv}`} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4 hover:text-zinc-300">arXiv:{paper.arxiv}</a>
                    <a href={`https://arxiv.org/pdf/${paper.arxiv}`} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white underline underline-offset-4">PDF</a>
                    {"code" in paper && <a href={paper.code} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white underline underline-offset-4">{t("paper_code")}</a>}
                    {"huggingface" in paper && <a href={paper.huggingface} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white underline underline-offset-4">Hugging Face</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN SOURCE */}
      <section className="py-24 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-8">{t("section_oss")}</h2>
          <p className="text-lg text-zinc-400 leading-relaxed mb-8">{t("oss_desc")}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: "feishu-skills", description: "oss_feishu", href: "https://github.com/autogame-17/feishu-skills" },
              { name: "green-tea-runner", description: "oss_runner", href: "https://github.com/autogame-17/green-tea-runner" },
            ].map((repo) => (
              <a key={repo.name} href={repo.href} target="_blank" rel="noopener noreferrer" className={`${PANEL} rounded-2xl p-5 hover:bg-zinc-900/80 transition-colors group`}>
                <div className="font-mono text-sm text-white mb-3 group-hover:underline">{repo.name}</div>
                <p className="text-sm text-zinc-400">{t(repo.description)}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section id="thoughts" className="py-32 border-y border-zinc-900 bg-zinc-950/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-sm font-mono tracking-widest text-zinc-500 uppercase mb-12">{t("section_thoughts")}</h2>
          <article className="text-left border border-zinc-800 rounded-3xl p-8 md:p-10 mb-20">
            <p className="text-sm text-zinc-400 mb-4">{t("featured_essay")} · <time dateTime="2026-07-29">2026-07-29</time></p>
            <h3 className="text-2xl md:text-4xl font-semibold text-white mb-5">{t("collective_title")}</h3>
            <p className="text-lg text-zinc-400 leading-relaxed mb-6">{t("collective_desc")}</p>
            <a href={`https://evomap.ai/${locale}/blog/toward-collective-superintelligence`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white underline underline-offset-4 hover:text-zinc-300">{t("read_essay")} <ArrowUpRight className="w-4 h-4" /></a>
          </article>
          <>
            <motion.div key={locale + "-q"} initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-20">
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
          </>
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
    </MotionConfig>
  );
}

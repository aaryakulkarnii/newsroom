"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp, TrendingDown, Star, Clock, Bookmark, Share2,
  ChevronRight, Filter, RefreshCw, User, BarChart2, Briefcase,
  GraduationCap, Loader2, Sparkles,
} from "lucide-react";
import { MOCK_NEWS, MOCK_PROFILE, CATEGORIES, cn } from "@/lib/utils";

const PERSONAS = [
  { id: "investor", label: "Mutual Fund Investor", icon: TrendingUp,    color: "#E8B84B", interests: ["Equity Markets", "SIP", "Large Cap", "Gold ETF"] },
  { id: "founder",  label: "Startup Founder",      icon: Briefcase,     color: "#00C896", interests: ["Startups", "Funding", "Policy", "Tech"] },
  { id: "student",  label: "Business Student",     icon: GraduationCap, color: "#3B82F6", interests: ["Economy", "Policy", "Global Markets", "Explainers"] },
  { id: "analyst",  label: "Market Analyst",       icon: BarChart2,     color: "#E83B3B", interests: ["Technical Analysis", "FII/DII", "Derivatives", "Macro"] },
];

export default function MyETPage() {
  const [persona,         setPersona]         = useState("investor");
  const [activeCategory,  setActiveCategory]  = useState("all");
  const [saved,           setSaved]           = useState<string[]>([]);
  const [aiSignal,        setAiSignal]        = useState<string | null>(null);
  const [loadingSignal,   setLoadingSignal]   = useState(false);

  const filtered       = MOCK_NEWS.filter(n => activeCategory === "all" || n.category === activeCategory);
  const currentPersona = PERSONAS.find(p => p.id === persona)!;

  const fetchSignal = async (p: typeof PERSONAS[0]) => {
    setLoadingSignal(true);
    setAiSignal(null);
    try {
      const res  = await fetch("/api/news", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ persona: p.label, interests: p.interests }),
      });
      const data = await res.json();
      setAiSignal(data.insight ?? null);
    } catch {
      setAiSignal(null);
    }
    setLoadingSignal(false);
  };

  useEffect(() => { fetchSignal(currentPersona); }, [persona]); // eslint-disable-line

  const toggleSave = (id: string) =>
    setSaved(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  return (
    <div className="min-h-screen pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center">
                <User size={11} className="text-gold" />
              </div>
              <span className="text-pearl/40 text-xs">Good morning, {MOCK_PROFILE.name}</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-pearl">
              Your <span className="text-gradient-gold">Newsroom</span>
            </h1>
            <p className="text-pearl/40 text-sm mt-1">
              Curated for your {currentPersona.label.toLowerCase()} profile
            </p>
          </div>
          <button
            onClick={() => fetchSignal(currentPersona)}
            className="flex items-center gap-2 glass px-4 py-2 rounded-lg text-pearl/60 hover:text-pearl text-sm transition-colors"
          >
            <RefreshCw size={12} /> Refresh feed
          </button>
        </div>

        {/* ── Persona selector ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {PERSONAS.map(({ id, label, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => setPersona(id)}
              className="flex items-center gap-2 p-3 rounded-xl border transition-all duration-200 text-left"
              style={
                persona === id
                  ? { borderColor: color, background: `${color}10`, color }
                  : { border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.03)", color: "rgba(240,237,232,0.5)" }
              }
            >
              <Icon size={14} style={{ color: persona === id ? color : undefined }} />
              <span className="text-xs font-medium leading-tight">{label}</span>
            </button>
          ))}
        </div>

        {/* ── AI signal bar ── */}
        <div className="glass-gold rounded-xl p-4 mb-8 min-h-[72px] flex items-start gap-3">
          <div className="w-7 h-7 bg-gold/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
            {loadingSignal
              ? <Loader2 size={13} className="text-gold animate-spin" />
              : <Sparkles size={13} className="text-gold" />
            }
          </div>
          <div className="flex-1">
            <p className="text-gold text-xs font-semibold mb-1">
              Today&apos;s Signal · {currentPersona.label}
            </p>
            {loadingSignal ? (
              <div className="space-y-1.5">
                <div className="h-3 shimmer rounded w-3/4" />
                <div className="h-3 shimmer rounded w-1/2" />
              </div>
            ) : aiSignal ? (
              <p className="text-pearl/70 text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: aiSignal.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }}
              />
            ) : (
              <p className="text-pearl/40 text-sm">
                Add your Groq API key to .env.local to enable AI-powered market signals.
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-8">

          {/* ── Main feed ── */}
          <div className="flex-1 min-w-0">

            {/* Category filter */}
            <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 hide-scrollbar">
              <Filter size={12} className="text-pearl/30 flex-shrink-0" />
              {[{ id: "all", label: "All", color: "#F0EDE8" }, ...CATEGORIES].map(({ id, label, color }) => (
                <button
                  key={id}
                  onClick={() => setActiveCategory(id)}
                  className="flex-shrink-0 pill transition-all"
                  style={
                    activeCategory === id
                      ? { background: `${color}20`, color, border: `1px solid ${color}40` }
                      : { background: "rgba(255,255,255,0.04)", color: "rgba(240,237,232,0.4)" }
                  }
                >
                  {label}
                </button>
              ))}
            </div>

            {/* News cards */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {filtered.map((item, i) => {
                  const cat     = CATEGORIES.find(c => c.id === item.category);
                  const isSaved = saved.includes(item.id);
                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="glass rounded-xl p-5 card-hover cursor-pointer group"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">

                          {/* Meta */}
                          <div className="flex items-center gap-3 mb-3 flex-wrap">
                            <span
                              className="pill"
                              style={{ background: `${cat?.color}15`, color: cat?.color }}
                            >
                              {cat?.label}
                            </span>
                            {item.impact === "high" && (
                              <span className="pill bg-scarlet/10 text-scarlet">High Impact</span>
                            )}
                            <span className="text-pearl/30 text-[10px] flex items-center gap-1">
                              <Clock size={9} /> {item.time}
                            </span>
                          </div>

                          <h2 className="font-display text-base sm:text-lg font-bold text-pearl mb-2 leading-snug group-hover:text-gold transition-colors">
                            {item.title}
                          </h2>
                          <p className="text-pearl/50 text-sm leading-relaxed mb-3">{item.summary}</p>

                          <div className="flex items-center gap-3 flex-wrap">
                            <span className="text-pearl/30 text-xs flex items-center gap-1">
                              <Clock size={9} /> {item.readTime}
                            </span>
                            <div className="flex gap-1">
                              {item.tags.map(t => (
                                <span key={t} className="text-[10px] text-pearl/30 bg-white/5 px-2 py-0.5 rounded">
                                  #{t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Relevance + actions */}
                        <div className="flex-shrink-0 flex flex-col items-end gap-3">
                          <div className="text-center">
                            <div className="text-gold font-bold text-lg font-mono">{item.relevance}%</div>
                            <div className="text-pearl/30 text-[9px] uppercase tracking-wide">Relevant</div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={e => { e.stopPropagation(); toggleSave(item.id); }}
                              className="w-7 h-7 flex items-center justify-center rounded-lg glass hover:bg-gold/10 transition-colors"
                              aria-label="Bookmark"
                            >
                              <Bookmark size={11} className={isSaved ? "text-gold fill-gold" : "text-pearl/30"} />
                            </button>
                            <button
                              onClick={e => e.stopPropagation()}
                              className="w-7 h-7 flex items-center justify-center rounded-lg glass hover:bg-white/10 transition-colors"
                              aria-label="Share"
                            >
                              <Share2 size={11} className="text-pearl/30" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Sidebar ── */}
          <aside className="hidden lg:block w-72 flex-shrink-0 space-y-5">

            {/* Watchlist */}
            <div className="glass rounded-xl p-4">
              <h3 className="text-pearl/60 text-xs uppercase tracking-widest mb-4">Your Watchlist</h3>
              {[
                { name: "HDFC Bank",    change: "+2.3%", up: true  },
                { name: "Reliance",     change: "-0.4%", up: false },
                { name: "Infosys",      change: "+2.1%", up: true  },
                { name: "TCS",          change: "+1.8%", up: true  },
                { name: "Bajaj Finance",change: "+0.9%", up: true  },
              ].map(stock => (
                <div key={stock.name} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                  <span className="text-pearl/80 text-sm">{stock.name}</span>
                  <span className={`text-xs font-mono font-semibold flex items-center gap-1 ${stock.up ? "text-jade" : "text-scarlet"}`}>
                    {stock.up
                      ? <TrendingUp  size={10} />
                      : <TrendingDown size={10} />
                    }
                    {stock.change}
                  </span>
                </div>
              ))}
            </div>

            {/* Trending topics */}
            <div className="glass rounded-xl p-4">
              <h3 className="text-pearl/60 text-xs uppercase tracking-widest mb-4">Trending Now</h3>
              {[
                "Union Budget 2025",
                "RBI Policy Decision",
                "Adani-Hindenburg",
                "Paytm Crisis",
                "Jio Financial IPO",
              ].map((topic, i) => (
                <div key={topic} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0 cursor-pointer hover:text-gold transition-colors group">
                  <span className="text-pearl/20 font-mono text-xs w-4">{i + 1}</span>
                  <span className="text-pearl/70 text-sm group-hover:text-gold transition-colors">{topic}</span>
                  <ChevronRight size={10} className="text-pearl/20 ml-auto" />
                </div>
              ))}
            </div>

            {/* Saved articles */}
            {saved.length > 0 && (
              <div className="glass-gold rounded-xl p-4">
                <h3 className="text-gold text-xs uppercase tracking-widest mb-2">
                  Saved ({saved.length})
                </h3>
                {MOCK_NEWS.filter(n => saved.includes(n.id)).map(n => (
                  <p key={n.id} className="text-pearl/60 text-xs py-1.5 border-b border-white/5 last:border-0 truncate">
                    {n.title}
                  </p>
                ))}
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe2, Loader2, ArrowRight, Volume2, Info, AlertCircle } from "lucide-react";
import { MOCK_TRANSLATIONS, type VernacularResult } from "@/lib/utils";

const LANGUAGES = [
  { id: "hi", label: "हिंदी",   name: "Hindi",   region: "North India",        flag: "🇮🇳" },
  { id: "ta", label: "தமிழ்",  name: "Tamil",   region: "Tamil Nadu",          flag: "🌅" },
  { id: "te", label: "తెలుగు", name: "Telugu",  region: "Andhra / Telangana",  flag: "🌊" },
  { id: "bn", label: "বাংলা",  name: "Bengali", region: "West Bengal",         flag: "🌸" },
];

const SAMPLE_ARTICLE = `The Reserve Bank of India's Monetary Policy Committee held the repo rate at 6.5% on Wednesday, shifting its stance to 'neutral' — signaling that rate cuts could come as early as December 2024. Governor Shaktikanta Das said inflation is trending toward the 4% target, with food prices stabilizing after the kharif harvest. Markets responded positively, with the Sensex gaining 400 points and the 10-year bond yield falling 5 basis points.`;

export default function VernacularPage() {
  const [lang,    setLang]    = useState("hi");
  const [article, setArticle] = useState(SAMPLE_ARTICLE);
  const [result,  setResult]  = useState<VernacularResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  const currentLang = LANGUAGES.find(l => l.id === lang)!;

  const translate = async () => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const res  = await fetch("/api/translate", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ text: article, targetLang: lang }),
      });
      const data = await res.json();
      if (data.result) {
        setResult(data.result);
      } else {
        setError(data.error ?? "Translation failed. Showing sample output.");
        setResult(MOCK_TRANSLATIONS[lang]);
      }
    } catch {
      setError("Network error. Showing sample translation.");
      setResult(MOCK_TRANSLATIONS[lang]);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Globe2 size={16} className="text-purple-400" />
            <span className="text-pearl/40 text-xs uppercase tracking-widest">Vernacular Engine</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-pearl">
            Business News in <span className="text-purple-400">Your Language</span>
          </h1>
          <p className="text-pearl/40 text-sm mt-1">
            Not literal translation — culturally intelligent adaptation with local context and examples.
          </p>
        </div>

        {/* Language selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {LANGUAGES.map(({ id, label, name, region, flag }) => (
            <button
              key={id}
              onClick={() => { setLang(id); setResult(null); setError(null); }}
              className={`text-left p-4 rounded-xl border transition-all ${
                lang === id
                  ? "border-purple-400/40 bg-purple-400/5"
                  : "glass border-transparent hover:border-white/10"
              }`}
            >
              <div className="text-2xl mb-2">{flag}</div>
              <div className={`text-lg font-bold mb-0.5 ${lang === id ? "text-purple-400" : "text-pearl/70"}`}>
                {label}
              </div>
              <div className="text-pearl/40 text-xs">{name} · {region}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Input */}
          <div>
            <label className="text-pearl/40 text-xs uppercase tracking-widest block mb-3">
              English Article
            </label>
            <div className="glass rounded-xl overflow-hidden">
              <textarea
                value={article}
                onChange={e => setArticle(e.target.value)}
                rows={12}
                className="w-full bg-transparent p-5 text-pearl/70 text-sm leading-relaxed focus:outline-none resize-none"
                placeholder="Paste English business news here..."
              />
            </div>
            <button
              onClick={translate}
              disabled={loading || !article.trim()}
              className="mt-4 w-full flex items-center justify-center gap-2 bg-purple-500 text-white py-3 rounded-xl font-semibold hover:bg-purple-400 transition-colors disabled:opacity-40"
            >
              {loading
                ? <><Loader2 size={14} className="animate-spin" /> Adapting content...</>
                : <><Globe2 size={14} /> Translate to {currentLang.name} <ArrowRight size={12} /></>
              }
            </button>
            <p className="mt-2 text-center text-pearl/20 text-[11px]">
              Uses Groq AI (free) · Sample output shown without API key
            </p>
          </div>

          {/* Output */}
          <div>
            <label className="text-pearl/40 text-xs uppercase tracking-widest block mb-3">
              {currentLang.label} · {currentLang.name} · {currentLang.region}
            </label>

            <AnimatePresence mode="wait">

              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="glass rounded-xl p-10 flex flex-col items-center justify-center min-h-[360px] gap-5"
                >
                  <Globe2 size={36} className="text-purple-400 animate-pulse" />
                  <p className="text-pearl/40 text-sm">Culturally adapting content...</p>
                  <div className="flex items-center gap-2 text-xs text-pearl/20">
                    <span>Translating</span>
                    <ArrowRight size={10} />
                    <span>Localising</span>
                    <ArrowRight size={10} />
                    <span>Contextualising</span>
                  </div>
                </motion.div>
              )}

              {!loading && !result && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="glass rounded-xl p-10 flex flex-col items-center justify-center min-h-[360px] gap-3 text-center"
                >
                  <Globe2 size={40} className="text-pearl/10" />
                  <p className="text-pearl/30 text-sm">Translation will appear here</p>
                  <p className="text-pearl/20 text-xs">Culturally adapted, not literally translated</p>
                </motion.div>
              )}

              {result && !loading && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {/* Error notice */}
                  {error && (
                    <div className="flex items-center gap-2 p-3 glass rounded-lg border border-gold/20">
                      <AlertCircle size={12} className="text-gold flex-shrink-0" />
                      <p className="text-gold text-xs">{error}</p>
                    </div>
                  )}

                  {/* Translated article */}
                  <div className="glass rounded-xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-purple-400 text-xs font-semibold uppercase tracking-wide">
                        Translated Article
                      </span>
                      <button className="text-pearl/30 hover:text-pearl/60 flex items-center gap-1 text-xs transition-colors">
                        <Volume2 size={11} /> Listen
                      </button>
                    </div>
                    <p className="text-pearl/80 text-sm leading-loose whitespace-pre-line">
                      {result.text}
                    </p>
                  </div>

                  {/* Local context */}
                  <div className="glass rounded-xl p-4 border-l-2 border-purple-400/30">
                    <div className="flex items-start gap-2">
                      <Info size={13} className="text-purple-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-purple-400 text-xs font-semibold mb-1">Local Context</p>
                        <p className="text-pearl/60 text-sm leading-relaxed">{result.context}</p>
                      </div>
                    </div>
                  </div>

                  {/* Local example */}
                  <div className="glass-gold rounded-xl p-4">
                    <p className="text-gold text-xs font-semibold mb-1.5">📊 Real Example for You</p>
                    <p className="text-pearl/70 text-sm leading-relaxed">{result.localExample}</p>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Video, Loader2, Play, Download, Copy, Check,
  Wand2, Volume2, BarChart, Clock, ChevronRight, AlertCircle,
} from "lucide-react";
import { MOCK_VIDEO_SCRIPT, type VideoScript } from "@/lib/utils";

const SAMPLE_ARTICLE = `Sensex surges 800 points as FII inflows return; Nifty eyes 24,500

Foreign institutional investors pumped ₹4,200 crore into Indian equities on Wednesday, pushing benchmark indices to a three-week high. The BSE Sensex closed at 80,845, up 800 points (1.0%), while the Nifty 50 settled at 24,460, up 243 points.

Banking and financial services led the rally, with HDFC Bank rising 2.3%, ICICI Bank up 1.9%, and Kotak Mahindra Bank gaining 1.5%. IT stocks also participated, with Infosys and TCS up 2.1% and 1.8% respectively.

Analysts attribute the rally to improved global risk sentiment following the Fed's dovish pivot signals and easing oil prices. "FIIs are returning to EMs as the dollar weakens," noted Pramod Gubbi of Marcellus Investment Managers.

The rupee strengthened 15 paise to 83.42 against the dollar, further supporting the inflow narrative. Technical analysts see Nifty targeting 24,800 in the near term if this level holds.`;

const DURATIONS = ["60", "90", "120"] as const;
type Duration = typeof DURATIONS[number];

export default function VideoStudioPage() {
  const [article,        setArticle]        = useState(SAMPLE_ARTICLE);
  const [script,         setScript]         = useState<VideoScript | null>(null);
  const [loading,        setLoading]        = useState(false);
  const [copied,         setCopied]         = useState(false);
  const [activeSegment,  setActiveSegment]  = useState<number | null>(null);
  const [duration,       setDuration]       = useState<Duration>("90");
  const [errorMsg,       setErrorMsg]       = useState<string | null>(null);

  const generateVideo = async () => {
    setLoading(true);
    setScript(null);
    setErrorMsg(null);
    try {
      const res  = await fetch("/api/video", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ article, duration }),
      });
      const data = await res.json();
      if (data.script) {
        setScript(data.script);
      } else {
        setErrorMsg(data.error ?? "Using sample script.");
        setScript(MOCK_VIDEO_SCRIPT);
      }
    } catch {
      setErrorMsg("Network error. Showing sample script.");
      setScript(MOCK_VIDEO_SCRIPT);
    }
    setLoading(false);
  };

  const copyScript = () => {
    if (!script) return;
    const text = script.segments.map(s => `[${s.time}]\n${s.text}\nVISUAL: ${s.visual}`).join("\n\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadScript = () => {
    if (!script) return;
    const text = [
      `TITLE: ${script.title}`,
      `DURATION: ${script.duration}`,
      `TAGS: ${script.tags.join(", ")}`,
      "",
      "--- SCRIPT ---",
      "",
      ...script.segments.map(s => `[${s.time}]\nNARRATION: ${s.text}\nVISUAL: ${s.visual}`),
    ].join("\n\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url; a.download = "et-video-script.txt"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Video size={16} className="text-azure" />
            <span className="text-pearl/40 text-xs uppercase tracking-widest">AI Video Studio</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-pearl">
            Article → <span className="text-azure">Broadcast</span>
          </h1>
          <p className="text-pearl/40 text-sm mt-1">
            Paste any ET article. Generate a broadcast-quality video script with narration, visuals &amp; overlays.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Input panel */}
          <div>
            <div className="glass rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <div className="w-2 h-2 rounded-full bg-scarlet" />
                <div className="w-2 h-2 rounded-full bg-gold" />
                <div className="w-2 h-2 rounded-full bg-jade" />
                <span className="text-pearl/30 text-xs ml-2">Paste article here</span>
              </div>
              <textarea
                value={article}
                onChange={e => setArticle(e.target.value)}
                rows={16}
                className="w-full bg-transparent p-5 text-pearl/70 text-sm leading-relaxed focus:outline-none resize-none"
                placeholder="Paste any Economic Times article..."
              />
            </div>

            {/* Duration selector */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              {DURATIONS.map(d => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-medium transition-all ${
                    duration === d ? "glass-gold text-gold" : "glass text-pearl/40 hover:text-pearl/70"
                  }`}
                >
                  <Clock size={11} /> {d}s
                </button>
              ))}
            </div>

            <button
              onClick={generateVideo}
              disabled={loading || !article.trim()}
              className="mt-3 w-full flex items-center justify-center gap-2 bg-azure text-white py-3 rounded-xl font-semibold hover:bg-azure-light transition-colors disabled:opacity-40"
            >
              {loading
                ? <><Loader2 size={14} className="animate-spin" /> Generating script...</>
                : <><Wand2 size={14} /> Generate {duration}s Video Script</>
              }
            </button>

            <p className="mt-2 text-center text-pearl/20 text-[11px]">
              Uses Groq AI (free) · Works offline with sample script
            </p>
          </div>

          {/* Output panel */}
          <div>
            <AnimatePresence mode="wait">

              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="glass rounded-xl p-10 flex flex-col items-center justify-center min-h-[480px] gap-5"
                >
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full bg-azure/10 ping-slow" />
                    <div className="w-16 h-16 rounded-full bg-azure/20 flex items-center justify-center">
                      <Video size={24} className="text-azure animate-pulse" />
                    </div>
                  </div>
                  <p className="text-pearl/50 text-sm">Synthesizing broadcast script...</p>
                  <div className="flex gap-2">
                    {["Analysing", "Scripting", "Visualising"].map(step => (
                      <span key={step} className="text-xs text-pearl/30 bg-white/5 px-2 py-1 rounded">{step}</span>
                    ))}
                  </div>
                </motion.div>
              )}

              {!loading && !script && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="glass rounded-xl p-10 flex flex-col items-center justify-center min-h-[480px] gap-3"
                >
                  <Video size={40} className="text-pearl/10" />
                  <p className="text-pearl/30 text-sm">Your video script will appear here</p>
                  <p className="text-pearl/20 text-xs">Paste an article and click Generate</p>
                </motion.div>
              )}

              {script && !loading && (
                <motion.div
                  key="script"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-xl overflow-hidden"
                >
                  {/* Error banner */}
                  {errorMsg && (
                    <div className="flex items-center gap-2 px-4 py-2 bg-gold/10 border-b border-gold/20">
                      <AlertCircle size={12} className="text-gold flex-shrink-0" />
                      <p className="text-gold text-xs">{errorMsg}</p>
                    </div>
                  )}

                  {/* Script header */}
                  <div className="bg-gradient-to-r from-azure/20 to-transparent px-5 py-4 border-b border-white/5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <h3 className="font-display font-bold text-pearl text-base leading-snug">{script.title}</h3>
                        <div className="flex items-center gap-3 mt-2 flex-wrap">
                          <span className="text-azure text-xs flex items-center gap-1"><Clock size={10} /> {script.duration}</span>
                          <span className="text-pearl/30 text-xs flex items-center gap-1"><Volume2 size={10} /> AI Narration</span>
                          <span className="text-pearl/30 text-xs flex items-center gap-1"><BarChart size={10} /> Data Overlays</span>
                        </div>
                      </div>
                      <div className="text-3xl flex-shrink-0">{script.thumbnail}</div>
                    </div>
                    <div className="flex gap-1.5 mt-3 flex-wrap">
                      {script.tags.map(t => (
                        <span key={t} className="pill bg-azure/10 text-azure">{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* Segments */}
                  <div className="p-4 space-y-2 max-h-[380px] overflow-y-auto">
                    {script.segments.map((seg, i) => (
                      <div
                        key={i}
                        onClick={() => setActiveSegment(activeSegment === i ? null : i)}
                        className={`rounded-lg p-3 cursor-pointer transition-all ${activeSegment === i ? "glass-gold" : "glass hover:bg-white/5"}`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-[10px] text-azure bg-azure/10 px-2 py-0.5 rounded">{seg.time}</span>
                          <ChevronRight size={10} className={`text-pearl/30 transition-transform ${activeSegment === i ? "rotate-90" : ""}`} />
                        </div>
                        <p className="text-pearl/80 text-sm leading-relaxed">{seg.text}</p>
                        <AnimatePresence>
                          {activeSegment === i && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 pt-2 border-t border-gold/20 overflow-hidden"
                            >
                              <p className="text-gold/70 text-xs leading-relaxed">🎬 {seg.visual}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="px-4 pb-4 flex gap-2">
                    <button onClick={copyScript} className="flex-1 flex items-center justify-center gap-2 glass py-2.5 rounded-lg text-xs text-pearl/60 hover:text-pearl transition-colors">
                      {copied ? <><Check size={12} className="text-jade" /> Copied!</> : <><Copy size={12} /> Copy Script</>}
                    </button>
                    <button onClick={downloadScript} className="flex-1 flex items-center justify-center gap-2 glass py-2.5 rounded-lg text-xs text-azure hover:bg-azure/10 transition-colors">
                      <Download size={12} /> Download
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 bg-azure/20 py-2.5 rounded-lg text-xs text-azure hover:bg-azure/30 transition-colors">
                      <Play size={12} /> Preview
                    </button>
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

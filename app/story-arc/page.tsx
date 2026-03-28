"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitBranch, TrendingUp, TrendingDown, Eye,
  ChevronRight, AlertCircle, Loader2, Sparkles,
} from "lucide-react";
import {
  STORY_TIMELINE, STORY_PLAYERS, STORY_CONTRARIAN,
} from "@/lib/utils";

const STORIES = [
  { id: "rbi-policy",   label: "RBI Monetary Policy Cycle", status: "ongoing",  count: 32 },
  { id: "budget-2025",  label: "Union Budget 2025",          status: "upcoming", count: 18 },
  { id: "adani-saga",   label: "Adani Group Controversy",    status: "ongoing",  count: 87 },
  { id: "paytm",        label: "Paytm RBI Crisis & Recovery",status: "resolved", count: 43 },
];

type Tab = "timeline" | "players" | "contrarian" | "predictions";

interface Prediction {
  timeframe:   string;
  headline:    string;
  reasoning:   string;
  probability: string;
}
interface PredictionsResult {
  predictions:  Prediction[];
  keyTrigger:   string;
  analystTake:  string;
}

export default function StoryArcPage() {
  const [activeStory,  setActiveStory]  = useState("rbi-policy");
  const [activeTab,    setActiveTab]    = useState<Tab>("timeline");
  const [predictions,  setPredictions]  = useState<PredictionsResult | null>(null);
  const [loadingPred,  setLoadingPred]  = useState(false);
  const [predError,    setPredError]    = useState<string | null>(null);

  const story = STORIES.find(s => s.id === activeStory)!;

  const fetchPredictions = async () => {
    setLoadingPred(true);
    setPredictions(null);
    setPredError(null);
    try {
      const res  = await fetch("/api/story", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ storyId: activeStory, storyLabel: story.label }),
      });
      const data = await res.json();
      if (data.predictions) {
        setPredictions(data);
      } else {
        setPredError(data.error ?? "Add GROQ_API_KEY to enable AI predictions.");
      }
    } catch {
      setPredError("Network error. Please try again.");
    }
    setLoadingPred(false);
  };

  const probColor = (p: string) =>
    p === "High" ? "text-jade bg-jade/10" : p === "Medium" ? "text-gold bg-gold/10" : "text-pearl/40 bg-pearl/10";

  return (
    <div className="min-h-screen pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <GitBranch size={16} className="text-jade" />
            <span className="text-pearl/40 text-xs uppercase tracking-widest">Story Arc Tracker</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-pearl">
            Visual <span className="text-jade">Narrative Intelligence</span>
          </h1>
          <p className="text-pearl/40 text-sm mt-1">
            Follow any ongoing story. AI builds the complete picture — timeline, players, sentiment, predictions.
          </p>
        </div>

        {/* Story selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {STORIES.map(({ id, label, status, count }) => (
            <button
              key={id}
              onClick={() => { setActiveStory(id); setPredictions(null); setPredError(null); }}
              className={`text-left p-4 rounded-xl border transition-all ${
                activeStory === id
                  ? "border-jade/40 bg-jade/5"
                  : "glass border-transparent hover:border-white/10"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`pill ${
                  status === "ongoing"  ? "bg-jade/10 text-jade"     :
                  status === "resolved" ? "bg-pearl/10 text-pearl/40" :
                                         "bg-gold/10 text-gold"
                }`}>
                  {status}
                </span>
                <span className="text-pearl/30 text-xs font-mono">{count} art.</span>
              </div>
              <p className="text-pearl/80 text-sm font-medium leading-snug">{label}</p>
            </button>
          ))}
        </div>

        {/* Sentiment overview */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Bullish Articles", value: "58%", icon: TrendingUp,  color: "text-jade",   bg: "bg-jade/10"   },
            { label: "Neutral Coverage", value: "27%", icon: Eye,         color: "text-azure",  bg: "bg-azure/10"  },
            { label: "Bearish / Critical",value: "15%", icon: TrendingDown,color: "text-scarlet",bg: "bg-scarlet/10"},
          ].map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="glass rounded-xl p-4 text-center">
              <div className={`w-8 h-8 ${bg} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                <Icon size={14} className={color} />
              </div>
              <div className={`text-2xl font-bold font-mono ${color}`}>{value}</div>
              <div className="text-pearl/40 text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 glass rounded-xl p-1 w-fit overflow-x-auto">
          {(["timeline", "players", "contrarian", "predictions"] as Tab[]).map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); if (tab === "predictions" && !predictions && !loadingPred) fetchPredictions(); }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize whitespace-nowrap ${
                activeTab === tab ? "bg-jade/20 text-jade" : "text-pearl/40 hover:text-pearl/70"
              }`}
            >
              {tab === "timeline"    ? "📅 Timeline"   :
               tab === "players"    ? "👥 Players"     :
               tab === "contrarian" ? "⚡ Contrarian"  :
                                      "🔮 AI Predictions"}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">

          {/* Timeline */}
          {activeTab === "timeline" && (
            <motion.div key="timeline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="relative">
                <div className="absolute left-[120px] top-0 bottom-0 w-px bg-jade/10" />
                <div className="space-y-4">
                  {STORY_TIMELINE.map((event, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="flex items-start gap-6"
                    >
                      <div className="w-[105px] flex-shrink-0 text-right">
                        <span className="text-pearl/30 text-xs">{event.date}</span>
                      </div>

                      {/* Dot */}
                      <div className="relative flex-shrink-0 mt-1.5">
                        <div className={`w-3 h-3 rounded-full border-2 ${
                          event.sentiment === "positive" ? "border-jade bg-jade/20" :
                          event.sentiment === "negative" ? "border-scarlet bg-scarlet/20" :
                                                          "border-pearl/30 bg-pearl/10"
                        }`} />
                        {event.impact === "high" && (
                          <div className={`absolute inset-0 rounded-full animate-ping ${
                            event.sentiment === "positive" ? "bg-jade/30" : "bg-scarlet/30"
                          }`} />
                        )}
                      </div>

                      {/* Card */}
                      <div className={`flex-1 glass rounded-xl p-4 card-hover ${
                        event.impact === "high" ? "border-l-2 border-jade/30" : ""
                      }`}>
                        <div className="flex items-start justify-between gap-3 flex-wrap">
                          <p className="text-pearl/80 text-sm font-medium leading-snug flex-1">{event.title}</p>
                          <div className="flex gap-1.5 flex-shrink-0">
                            <span className="pill bg-white/5 text-pearl/40">{event.category}</span>
                            {event.impact === "high" && (
                              <span className="pill bg-scarlet/10 text-scarlet">High Impact</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* What to watch */}
              <div className="mt-8 glass-gold rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <AlertCircle size={16} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gold font-semibold text-sm mb-2">What to Watch Next</p>
                    <ul className="space-y-2 text-pearl/60 text-sm">
                      {[
                        "Nov CPI data (Dec 12) — if below 4%, December cut probability rises sharply",
                        "RBI Dec MPC meeting — first meeting with the new neutral stance in play",
                        "US Fed December decision — global cue that will influence RBI's timing",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ChevronRight size={12} className="text-gold mt-0.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Players */}
          {activeTab === "players" && (
            <motion.div key="players" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {STORY_PLAYERS.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass rounded-xl p-5 flex items-start gap-4 card-hover"
                >
                  <div className="w-10 h-10 rounded-full bg-jade/20 flex items-center justify-center text-jade text-xs font-bold flex-shrink-0">
                    {p.avatar}
                  </div>
                  <div>
                    <h3 className="text-pearl font-semibold text-sm">{p.name}</h3>
                    <p className="text-pearl/40 text-xs mb-2">{p.role}</p>
                    <p className="text-jade/80 text-xs bg-jade/10 px-3 py-1.5 rounded-lg inline-block">{p.stance}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Contrarian */}
          {activeTab === "contrarian" && (
            <motion.div key="contrarian" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {STORY_CONTRARIAN.map((c, i) => (
                <motion.div
                  key={c.source}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`glass rounded-xl p-5 border-l-2 ${
                    c.signal === "bullish" ? "border-jade" :
                    c.signal === "bearish" ? "border-scarlet" : "border-pearl/20"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-pearl/60 text-xs font-semibold uppercase tracking-wide mb-2">{c.source}</p>
                      <p className="text-pearl/80 text-sm leading-relaxed">{c.view}</p>
                    </div>
                    <span className={`pill flex-shrink-0 ${
                      c.signal === "bullish" ? "bg-jade/10 text-jade" :
                      c.signal === "bearish" ? "bg-scarlet/10 text-scarlet" : "bg-pearl/10 text-pearl/40"
                    }`}>
                      {c.signal}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* AI Predictions */}
          {activeTab === "predictions" && (
            <motion.div key="predictions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {loadingPred && (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                  <div className="relative w-14 h-14">
                    <div className="absolute inset-0 rounded-full bg-jade/10 ping-slow" />
                    <div className="w-14 h-14 rounded-full bg-jade/20 flex items-center justify-center">
                      <Loader2 size={22} className="text-jade animate-spin" />
                    </div>
                  </div>
                  <p className="text-pearl/40 text-sm">Generating AI predictions...</p>
                </div>
              )}

              {predError && !loadingPred && (
                <div className="glass rounded-xl p-6 flex items-start gap-3">
                  <AlertCircle size={16} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gold text-sm font-medium mb-1">AI Predictions Unavailable</p>
                    <p className="text-pearl/50 text-sm whitespace-pre-line">{predError}</p>
                    <button onClick={fetchPredictions} className="mt-3 text-jade text-xs hover:underline">
                      Try again →
                    </button>
                  </div>
                </div>
              )}

              {predictions && !loadingPred && (
                <div className="space-y-5">
                  <div className="space-y-4">
                    {predictions.predictions.map((pred, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass rounded-xl p-5"
                      >
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <span className="text-pearl/40 text-xs font-mono">{pred.timeframe}</span>
                          <span className={`pill ${probColor(pred.probability)}`}>{pred.probability}</span>
                        </div>
                        <h4 className="text-pearl font-semibold text-sm mb-1.5">{pred.headline}</h4>
                        <p className="text-pearl/50 text-sm leading-relaxed">{pred.reasoning}</p>
                      </motion.div>
                    ))}
                  </div>

                  {predictions.keyTrigger && (
                    <div className="glass-gold rounded-xl p-5">
                      <div className="flex items-start gap-3">
                        <Sparkles size={15} className="text-gold mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-gold text-xs font-semibold mb-1">Key Trigger to Watch</p>
                          <p className="text-pearl/70 text-sm">{predictions.keyTrigger}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {predictions.analystTake && (
                    <div className="glass rounded-xl p-5 border-l-2 border-scarlet/30">
                      <p className="text-scarlet text-xs font-semibold mb-1">Contrarian Analyst Take</p>
                      <p className="text-pearl/70 text-sm">{predictions.analystTake}</p>
                    </div>
                  )}

                  <button onClick={fetchPredictions} className="text-jade text-xs hover:underline flex items-center gap-1">
                    <Loader2 size={10} /> Regenerate predictions
                  </button>
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}

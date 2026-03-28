"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, Send, ChevronDown, Loader2, BookOpen,
  ExternalLink, MessageSquare, RotateCcw, ChevronRight,
} from "lucide-react";
import { NAVIGATOR_BRIEFING } from "@/lib/utils";

const TOPICS = [
  { label: "RBI Monetary Policy — What it means for your money",  id: "rbi-policy"  },
  { label: "Union Budget 2025 — Tax & Spending Analysis",          id: "budget-2025" },
  { label: "India-China Trade Relations in 2024",                  id: "india-china" },
  { label: "Adani Group: A complete timeline",                     id: "adani"       },
  { label: "Startup Funding Winter: Causes & Recovery",            id: "startup-winter" },
];

interface Message {
  role:    "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "What does the stance change mean for debt mutual funds?",
  "How does this compare to the Fed's rate decisions?",
  "Which sectors benefit most from a rate cut?",
  "What is Dr. Ashima Goyal's dissenting view?",
];

const SOURCES = [
  "RBI Policy Statement — Oct 9, 2024",
  "ET Markets Analysis — Oct 9",
  "ET Economy Desk — Oct 9",
  "Bloomberg India — Oct 9",
  "HDFC Securities Research Note",
  "Nomura India Economics — Oct 8",
];

/** Render markdown-ish text to JSX without a library */
function RenderBriefing({ text }: { text: string }) {
  return (
    <div className="space-y-3 text-pearl/80 text-sm leading-relaxed">
      {text.split("\n").map((line, i) => {
        if (line.startsWith("# "))
          return <h2 key={i} className="font-display text-xl font-black text-pearl mt-2">{line.slice(2)}</h2>;
        if (line.startsWith("## "))
          return <h3 key={i} className="font-display text-base font-bold text-pearl mt-5 mb-1 gold-line pl-3">{line.slice(3)}</h3>;
        if (line.startsWith("- ")) {
          const inner = line.slice(2).replace(/\*\*(.*?)\*\*/g, "<strong class='text-pearl'>$1</strong>");
          return (
            <p key={i} className="flex gap-2">
              <span className="text-gold mt-1 flex-shrink-0">•</span>
              <span dangerouslySetInnerHTML={{ __html: inner }} />
            </p>
          );
        }
        if (line.startsWith("|"))
          return <p key={i} className="font-mono text-[11px] text-pearl/40 overflow-x-auto">{line}</p>;
        if (line.trim() === "")
          return <div key={i} className="h-1" />;
        const inner = line.replace(/\*\*(.*?)\*\*/g, "<strong class='text-pearl'>$1</strong>");
        return <p key={i} dangerouslySetInnerHTML={{ __html: inner }} />;
      })}
    </div>
  );
}

export default function NavigatorPage() {
  const [topicIdx,     setTopicIdx]     = useState(0);
  const [messages,     setMessages]     = useState<Message[]>([]);
  const [input,        setInput]        = useState("");
  const [loading,      setLoading]      = useState(false);
  const [showSources,  setShowSources]  = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  const topic = TOPICS[topicIdx];

  const sendMessage = async (text?: string) => {
    const userMsg = (text ?? input).trim();
    if (!userMsg || loading) return;
    setInput("");
    const newMessages: Message[] = [...messages, { role: "user", content: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ messages: newMessages, context: NAVIGATOR_BRIEFING, topic: topic.label }),
      });
      const data = await res.json();
      setMessages(m => [...m, { role: "assistant", content: data.content }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", content: "Failed to fetch response. Check your connection." }]);
    }

    setLoading(false);
    setTimeout(() => chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" }), 100);
  };

  return (
    <div className="min-h-screen pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Zap size={16} className="text-scarlet" />
            <span className="text-pearl/40 text-xs uppercase tracking-widest">News Navigator</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-pearl mb-4">
            Intelligence <span className="text-scarlet">Briefing</span>
          </h1>

          {/* Topic selector */}
          <div className="relative inline-block w-full max-w-xl">
            <select
              value={topicIdx}
              onChange={e => { setTopicIdx(Number(e.target.value)); setMessages([]); }}
              className="w-full glass rounded-xl px-4 py-3 text-pearl/80 text-sm appearance-none cursor-pointer focus:outline-none border border-white/10 bg-transparent pr-10"
            >
              {TOPICS.map((t, i) => (
                <option key={t.id} value={i} className="bg-ink-900 text-pearl">{t.label}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-pearl/40 pointer-events-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Briefing document */}
          <div className="lg:col-span-3">
            <div className="glass rounded-xl overflow-hidden">

              {/* Doc header */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <BookOpen size={13} className="text-scarlet" />
                  <span className="text-pearl/60 text-xs">AI-synthesized from {SOURCES.length} ET articles</span>
                </div>
                <button
                  onClick={() => setShowSources(!showSources)}
                  className="text-xs text-pearl/40 hover:text-pearl/70 flex items-center gap-1 transition-colors"
                >
                  <ExternalLink size={11} /> Sources
                </button>
              </div>

              {/* Sources drawer */}
              <AnimatePresence>
                {showSources && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-b border-white/5 bg-white/2"
                  >
                    <div className="px-5 py-3">
                      {SOURCES.map(s => (
                        <div key={s} className="text-pearl/40 text-xs py-1 flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-scarlet flex-shrink-0" />
                          {s}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Content */}
              <div className="p-6 overflow-y-auto max-h-[600px]">
                <RenderBriefing text={NAVIGATOR_BRIEFING} />
              </div>
            </div>
          </div>

          {/* Chat panel */}
          <div className="lg:col-span-2 flex flex-col">
            <div className="glass rounded-xl flex flex-col h-full min-h-[520px]">

              {/* Chat header */}
              <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageSquare size={13} className="text-scarlet" />
                  <span className="text-pearl/60 text-xs">Ask about this briefing</span>
                </div>
                <button
                  onClick={() => setMessages([])}
                  className="text-pearl/20 hover:text-pearl/50 transition-colors"
                  aria-label="Clear chat"
                >
                  <RotateCcw size={11} />
                </button>
              </div>

              {/* Messages */}
              <div ref={chatRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && (
                  <div className="space-y-2">
                    <p className="text-pearl/30 text-xs mb-4">Suggested questions:</p>
                    {SUGGESTIONS.map(s => (
                      <button
                        key={s}
                        onClick={() => sendMessage(s)}
                        className="w-full text-left text-xs text-pearl/50 hover:text-pearl/80 glass px-3 py-2.5 rounded-lg transition-all hover:glass-gold"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}

                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={msg.role === "user" ? "text-right" : ""}
                  >
                    <div
                      className={`inline-block max-w-[92%] text-sm px-4 py-2.5 rounded-xl leading-relaxed text-left whitespace-pre-wrap ${
                        msg.role === "user"
                          ? "bg-scarlet/20 text-pearl/90 rounded-tr-sm"
                          : "glass text-pearl/80 rounded-tl-sm"
                      }`}
                      dangerouslySetInnerHTML={{
                        __html: msg.content.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>"),
                      }}
                    />
                  </motion.div>
                ))}

                {loading && (
                  <div className="flex items-center gap-2 text-pearl/40 text-xs">
                    <Loader2 size={12} className="animate-spin" />
                    Analysing briefing...
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="p-3 border-t border-white/5 flex gap-2">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage()}
                  placeholder="Ask a follow-up question..."
                  className="flex-1 bg-white/5 rounded-lg px-3 py-2 text-sm text-pearl/80 placeholder-pearl/20 focus:outline-none focus:ring-1 focus:ring-scarlet/40"
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={loading || !input.trim()}
                  className="w-9 h-9 bg-scarlet rounded-lg flex items-center justify-center hover:bg-scarlet/80 transition-colors disabled:opacity-40 flex-shrink-0"
                  aria-label="Send"
                >
                  <Send size={13} className="text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

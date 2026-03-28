import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const MOCK_PROFILE = {
  name: "Arjun Sharma",
  persona: "Mutual Fund Investor",
  interests: ["Equity Markets", "SIP", "Large Cap", "Gold ETF", "Macroeconomics"],
  watchlist: ["HDFC Bank", "Reliance", "Infosys", "TCS", "Bajaj Finance"],
};

export const CATEGORIES = [
  { id: "markets",  label: "Markets",  color: "#E8B84B" },
  { id: "economy",  label: "Economy",  color: "#3B82F6" },
  { id: "startups", label: "Startups", color: "#00C896" },
  { id: "policy",   label: "Policy",   color: "#E83B3B" },
  { id: "global",   label: "Global",   color: "#A855F7" },
  { id: "tech",     label: "Tech",     color: "#06B6D4" },
];

export interface NewsItem {
  id: string; title: string; category: string; time: string;
  readTime: string; relevance: number; summary: string;
  tags: string[]; impact: "high" | "medium" | "low";
}

export const MOCK_NEWS: NewsItem[] = [
  { id: "1", title: "Sensex surges 800 points as FII inflows return; Nifty eyes 24,500", category: "markets", time: "2 min ago", readTime: "3 min read", relevance: 98, summary: "Foreign institutional investors pumped ₹4,200 crore into Indian equities on Wednesday, pushing benchmark indices to a three-week high.", tags: ["Sensex", "FII", "Nifty"], impact: "high" },
  { id: "2", title: "RBI holds repo rate at 6.5%; signals pivot in Q1 2025", category: "policy", time: "1 hr ago", readTime: "5 min read", relevance: 95, summary: "The MPC voted 5-1 to maintain the benchmark rate, while changing its stance to 'neutral' — signaling rate cuts may come sooner than expected.", tags: ["RBI", "Repo Rate", "Monetary Policy"], impact: "high" },
  { id: "3", title: "Zepto turns unicorn again: $350M raised at $5B valuation", category: "startups", time: "3 hr ago", readTime: "4 min read", relevance: 72, summary: "Quick-commerce startup Zepto closed its latest funding round, cementing its position as one of India's fastest-growing consumer internet companies.", tags: ["Zepto", "Startup", "Funding"], impact: "medium" },
  { id: "4", title: "India's GDP growth forecast revised to 7.2% for FY25: IMF", category: "economy", time: "5 hr ago", readTime: "4 min read", relevance: 88, summary: "The International Monetary Fund raised its India growth forecast, citing strong domestic consumption and resilient services exports.", tags: ["GDP", "IMF", "Growth"], impact: "high" },
  { id: "5", title: "HDFC Bank Q2 results: Net profit up 18% to ₹17,800 crore", category: "markets", time: "6 hr ago", readTime: "3 min read", relevance: 96, summary: "India's largest private sector bank beat analyst estimates on both net interest income and asset quality metrics.", tags: ["HDFC Bank", "Q2 Results", "Banking"], impact: "high" },
  { id: "6", title: "Gold hits all-time high of ₹80,000 per 10g amid global uncertainty", category: "markets", time: "8 hr ago", readTime: "3 min read", relevance: 92, summary: "Safe-haven demand and a weaker dollar pushed gold to record levels, benefiting Gold ETF investors significantly.", tags: ["Gold", "ETF", "Commodity"], impact: "medium" },
  { id: "7", title: "Infosys wins $2.1B TotalEnergies deal — largest in 3 years", category: "tech", time: "10 hr ago", readTime: "4 min read", relevance: 85, summary: "Infosys announced a landmark multi-year digital transformation deal with TotalEnergies, boosting its order book significantly.", tags: ["Infosys", "IT", "Deal"], impact: "high" },
  { id: "8", title: "India-UK Free Trade Agreement: Final text agreed, signing in November", category: "global", time: "12 hr ago", readTime: "5 min read", relevance: 78, summary: "After two years of negotiations, India and the UK have finalised a comprehensive free trade agreement covering goods, services, and investment.", tags: ["FTA", "UK", "Trade"], impact: "high" },
];

export const TICKER_ITEMS = [
  "SENSEX ▲ 800.24 (+1.07%)", "NIFTY 50 ▲ 243.80 (+1.03%)",
  "USD/INR 83.42 ▼", "GOLD ₹80,240 ▲ (+0.9%)",
  "HDFC BANK ▲ 2.3%", "RELIANCE ▼ 0.4%",
  "TCS ▲ 1.8%", "INFOSYS ▲ 2.1%",
  "WTI CRUDE $78.40 ▲", "10Y G-SEC 6.97% ▼",
  "BITCOIN ₹58.2L ▲", "NIFTY BANK ▲ 1.4%",
];

export const NAVIGATOR_BRIEFING = `# RBI Monetary Policy — Full Intelligence Briefing

## The Decision
The Reserve Bank of India's Monetary Policy Committee voted **5-1** to hold the repo rate at **6.5%** for the eighth consecutive time. However, the stance shifted from "withdrawal of accommodation" to **"neutral"** — a significant signal.

## Why This Matters
This isn't just a hold. The change in stance is a coded message: rate cuts are being actively discussed. The lone dissenting vote came from Dr. Ashima Goyal, who wanted an immediate 25bps cut.

## Key Data Points
- **Inflation forecast**: Revised down to 4.5% for FY25 (from 4.9%)
- **GDP growth**: Maintained at 7.2% for FY25
- **Core inflation**: Easing to 3.7% — below the RBI comfort zone
- **Kharif crop output**: Above normal, supporting food price stability

## What Happens Next
Markets are pricing in a **25bps cut in December 2024 or February 2025**. The Fed's pivot to cuts has given RBI room to maneuver. Watch for the November CPI print on Dec 12.

## Impact by Asset Class
Equity: Positive short-term (rate-sensitive sectors). Debt: Strong positive across tenors. Real Estate: Positive. Gold: Neutral.

## Contrarian View
HDFC Securities argues the market is over-reading the stance change. With US election risk and crude oil volatility, RBI may stay on hold through Q1 2025.`;

export const STORY_TIMELINE = [
  { date: "Oct 9, 2024",  title: "MPC holds rate; shifts to 'neutral' stance",           sentiment: "positive" as const, category: "Decision",  impact: "high" as const   },
  { date: "Sep 12, 2024", title: "CPI inflation eases to 3.7% — below RBI target",       sentiment: "positive" as const, category: "Data",      impact: "medium" as const },
  { date: "Aug 8, 2024",  title: "MPC holds for 7th consecutive time; stance unchanged",  sentiment: "neutral"  as const, category: "Decision",  impact: "medium" as const },
  { date: "Jul 19, 2024", title: "RBI governor hints at monitoring global developments",  sentiment: "neutral"  as const, category: "Statement", impact: "low" as const    },
  { date: "Jun 7, 2024",  title: "Food inflation spikes; rate cut hopes pushed to 2025",  sentiment: "negative" as const, category: "Analysis",  impact: "high" as const   },
  { date: "Apr 5, 2024",  title: "RBI surprises with unchanged stance; markets react",    sentiment: "negative" as const, category: "Decision",  impact: "high" as const   },
  { date: "Feb 8, 2024",  title: "MPC holds; GDP forecast raised to 7%",                  sentiment: "positive" as const, category: "Decision",  impact: "medium" as const },
];

export const STORY_PLAYERS = [
  { name: "Shaktikanta Das",      role: "RBI Governor",           stance: "Hawkish → Cautiously neutral",     avatar: "SD" },
  { name: "Dr. Ashima Goyal",     role: "MPC Member (External)",  stance: "Dovish — voted for immediate cut", avatar: "AG" },
  { name: "Michael Patra",        role: "Deputy Governor",        stance: "Cautiously neutral",               avatar: "MP" },
  { name: "Saugata Bhattacharya", role: "MPC Member (External)",  stance: "Neutral with hawkish lean",        avatar: "SB" },
];

export const STORY_CONTRARIAN = [
  { source: "HDFC Securities", view: "Market over-reads stance change. No cut before Feb 2025 given global volatility.", signal: "bearish" as const },
  { source: "Nomura India",    view: "December cut is on the table if Nov CPI surprises positively.",                    signal: "bullish" as const },
  { source: "BofA Research",   view: "RBI will wait for Fed — expect Feb 2025 cut aligned with US monetary calendar.",  signal: "neutral" as const },
];

export type VernacularResult = { text: string; context: string; localExample: string; };

export const MOCK_TRANSLATIONS: Record<string, VernacularResult> = {
  hi: {
    text: "भारतीय रिज़र्व बैंक की मौद्रिक नीति समिति ने बुधवार को रेपो रेट को 6.5% पर स्थिर रखा। लेकिन असली खबर यह है — RBI ने अपना रुख 'तटस्थ' (Neutral) कर लिया है। इसका मतलब है कि दिसंबर 2024 या फरवरी 2025 में ब्याज दरें घट सकती हैं।\n\nगवर्नर शक्तिकांत दास ने कहा कि महंगाई 4% के लक्ष्य की ओर बढ़ रही है।",
    context: "भारत में आम आदमी के लिए: अगर RBI ने ब्याज दरें घटाईं, तो होम लोन और कार लोन सस्ते हो सकते हैं।",
    localExample: "अगर आप ₹50 लाख का होम लोन लेने की सोच रहे हैं, तो 25bps की कटौती से EMI लगभग ₹800-900 प्रति माह कम हो सकती है।",
  },
  ta: {
    text: "ரிசர்வ் வங்கியின் நாணய கொள்கை குழு ரெப்போ வட்டி விகிதத்தை 6.5% ஆக நிலையாக வைத்துள்ளது. ஆனால் முக்கிய செய்தி: RBI இப்போது 'நடுநிலை' நிலைப்பாட்டை எடுத்துள்ளது — டிசம்பர் 2024-ல் வட்டி குறையலாம்.",
    context: "தமிழ்நாட்டில் தாக்கம்: வட்டி குறைந்தால் வீட்டுக் கடன் மலிவாகும். சிறு தொழில்களுக்கு நன்மை.",
    localExample: "₹40 லட்சம் வீட்டுக் கடன் வாங்கினால், 0.25% வட்டி குறைந்தால் மாத தவணை ₹700 குறையும்.",
  },
  te: {
    text: "రిజర్వ్ బ్యాంక్ ఆఫ్ ఇండియా మానిటరీ పాలసీ కమిటీ రెపో రేటును 6.5%గా అలాగే ఉంచింది. కానీ ముఖ్యమైన వార్త: RBI 'తటస్థ' వైఖరి అవలంబించింది — డిసెంబర్ 2024లో వడ్డీ రేట్లు తగ్గవచ్చు.",
    context: "తెలుగు రాష్ట్రాల ప్రజలకు: వడ్డీ తగ్గితే గృహ రుణాలు చౌకవుతాయి. రైతులకు వ్యవసాయ రుణాలు తక్కువ ధరకు లభిస్తాయి.",
    localExample: "₹30 లక్షల హోమ్ లోన్‌పై 0.25% తగ్గితే నెలవారీ EMI ₹500-600 తక్కువ అవుతుంది.",
  },
  bn: {
    text: "রিজার্ভ ব্যাংক অব ইন্ডিয়ার মুদ্রানীতি কমিটি রেপো রেট ৬.৫% এ অপরিবর্তিত রেখেছে। কিন্তু মূল খবর: RBI 'নিরপেক্ষ' অবস্থানে সরে এসেছে — ডিসেম্বর ২০২৪-এ সুদের হার কমতে পারে।",
    context: "পশ্চিমবঙ্গের প্রভাব: সুদের হার কমলে গৃহঋণ ও ব্যবসায়িক ঋণ সস্তা হবে।",
    localExample: "৩০ লাখ টাকার হোম লোনে ০.২৫% সুদ কমলে মাসিক EMI প্রায় ₹৫০০-৬০০ কমবে।",
  },
};

export interface VideoScript {
  title: string; duration: string; thumbnail: string;
  tags: string[]; segments: { time: string; text: string; visual: string }[];
}

export const MOCK_VIDEO_SCRIPT: VideoScript = {
  title: "Markets Surge: FIIs Return, Sensex Jumps 800 Points",
  duration: "90 seconds", thumbnail: "📈",
  tags: ["Markets", "FII", "Sensex", "Nifty"],
  segments: [
    { time: "0–15s",  text: "India's stock markets roared back to life Wednesday. The Sensex surged 800 points, crossing 80,845 — a three-week high.", visual: "Animated Sensex chart climbing with green bars and live counter" },
    { time: "15–35s", text: "The trigger? FIIs poured ₹4,200 crore into Indian stocks — their biggest single-day inflow in a month.", visual: "Money-flow animation from FII label into Indian market map" },
    { time: "35–55s", text: "Banking stocks led: HDFC Bank +2.3%, ICICI Bank +1.9%, Kotak +1.5%. Infosys and TCS also gained over 2%.", visual: "Stock ticker cards animating in sequence with percentage gains" },
    { time: "55–75s", text: "What's driving FIIs back? Fed's dovish signals = weaker dollar = emerging markets like India get more attractive.", visual: "Global map with capital arrows flowing from US/Europe into India" },
    { time: "75–90s", text: "Analysts watch Nifty 24,800. If sentiment holds, gains could extend through the week. Watch this space.", visual: "Nifty chart with 24,800 target line highlighted and forward arrow" },
  ],
};

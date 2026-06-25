import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layers, 
  Workflow, 
  Activity, 
  ShieldCheck, 
  RefreshCw,
  Coins,
  Scale,
  Timer,
  Compass,
  ArrowLeft,
  UserCheck
} from 'lucide-react';

// Math helpers for rendering the dynamic SVG donut sectors
function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: centerX + (radius * Math.cos(angleInRadians)),
    y: centerY + (radius * Math.sin(angleInRadians))
  };
}

function describeSector(x: number, y: number, radius: number, innerRadius: number, startAngle: number, endAngle: number) {
  const startOuter = polarToCartesian(x, y, radius, endAngle);
  const endOuter = polarToCartesian(x, y, radius, startAngle);
  const startInner = polarToCartesian(x, y, innerRadius, endAngle);
  const endInner = polarToCartesian(x, y, innerRadius, startAngle);
  
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  
  return [
    "M", startOuter.x, startOuter.y,
    "A", radius, radius, 0, largeArcFlag, 0, endOuter.x, endOuter.y,
    "L", endInner.x, endInner.y,
    "A", innerRadius, innerRadius, 0, largeArcFlag, 1, startInner.x, startInner.y,
    "Z"
  ].join(" ");
}

export default function Problem() {
  const [showCustomerProblem, setShowCustomerProblem] = useState(false);
  const [showLlmDriversGraph, setShowLlmDriversGraph] = useState(false);
  const [activeSlice, setActiveSlice] = useState<string | null>(null);

  const nodeLayoutData = [
    { 
      id: "01", 
      x: 250, 
      y: 85, 
      label: "POSITIONING", 
      title: "Isolated Positioning", 
      desc: "The market does not understand why the business is different, why it matters, or why it should be chosen now.",
      icon: Layers
    },
    { 
      id: "02", 
      x: 395, 
      y: 167.5, 
      label: "CREATIVE", 
      title: "Disconnected Creative", 
      desc: "Assets may look polished, but they are not built from a consistent idea, customer insight, or memory structure.",
      icon: Workflow
    },
    { 
      id: "03", 
      x: 395, 
      y: 332.5, 
      label: "MEDIA", 
      title: "Short-Sighted Media", 
      desc: "Spend is optimized toward clicks, leads, and short-term conversions without connection to brand value or future demand.",
      icon: Activity
    },
    { 
      id: "04", 
      x: 250, 
      y: 415, 
      label: "DATA", 
      title: "Siloed Data Systems", 
      desc: "Customer data sits inside disconnected platforms instead of informing the next best strategic decision.",
      icon: Layers
    },
    { 
      id: "05", 
      x: 105, 
      y: 332.5, 
      label: "MEASUREMENT", 
      title: "Blind Measurement", 
      desc: "Reports show what happened, but they do not clearly separate immediate activity from long-term equity impact.",
      icon: ShieldCheck
    },
    { 
      id: "06", 
      x: 105, 
      y: 167.5, 
      label: "LEARNING", 
      title: "Static Intelligence", 
      desc: "Insights stay trapped in reports, campaigns are rebuilt manually, and the system fails to learn compound lessons.",
      icon: RefreshCw
    }
  ];

  // SVG lines to draw interlocking structural connections under the circles
  const connectionPairs = [
    { from: "01", to: "02" },
    { from: "02", to: "03" },
    { from: "03", to: "04" },
    { from: "04", to: "05" },
    { from: "05", to: "06" },
    { from: "06", to: "01" },
    { from: "01", to: "04" },
    { from: "02", to: "05" },
    { from: "03", to: "06" }
  ];

  return (
    <section className="bg-ivory section-padding border-y border-navy/5" id="problem-scenarios-section">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* State Toggle Selector Bar */}
        {!showLlmDriversGraph && (
          <div className="flex justify-center animate-fade-in relative z-30 pt-4">
            <div className="flex gap-1.5 bg-navy/[0.04] p-1.5 rounded-full border border-navy/5 max-w-full">
              <button
                onClick={() => setShowCustomerProblem(false)}
                className={`px-5 py-2 rounded-full text-[10px] sm:text-xs font-mono font-bold tracking-wider transition-all duration-300 ${
                  !showCustomerProblem
                    ? 'bg-navy text-white shadow-md'
                    : 'text-navy/60 hover:text-navy hover:bg-navy/5'
                }`}
              >
                Enterprise Marketing Problem
              </button>
              <button
                onClick={() => setShowCustomerProblem(true)}
                className={`px-5 py-2 rounded-full text-[10px] sm:text-xs font-mono font-bold tracking-wider transition-all duration-300 ${
                  showCustomerProblem
                    ? 'bg-navy text-white shadow-md'
                    : 'text-navy/60 hover:text-navy hover:bg-navy/5'
                }`}
                id="customer-problem-tab-btn"
              >
                The Customer Problem
              </button>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {showLlmDriversGraph ? (
            <motion.div
              key="llm-drivers-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-12 pt-4"
            >
              {/* Return to Modern Marketing Problem Header Link */}
              <div className="flex justify-start">
                <button
                  onClick={() => setShowLlmDriversGraph(false)}
                  className="group inline-flex items-center gap-2 px-4 py-2 border border-navy/10 rounded-full font-mono text-xs text-navy/70 hover:text-navy hover:border-gold/40 hover:bg-gold/5 transition-all duration-300 shadow-sm cursor-pointer"
                >
                  <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
                  <span>Back to Modern Marketing Problem</span>
                </button>
              </div>

              {/* Title Section */}
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-navy font-normal tracking-tight mt-4">
                  Main drivers of LLM visibility (%)
                </h2>
                <div className="flex items-center justify-center gap-3">
                  <div className="h-[1px] w-12 bg-gold/30"></div>
                  <div className="text-gold text-xs font-serif font-light opacity-80">✦</div>
                  <div className="h-[1px] w-12 bg-gold/30"></div>
                </div>
              </div>

              {/* Bento Grid Content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto px-4">
                
                {/* Left Column: Interactive Donut Chart */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-navy/5 p-6 md:p-8 flex flex-col items-center justify-center shadow-sm hover:shadow-lux-ivory transition-all duration-300 min-h-[460px]">
                  
                  <div className="relative w-full max-w-[340px] md:max-w-[400px] aspect-square flex items-center justify-center">
                    
                    {/* Native mathematical SVG donut chart with accurate angles & center lines */}
                    <svg viewBox="0 0 400 400" className="w-full h-full overflow-visible select-none">
                      <defs>
                        <filter id="soft-shadow" x="-10%" y="-10%" width="125%" height="125%">
                          <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.08" />
                        </filter>
                      </defs>

                      {/* Donut sectors */}
                      {[
                        {
                          id: "brand_equity",
                          name: "Long-term brand equity",
                          value: 63,
                          startAngle: 0,
                          endAngle: 226.8,
                          color: "#1D59DE", // Royal blue
                        },
                        {
                          id: "marketing_spend",
                          name: "Marketing spend",
                          value: 22,
                          startAngle: 226.8,
                          endAngle: 306.0,
                          color: "#D50032", // Crimson red
                        },
                        {
                          id: "citation_volume",
                          name: "Citation volume",
                          value: 11,
                          startAngle: 306.0,
                          endAngle: 345.6,
                          color: "#FBB829", // Citron yellow/gold
                        },
                        {
                          id: "influencer_pr",
                          name: "Influencer & PR reach",
                          value: 4,
                          startAngle: 345.6,
                          endAngle: 360.0,
                          color: "#10C35B", // shamrock PR green
                        }
                      ].map((slice) => {
                        const isHovered = activeSlice === slice.id;
                        const sectorD = describeSector(200, 200, isHovered ? 148 : 140, 75, slice.startAngle, slice.endAngle);
                        return (
                          <path
                            key={slice.id}
                            d={sectorD}
                            fill={slice.color}
                            stroke="#FFFFFF"
                            strokeWidth="3.5"
                            className="cursor-pointer transition-all duration-300"
                            filter={isHovered ? "url(#soft-shadow)" : undefined}
                            style={{
                              opacity: activeSlice && activeSlice !== slice.id ? 0.45 : 1,
                              transform: isHovered ? 'scale(1.02)' : 'scale(1)',
                              transformOrigin: '200px 200px',
                              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                            }}
                            onMouseEnter={() => setActiveSlice(slice.id)}
                            onMouseLeave={() => setActiveSlice(null)}
                          />
                        );
                      })}

                      {/* Inside central ring background */}
                      <circle cx="200" cy="200" r="74" fill="#FFFFFF" />

                      {/* Labels placed inside the sectors (matching the exact values on the image) */}
                      
                      {/* 1. Long-term brand equity (63%) center at 113.4 deg */}
                      {(() => {
                        const pos = polarToCartesian(200, 200, 106, 113.4);
                        return (
                          <g className="pointer-events-none select-none">
                            <text x={pos.x} y={pos.y - 12} textAnchor="middle" className="fill-white text-[10px] font-sans font-extrabold tracking-wide uppercase opacity-95">
                              Long-term
                            </text>
                            <text x={pos.x} y={pos.y + 1} textAnchor="middle" className="fill-white text-[10px] font-sans font-extrabold tracking-wide uppercase opacity-95">
                              brand equity
                            </text>
                            <text x={pos.x} y={pos.y + 18} textAnchor="middle" className="fill-white text-[15px] font-sans font-black">
                              63%
                            </text>
                          </g>
                        );
                      })()}

                      {/* 2. Marketing spend (22%) center at 266.4 deg */}
                      {(() => {
                        const pos = polarToCartesian(200, 200, 104, 266.4);
                        return (
                          <g className="pointer-events-none select-none">
                            <text x={pos.x} y={pos.y - 11} textAnchor="middle" className="fill-white text-[9.5px] font-sans font-extrabold tracking-wide uppercase opacity-95">
                              Marketing
                            </text>
                            <text x={pos.x} y={pos.y + 1} textAnchor="middle" className="fill-white text-[9.5px] font-sans font-extrabold tracking-wide uppercase opacity-95">
                              spend
                            </text>
                            <text x={pos.x} y={pos.y + 14} textAnchor="middle" className="fill-white text-[13px] font-sans font-black">
                              22%
                            </text>
                          </g>
                        );
                      })()}

                      {/* 3. Citation volume (11%) center at 325.8 deg */}
                      {(() => {
                        const pos = polarToCartesian(200, 200, 102, 325.8);
                        return (
                          <g className="pointer-events-none select-none">
                            <text x={pos.x} y={pos.y - 10} textAnchor="middle" className="fill-slate-900 text-[8.5px] font-sans font-extrabold tracking-wide uppercase opacity-90">
                              Citation
                            </text>
                            <text x={pos.x} y={pos.y + 1} textAnchor="middle" className="fill-slate-900 text-[8.5px] font-sans font-extrabold tracking-wide uppercase opacity-90">
                              volume
                            </text>
                            <text x={pos.x} y={pos.y + 13} textAnchor="middle" className="fill-slate-900 text-[11.5px] font-sans font-black">
                              11%
                            </text>
                          </g>
                        );
                      })()}

                      {/* 4. Influencer & PR reach (4%) pointer pointing to top slice at center 352.8 deg */}
                      {(() => {
                        const p1 = polarToCartesian(200, 200, 125, 352.8);
                        const p2 = polarToCartesian(200, 200, 160, 352.8);
                        return (
                          <g className="pointer-events-none select-none">
                            <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#10C35B" strokeWidth="1.5" strokeDasharray="1 1" />
                            <circle cx={p1.x} cy={p1.y} r="2.5" fill="#10C35B" />
                            <text x={p2.x} y={p2.y - 12} textAnchor="middle" className="fill-emerald-800 text-[9.5px] font-sans font-extrabold tracking-wide uppercase">
                              Influencer & PR reach
                            </text>
                            <text x={p2.x} y={p2.y + 1} textAnchor="middle" className="fill-emerald-800 text-[12px] font-sans font-black">
                              4%
                            </text>
                          </g>
                        );
                      })()}

                    </svg>

                    {/* Central context metric summary display inside donut */}
                    <div className="absolute flex flex-col items-center justify-center text-center pointer-events-none select-none px-4">
                      <span className="text-[9px] font-mono tracking-widest text-[#a88a4c] uppercase font-bold">TOTAL LLM</span>
                      <span className="text-2xl font-serif text-navy leading-none font-bold">VISIBILITY</span>
                      <span className="text-[10px] font-mono text-navy/40 mt-1 uppercase font-semibold">100% WEIGHT</span>
                    </div>

                  </div>

                  {/* Micro hover instruction */}
                  <div className="mt-4 text-center">
                    <span className="text-[10px] font-mono text-navy/40 uppercase tracking-widest animate-pulse">
                      Hover segments for high-growth contextual drills
                    </span>
                  </div>

                </div>

                {/* Right Column: Contextual Steward Editorial Breakdown */}
                <div className="lg:col-span-5 space-y-6">
                  
                  {/* Active Analysis Panel Card */}
                  {(() => {
                    const activeItem = [
                      {
                        id: "brand_equity",
                        name: "Long-term brand equity",
                        value: 63,
                        color: "#1D59DE",
                        textColor: "text-blue-600",
                        bgColor: "bg-blue-50/70 border-blue-500/10",
                        desc: "Earning 63% of weight, brand equity is the most critical driver of recommendations. Because large language models assemble answers based on semantic association networks, your offline reputation is cataloged as highly trusted truth. Simply put: if audiences know and type your brand name, AI search engines echo your dominance."
                      },
                      {
                        id: "marketing_spend",
                        name: "Marketing spend",
                        value: 22,
                        color: "#D50032",
                        textColor: "text-rose-600",
                        bgColor: "bg-rose-50/70 border-rose-500/10",
                        desc: "At 22% of weight, marketing spend represents the paid injection of brand signals. Fast-cycle campaigns, search marketing, and ad coverage trigger crawl engines and ensure active indexable links, but they fail to compound permanently unless linked to core equity."
                      },
                      {
                        id: "citation_volume",
                        name: "Citation volume",
                        value: 11,
                        color: "#FBB829",
                        textColor: "text-amber-700",
                        bgColor: "bg-amber-50/70 border-amber-500/10",
                        desc: "Holding 11% of weight, citation volume describes public directory, catalog, structural review platforms, and indexable third-party mentions. Semantic web databases cross-reference these to establish authority."
                      },
                      {
                        id: "influencer_pr",
                        name: "Influencer & PR reach",
                        value: 4,
                        color: "#10C35B",
                        textColor: "text-emerald-700",
                        bgColor: "bg-emerald-50/70 border-emerald-500/10",
                        desc: "Representing 4% of weight, this is public relations coverage, opinion-leader validation, and press links. Added to direct references, it ensures search velocity spikes and contextual credibility."
                      }
                    ].find(s => s.id === (activeSlice || "brand_equity"))!;

                    return (
                      <motion.div
                        key={activeItem.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`p-8 rounded-2xl border ${activeItem.bgColor} space-y-6 shadow-sm`}
                      >
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono tracking-[0.2em] text-[#a88a4c] uppercase block font-bold">
                            ALGORITHMIC STEWARDSHIP DRILL
                          </span>
                          <div className="flex items-baseline justify-between gap-4">
                            <h3 className="text-xl font-serif text-navy font-bold">
                              {activeItem.name}
                            </h3>
                            <span className="text-3xl font-serif font-black" style={{ color: activeItem.color }}>
                              {activeItem.value}%
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-navy/85 font-sans leading-relaxed font-light">
                          {activeItem.desc}
                        </p>

                        <div className="pt-4 border-t border-navy/10 space-y-2">
                          <span className="text-[9px] font-mono text-navy/40 uppercase tracking-wider block font-semibold">
                            STEWARD'S INTERPRETATION
                          </span>
                          <span className="text-xs font-serif italic text-navy/75 block">
                            "This confirms our core mandate: short-sighted tactics stimulate transaction spikes, but 63% of your enterprise discovery is determined by long-term brand equity, which is built by an integrated operational system."
                          </span>
                        </div>
                      </motion.div>
                    );
                  })()}

                  {/* Summary / Persona callout card */}
                  <div className="p-6 rounded-2xl bg-navy/[0.02] border border-navy/5 space-y-4">
                    <h4 className="text-xs font-mono tracking-widest text-[#a88a4c] uppercase font-bold">
                      THE INTELLIGENT SEARCH EQUITY GAP
                    </h4>
                    <p className="text-xs text-navy/80 leading-relaxed font-sans font-light">
                      In the age of generative agents, traditional SEO keyword-stuffing is dead. LLMs evaluate sentiment, authentic PR citation volume, and brand equity salience. Operating as an integrated brand system is the only way to lock in dominance in both standard search engines and machine intelligence.
                    </p>
                  </div>

                </div>

              </div>

              {/* Chart Footnote Details and Back Button at bottom too */}
              <div className="pt-12 border-t border-navy/10 flex flex-col items-center gap-8 max-w-5xl mx-auto px-4 pb-12">
                <div className="text-center font-sans">
                  <span className="text-xs text-navy/50 tracking-wide block font-light">
                    <strong>Source:</strong> Charlie Oscar, WARC Guide to brand building in age of gen AI
                  </span>
                </div>

                <button
                  onClick={() => setShowLlmDriversGraph(false)}
                  className="px-6 py-2 border border-navy/15 rounded-full font-serif text-xs text-navy hover:text-navy hover:border-[#a88a4c]/50 hover:bg-gold/5 transition-all duration-300 shadow-sm cursor-pointer"
                >
                  Return to Modern Marketing Problem
                </button>
              </div>

            </motion.div>
          ) : !showCustomerProblem ? (
            <motion.div
              key="marketing-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="space-y-20 pt-6"
            >
              {/* Editorial Narrative Header: The Modern Marketing Problem */}
              <div className="space-y-10 animate-fade-in">
                <div className="space-y-3">
                  <span 
                    onClick={() => setShowCustomerProblem(true)}
                    className="text-xs font-mono tracking-[0.25em] text-[#a88a4c] uppercase block cursor-pointer transition-all duration-300 hover:text-gold hover:underline group"
                    title="Click to view Customer Problem"
                  >
                    THE MODERN MARKETING PROBLEM <span className="text-[9px] text-[#a88a4c]/60 font-sans tracking-normal ml-1 group-hover:text-gold">(Click to switch to Customer Problem &rarr;)</span>
                  </span>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-navy tracking-tight leading-tight max-w-5xl" id="problem-header-statement">
                    Fragmentation is the number one problem in marketing today: businesses have all the right components, but they fail to operate as a single, unified system.
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-navy/10 text-left">
                  {[
                    {
                      text: "With brand equity commanding a staggering 30% to 50% of total market value in major consumer-facing businesses—and scaling one to two times larger than their entire physical fixed asset base—dedicated brand stewards are absolutely critical to driving and safeguarding the enterprise's most powerful financial engine.",
                      source: "MARKET VALUATION REALITY",
                      isKey: true
                    },
                    {
                      text: "Brand Equity is responsible for 63% of visibility in LLM's.",
                      source: "INTELLIGENT SEARCH EQUITY",
                      isKey: false
                    },
                    {
                      text: "Future demand is created long before buyers enter the market: consumers choose the brand they expected to buy in 84% of purchase journeys, B2B buyers spend up to 70% of the journey internally deciding which brands to consider before vendor outreach, and up to 90% of B2B purchases are ultimately drawn from the “day one” consideration list.",
                      source: "FUTURE DEMAND CREATION",
                      isKey: false
                    }
                  ].map((quote, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.98, y: 15 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.15 }}
                      onClick={() => {
                        if (idx === 1) {
                          setShowLlmDriversGraph(true);
                        }
                      }}
                      className={`relative bg-white hover:bg-white/95 border border-[#a88a4c]/15 hover:border-[#a88a4c]/40 rounded-xl p-8 flex flex-col justify-between transition-all duration-300 shadow-lux-ivory group/quote cursor-pointer min-h-[265px] ${
                        quote.isKey ? "ring-1 ring-[#a88a4c]/25" : ""
                      } ${idx === 1 ? "ring-2 ring-gold/40 hover:shadow-lg hover:scale-[1.01]" : ""}`}
                      id={`problem-truth-card-${idx}`}
                    >
                      {/* Decorative majestic open quote mark */}
                      <div className="absolute top-4 right-6 text-7xl text-[#a88a4c]/10 font-serif select-none pointer-events-none group-hover/quote:text-[#a88a4c]/25 transition-all duration-300 group-hover/quote:translate-y-[-2px]">
                        “
                      </div>
                      
                      <div className="space-y-4">
                        {/* Status header with small dynamic beacon */}
                        <div className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#a88a4c] relative flex">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a88a4c] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#a88a4c]"></span>
                          </span>
                          <span className="text-[10px] font-mono tracking-[0.15em] text-[#a88a4c] uppercase block font-semibold">
                            CORE TRUTH // {quote.source}
                          </span>
                        </div>
                        
                        <p className="font-serif text-[14.5px] leading-relaxed italic text-navy/90 relative z-10">
                          "{quote.text}"
                        </p>
                      </div>
                      
                      <div className="mt-8 pt-4 border-t border-navy/5 flex justify-between items-center text-[10px] font-mono text-navy/40">
                        <span className="tracking-wider">Source: WARC 2026 report.</span>
                        {idx === 1 && (
                          <span 
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowLlmDriversGraph(true);
                            }}
                            className="text-[9px] font-semibold tracking-wider text-gold underline hover:text-[#a88a4c] transition-all duration-200"
                          >
                            [ VIEW CHART ↗ ]
                          </span>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Examples of Fragmentation Impact Circle Graphic Section */}
              <div className="pt-12 border-t border-navy/10 space-y-12">
                {/* Crisp High-Contrast Section Heading requested by user */}
                <div className="text-center space-y-4 animate-fade-in">
                  <span className="caps-label text-[#a88a4c] tracking-[0.25em] text-[10px] font-mono block">SYSTEMIC DIAGNOSTICS</span>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-navy tracking-tight leading-tight w-full" id="impact-header-statement">
                    Examples of Fragmentation Impact
                  </h2>
                  <div className="h-[1px] w-20 bg-[#a88a4c]/40 mx-auto mt-2"></div>
                </div>

                {/* Heroic Canvas of beautifully formatted, non-overlapping circles */}
                <div className="flex flex-col items-center justify-center py-6 w-full">
                  <div className="w-full max-w-[380px] sm:max-w-[520px] md:max-w-[650px] lg:max-w-[760px] aspect-square relative select-none">
                    
                    {/* BACKGROUND VECTOR STRUCTURE (SVG) with coordinates mapped to 500x500 box */}
                    <svg viewBox="0 0 500 500" className="w-full h-full relative z-10 overflow-visible">
                      <defs>
                        <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#a88a4c" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#a88a4c" stopOpacity="0" />
                        </radialGradient>
                        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#d4af37" />
                          <stop offset="100%" stopColor="#8a6d29" />
                        </linearGradient>
                      </defs>

                      {/* Interlocking dynamic connection lines in background */}
                      {connectionPairs.map((pair, idx) => {
                        const fromNode = nodeLayoutData.find(n => n.id === pair.from)!;
                        const toNode = nodeLayoutData.find(n => n.id === pair.to)!;

                        return (
                          <line
                            key={idx}
                            x1={fromNode.x}
                            y1={fromNode.y}
                            x2={toNode.x}
                            y2={toNode.y}
                            stroke="url(#goldGradient)"
                            strokeWidth="1"
                            strokeDasharray="4 6"
                            className="opacity-30"
                          />
                        );
                      })}

                      {/* Underlying layout circles guides in SVG to add technical aesthetic depth */}
                      {nodeLayoutData.map((node) => (
                        <circle
                          key={`bg-circle-${node.id}`}
                          cx={node.x}
                          cy={node.y}
                          r="78"
                          fill="transparent"
                          stroke="#1B2A4A"
                          strokeWidth="0.5"
                          className="stroke-navy/5"
                        />
                      ))}

                      {/* Center Systemic Leakage Pulsating Core */}
                      <g transform="translate(250, 250)" className="pointer-events-none">
                        <circle r="40" fill="#1B2A4A" className="shadow-2xl border border-gold/40" />
                        <circle 
                          r="40" 
                          stroke="url(#goldGradient)" 
                          strokeWidth="1.5" 
                          fill="none" 
                          className="animate-ping opacity-25" 
                          style={{ animationDuration: '4.5s' }} 
                        />
                        <text 
                          y="-4"
                          textAnchor="middle" 
                          dominantBaseline="middle" 
                          fill="#FFFFFF" 
                          className="font-sans font-bold tracking-[0.2em] text-[8.5px]"
                        >
                          SYSTEMIC
                        </text>
                        <text 
                          y="6"
                          textAnchor="middle" 
                          dominantBaseline="middle" 
                          fill="url(#goldGradient)" 
                          className="font-sans font-black tracking-[0.25em] text-[10px]"
                        >
                          LEAKAGE
                        </text>
                      </g>
                    </svg>

                    {/* OVERLAY HIGH-CONTRAST PERFECTLY SPACED CIRCLES (HTML) */}
                    {nodeLayoutData.map((node, idx) => {
                      const IconComponent = node.icon;
                      return (
                        <motion.div
                          key={node.id}
                          style={{
                            left: `${(node.x / 500) * 100}%`,
                            top: `${(node.y / 500) * 100}%`,
                            width: '32%',
                            height: '32%',
                          }}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.6, delay: idx * 0.08 }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white border border-[#a88a4c]/20 hover:border-[#a88a4c]/50 hover:shadow-xl transition-all duration-300 p-4 sm:p-5 md:p-6 flex flex-col justify-center items-center text-center shadow-md hover:scale-[1.02] hover:bg-white z-20 group"
                          id={`fragmentation-circle-${node.id}`}
                        >
                          {/* Micro label with Icon */}
                          <div className="flex items-center gap-1.5 mb-1 sm:mb-2 text-[8px] font-mono tracking-widest text-[#a88a4c]">
                            <IconComponent size={10} className="text-[#a88a4c]" />
                            <span>{node.label}</span>
                          </div>

                          {/* Headline bold */}
                          <h3 className="font-sans font-extrabold text-[10px] sm:text-[11.5px] md:text-[12.5px] lg:text-[13px] text-navy uppercase tracking-wider leading-tight max-w-[95%] mb-1 sm:mb-2 group-hover:text-[#a88a4c] transition-colors duration-300">
                            {node.title}
                          </h3>

                          {/* Single line explanation fully contained with no words overlapping */}
                          <p className="font-serif italic text-[8.5px] sm:text-[9.5px] md:text-[10px] lg:text-[10.5px] leading-relaxed text-navy/85 max-w-[95%] font-light">
                            "{node.desc}"
                          </p>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Dynamic Stewardship Subtext & Strategic Emphasis Quote */}
              <div className="pt-12 border-t border-navy/15 text-center max-w-4xl mx-auto">
                <p className="text-base md:text-lg lg:text-xl text-navy/90 leading-relaxed font-serif italic" id="stewardship-emphasis-quote">
                  "The problem is not lack of marketing activity. It is a <span className="text-[#a88a4c] font-semibold not-italic">broken operating model</span>: strategy, creative, media, data, and measurement are managed separately, so brand value does not compound, performance spend becomes less efficient, and leadership cannot see what to keep, cut, or scale."
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="customer-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="space-y-12 pt-6"
            >
              {/* Back Link */}
              <div className="flex justify-start">
                <button
                  onClick={() => setShowCustomerProblem(false)}
                  className="group inline-flex items-center gap-2 px-4 py-2 border border-navy/10 rounded-full font-mono text-xs text-navy/70 hover:text-navy hover:border-[#C5A059]/40 hover:bg-[#C5A059]/5 transition-all duration-300 shadow-sm"
                >
                  <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
                  <span>Back to Marketing Problem</span>
                </button>
              </div>

              {/* Title Section */}
              <div className="text-center space-y-4">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#C5A059] font-light tracking-tight mt-4">
                  Customer Problem
                </h2>
                <div className="flex items-center justify-center gap-3">
                  <div className="h-[1px] w-12 bg-[#C5A059]/30"></div>
                  <div className="text-[#C5A059] text-xs font-serif font-light opacity-80">✦</div>
                  <div className="h-[1px] w-12 bg-[#C5A059]/30"></div>
                </div>
              </div>

              {/* Intro Text Block */}
              <div className="max-w-4xl mx-auto text-center px-4">
                <p className="text-sm md:text-base text-navy/85 font-serif leading-relaxed italic max-w-3xl mx-auto">
                  Businesses are not short of marketing activity. They are short of a connected, accountable system that helps them understand customers, build brand value, create quality touchpoints, convert demand, and control spend without adding more complexity.
                </p>
              </div>

              {/* Six Customer Problem Cards (Vertical Stack, matches graphic precisely) */}
              <div className="max-w-4xl mx-auto space-y-4 px-4 sm:px-6">
                {[
                  {
                    id: "01",
                    title: "Managed Collapse of the Marketing Stack",
                    desc: "Reduce fragmentation across agencies, tools, platforms, creative, media, CRM, analytics, and reporting without disrupting what already works.",
                    icon: Layers,
                  },
                  {
                    id: "02",
                    title: "Cost Aligned to Usage, Not Waste",
                    desc: "Stop paying for bloated retainers, unused tools, duplicated vendors, and disconnected activity that does not clearly contribute to growth.",
                    icon: Coins,
                  },
                  {
                    id: "03",
                    title: "Balance Brand Equity and Short-Term Results",
                    desc: "Build long-term customer preference and trust while still improving near-term demand, conversion, retention, and revenue performance.",
                    icon: Scale,
                  },
                  {
                    id: "04",
                    title: "More Control and Ownership of the Process",
                    desc: "Give leadership and internal teams clearer visibility, decision rights, brand governance, approval workflows, and accountability across the full marketing cycle.",
                    icon: UserCheck,
                  },
                  {
                    id: "05",
                    title: "Immediate Access to Quality Touchpoints",
                    desc: "Provide fast access to high-quality strategy, brand, creative, campaign, media, content, and measurement capabilities without requiring the client to build every function internally.",
                    icon: Timer,
                  },
                  {
                    id: "06",
                    title: "Consistent Stewardship",
                    desc: "Ensure a senior, accountable layer continuously connects customer insight, brand discipline, creative quality, media execution, data usage, and performance learning.",
                    icon: Compass,
                  }
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.08 }}
                      className="group relative bg-white border border-[#C5A059]/15 hover:border-[#C5A059]/40 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 transition-all duration-300 shadow-sm hover:shadow-lux-ivory"
                    >
                      {/* Left: Number and vertical border with Icon */}
                      <div className="flex items-center gap-4 shrink-0 sm:pr-6 sm:border-r border-[#C5A059]/15 min-w-[90px]">
                        <span className="text-3xl font-serif text-[#C5A059]/90 font-semibold tracking-tight transition-all duration-300 group-hover:scale-105">
                          {item.id}
                        </span>
                        <div className="p-2.5 rounded-full bg-[#C5A059]/5 text-[#C5A059] group-hover:bg-[#C5A059]/10 transition-colors">
                          <Icon size={20} className="text-[#C5A059]" />
                        </div>
                      </div>

                      {/* Right: Text Details */}
                      <div className="flex-1 text-center sm:text-left space-y-1">
                        <h3 className="text-xs sm:text-sm font-sans font-extrabold text-[#C5A059] tracking-wider uppercase">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-navy/75 leading-relaxed font-sans font-light">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Brand Footer signature section */}
              <div className="mt-16 pt-8 border-t border-navy/10 flex flex-col md:flex-row items-center md:items-start gap-6 max-w-4xl mx-auto px-4 pb-4">
                {/* Left Brand Column */}
                <div className="flex flex-col items-center justify-center shrink-0 pr-0 md:pr-10 md:border-r border-[#C5A059]/25 text-center min-w-[120px]">
                  <span className="text-6xl font-serif text-[#C5A059] font-light leading-none select-none">L</span>
                  <span className="text-[10px] font-mono tracking-[0.3em] text-[#C5A059] uppercase mt-1.5 font-bold">LUXBURY</span>
                </div>
                
                {/* Right Text Column */}
                <div className="flex-1 text-center md:text-left">
                  <p className="text-xs sm:text-sm text-navy/80 font-serif leading-relaxed italic">
                    Luxbury helps customers replace fragmented marketing activity with a <span className="text-[#C5A059] font-semibold not-italic font-sans text-xs">managed growth system</span>: simpler to operate, easier to measure, stronger creatively, more accountable commercially, and better aligned with what customers actually value.
                  </p>
                </div>
              </div>

              {/* Bottom diamond emblem */}
              <div className="flex justify-center mt-12 pb-6">
                <div className="text-[#C5A059] text-xs">◆</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

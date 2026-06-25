import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ZoomIn, ZoomOut, Download, Check, ShieldCheck, HelpCircle, RotateCcw } from 'lucide-react';

import cycleImg from '../assets/images/luxbury_operational_cycle_1779719326124.png';

interface OperatingCyclePageProps {
  onContactClick: () => void;
}

export default function OperatingCyclePage({ onContactClick }: OperatingCyclePageProps) {
  const navigate = useNavigate();
  const [isZoomed, setIsZoomed] = useState(false);
  const [viewMode, setViewMode] = useState<'simulation' | 'blueprint'>('simulation');
  const [activePhase, setActivePhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Auto progression effect of the cycle loop (for 5 steps)
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActivePhase((prev) => (prev + 1) % 5);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const corePillars = [
    {
      step: "1",
      title: "Clarity & Create",
      subtitle: "Brand Clarity improves Create",
      desc: "Clear brand definition, positioning precision, and strategic vision feed the creative engine with absolute direction. This ensures every piece of output is high-fidelity, authentic, and precision-targeted, rather than speculative or generic.",
      metrics: "Positioning Scorecard, Value Proposition Alignment, Creative Brief Integrity",
      color: "border-slate-400 text-slate-800 bg-slate-50/50"
    },
    {
      step: "2",
      title: "Better Creative",
      subtitle: "Better Creative improves Media response",
      desc: "Deep, persuasive copywriting, flawless digital aesthetics, and immaculate production values capture immediate audience attention. Highly engaging assets yield better quality scores, reducing media CPA and lifting action rates.",
      metrics: "Click-Through Rate (CTR), Cost Per Acquisition (CPA), Aesthetic Quality Score",
      color: "border-teal-400 text-teal-800 bg-teal-50/50"
    },
    {
      step: "3",
      title: "Media Response & telemetry",
      subtitle: "Media response creates learning",
      desc: "Rich client responses, programmatic conversions, and direct brand metrics build real-time digital insight. Performance data flows instantly into the secure Master Knowledge Base (MKB) for perpetual machine learning.",
      metrics: "Behavioral Telemetry Logs, Digital Attribution Ratios, Conversion Trajectory Map",
      color: "border-amber-400 text-amber-800 bg-amber-50/50"
    },
    {
      step: "4",
      title: "Telemetry & targeting",
      subtitle: "Learning improves targeting and CX",
      desc: "Algorithmic telemetry patterns and consumer profiles refine media targeting parameters while feeding tailored UX updates and smart layout routing, simplifying purchase paths and lifting conversion speed.",
      metrics: "Target Audience Precision, Frictionless Checkout Speed, Personalization Engine Score",
      color: "border-purple-400 text-purple-800 bg-purple-50/50"
    },
    {
      step: "5",
      title: "Compounding CX & LTV",
      subtitle: "Better CX increases LTV and Loyalty",
      desc: "An immaculate customer experience inspires emotional connection and lifetime devotion. Fulfilling the brand promise flawlessly results in continuous organic referrals, higher repeat purchases, and compounding lifetime value.",
      metrics: "Customer Lifetime Value (LTV), Repeat Purchase Rate, Net Promoter Score (NPS)",
      color: "border-emerald-400 text-emerald-800 bg-emerald-50/50"
    }
  ];

  const multiplierNodes = [
    { cx: 250, cy: 100, label: "Brand Clarity", xText: 250, yText: 58, anchor: "middle" as const, num: "01" },
    { cx: 393, cy: 204, label: "Better Creative", xText: 415, yText: 208, anchor: "start" as const, num: "02" },
    { cx: 338, cy: 371, label: "Media Response", xText: 355, yText: 395, anchor: "start" as const, num: "03" },
    { cx: 162, cy: 371, label: "Deep Learning", xText: 145, yText: 395, anchor: "end" as const, num: "04" },
    { cx: 107, cy: 204, label: "LTV & Loyalty", xText: 85, yText: 208, anchor: "end" as const, num: "05" }
  ];

  const multiplierSegs = [
    { d: "M 250 100 A 150 150 0 0 1 393 204", key: 0 },
    { d: "M 393 204 A 150 150 0 0 1 338 371", key: 1 },
    { d: "M 338 371 A 150 150 0 0 1 162 371", key: 2 },
    { d: "M 162 371 A 150 150 0 0 1 107 204", key: 3 },
    { d: "M 107 204 A 150 150 0 0 1 250 100", key: 4 }
  ];

  return (
    <div className="bg-ivory pt-24 min-h-screen font-sans">
      
      {/* Top Banner & Header */}
      <section className="py-12 px-[5vw] max-w-7xl mx-auto">
        <div className="space-y-6">
          <button 
            onClick={() => navigate('/operations')}
            className="group flex items-center gap-2 text-gold hover:text-navy transition-colors font-mono text-xs uppercase tracking-wider font-semibold"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Operations</span>
          </button>

          <div className="space-y-4">
            <span className="text-gold text-[11px] tracking-[0.3em] font-bold uppercase italic block font-mono">THE MULTIPLIER CYCLE</span>
            <h1 className="text-4xl md:text-6xl font-serif text-black leading-tight uppercase tracking-tight">
              Luxbury Operational Cycle
            </h1>
            <p className="text-base md:text-lg text-navy/70 max-w-3xl leading-relaxed">
              Our proprietary, closed-loop marketing engine. Built with fixed structural layers for long-term consistency, modular fluid pods for execution speed, and unified intelligence powered by the Master Knowledge Base (MKB).
            </p>
          </div>
        </div>
      </section>

      {/* Main Image Grid / Viewer */}
      <section className="px-[5vw] py-8 bg-white border-y border-navy/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Image Viewport & Live Loop Simulation */}
          <div className="lg:col-span-8 space-y-6">
            <div className="border border-navy/10 rounded-2xl bg-ivory/30 overflow-hidden relative shadow-sm hover:shadow-md transition-shadow">
              
              {/* Image Control / Mode Toggler Header */}
              <div className="flex flex-wrap justify-between items-center bg-white/95 backdrop-blur-md p-4 border-b border-navy/5 px-6 gap-4 font-mono">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setViewMode('simulation')}
                    className={`font-mono text-[10px] uppercase tracking-widest pb-1 border-b-2 transition-all ${
                      viewMode === 'simulation' ? 'border-gold text-navy font-bold' : 'border-transparent text-navy/40 hover:text-navy/60'
                    }`}
                  >
                    Live Loop Simulation
                  </button>
                  <button
                    onClick={() => setViewMode('blueprint')}
                    className={`font-mono text-[10px] uppercase tracking-widest pb-1 border-b-2 transition-all ${
                      viewMode === 'blueprint' ? 'border-gold text-navy font-bold' : 'border-transparent text-navy/40 hover:text-navy/60'
                    }`}
                  >
                    Engineering Blueprint
                  </button>
                </div>
                
                <div className="flex gap-2 items-center">
                  {viewMode === 'blueprint' && (
                    <button 
                      onClick={() => setIsZoomed(!isZoomed)}
                      className="p-2 bg-ivory text-gold hover:text-navy hover:bg-gold/10 rounded transition-colors"
                      title={isZoomed ? "Zoom Out" : "Zoom In"}
                    >
                      {isZoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
                    </button>
                  )}
                  <a 
                    href={cycleImg} 
                    download="luxbury_operational_cycle.png"
                    className="p-2 bg-ivory text-gold hover:text-navy hover:bg-gold/10 rounded transition-colors inline-flex items-center justify-center"
                    title="Download Raw Blueprint"
                  >
                    <Download size={14} className="shrink-0" />
                  </a>
                </div>
              </div>

              {/* Viewport Box */}
              <div className="bg-white">
                {viewMode === 'blueprint' ? (
                  <div 
                    onClick={() => setIsZoomed(!isZoomed)}
                    className={`relative overflow-hidden cursor-pointer transition-all duration-300 ${
                      isZoomed ? 'p-0 max-h-none' : 'p-4 md:p-8 max-h-[600px] flex items-center justify-center bg-ivory/20'
                    }`}
                  >
                    <img 
                      src={cycleImg} 
                      alt="Luxbury Operational Cycle circular blueprint showing the main outer segments of Differentiation, Creative, Demand, and Multiplier surrounding the central Master Knowledge Base and fluid operational pods."
                      className={`w-full h-auto object-contain transition-transform duration-500 ${
                        isZoomed ? 'scale-105' : 'hover:scale-[1.01]'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Floating click warning */}
                    {!isZoomed && (
                      <div className="absolute bottom-6 right-6 bg-navy/90 text-white font-mono text-[9px] uppercase tracking-widest px-3 py-1.5 rounded shadow-lg backdrop-blur-md opacity-0 hover:opacity-100 transition-opacity flex items-center gap-1.5">
                        <ZoomIn size={12} />
                        <span>Click to Zoom Blueprint</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-6 md:p-8 bg-white">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                      
                      {/* Left: Interactive Circular SVG Loop Progression */}
                      <div className="md:col-span-6 flex flex-col items-center justify-center relative">
                        <svg viewBox="0 0 500 500" className="w-full max-w-[340px] md:max-w-full h-auto select-none">
                          <defs>
                            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#C5A059" stopOpacity="1" />
                              <stop offset="100%" stopColor="#aa7c11" stopOpacity="1" />
                            </linearGradient>
                            <style>{`
                              @keyframes dash-flow {
                                to {
                                  stroke-dashoffset: -30;
                                }
                              }
                              .flow-active {
                                stroke-dasharray: 8, 5;
                                animation: dash-flow 1.5s linear infinite;
                              }
                              @keyframes mkb-pulse {
                                0%, 100% { transform: scale(1); opacity: 0.15; }
                                50% { transform: scale(1.1); opacity: 0.35; }
                              }
                              .pulse-ring {
                                transform-origin: 250px 250px;
                                animation: mkb-pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
                              }
                            `}</style>
                          </defs>

                          {/* Central Pulse */}
                          <circle cx="250" cy="250" r="50" className="pulse-ring" fill="#C5A059" fillOpacity={0.15} stroke="#C5A059" strokeOpacity={0.2} strokeWidth="1" />
                          <circle cx="250" cy="250" r="40" className="pulse-ring" fill="#C5A059" fillOpacity={0.1} />

                          {/* Neural Communication Lines from central MKB */}
                          {multiplierNodes.map((line, idx) => {
                            const isCurrent = activePhase === idx;
                            return (
                              <g key={idx}>
                                <line 
                                  x1="250" 
                                  y1="250" 
                                  x2={line.cx} 
                                  y2={line.cy} 
                                  stroke={isCurrent ? "#C5A059" : "#00172D"}
                                  strokeOpacity={isCurrent ? 0.45 : 0.08}
                                  strokeWidth="1.5"
                                  strokeDasharray="4 4"
                                />
                                {isCurrent && (
                                  <line 
                                    x1="250" 
                                    y1="250" 
                                    x2={line.cx} 
                                    y2={line.cy} 
                                    stroke="url(#goldGrad)"
                                    strokeWidth="2.5"
                                    className="flow-active"
                                    style={{ animationDirection: idx % 2 === 0 ? 'normal' : 'reverse' }}
                                  />
                                )}
                              </g>
                            );
                          })}

                          {/* Flowing Arcs connecting the 5 steps */}
                          {multiplierSegs.map((seg, sIdx) => {
                            const isCurrent = activePhase === sIdx;
                            return (
                              <g key={seg.key}>
                                <path
                                  d={seg.d}
                                  fill="none"
                                  stroke="#00172D"
                                  strokeOpacity={0.07}
                                  strokeWidth="3"
                                  strokeLinecap="round"
                                />
                                {isCurrent && (
                                  <path
                                    d={seg.d}
                                    fill="none"
                                    stroke="url(#goldGrad)"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                    className="flow-active"
                                  />
                                )}
                              </g>
                            );
                          })}

                          {/* Central Master Knowledge Base (MKB Core) */}
                          <circle cx="250" cy="250" r="34" fill="#00172D" stroke="#C5A059" strokeOpacity={0.5} strokeWidth="2" />
                          <text x="250" y="247" textAnchor="middle" className="font-mono text-[9px] font-bold tracking-widest font-bold" fill="#C5A059">MKB</text>
                          <text x="250" y="259" textAnchor="middle" className="font-mono text-[7px] font-medium tracking-wider" fill="#FFFFFF" fillOpacity={0.55}>DATABASE</text>

                          {/* Interactive Phase Indicator Nodes */}
                          {multiplierNodes.map((node, idx) => {
                            const isCurrent = activePhase === idx;
                            return (
                              <g 
                                key={idx} 
                                onClick={() => {
                                  setActivePhase(idx);
                                  setIsPlaying(false);
                                }}
                                className="cursor-pointer group"
                              >
                                {/* Target click area expansion */}
                                <circle cx={node.cx} cy={node.cy} r="35" fill="transparent" />

                                {/* Ring structure */}
                                <circle 
                                  cx={node.cx} 
                                  cy={node.cy} 
                                  r={isCurrent ? 24 : 18} 
                                  fill="#FFFFFF" 
                                  stroke={isCurrent ? "#C5A059" : "#00172D"}
                                  strokeOpacity={isCurrent ? 1 : 0.12}
                                  strokeWidth={isCurrent ? 2.5 : 1}
                                  className="transition-all duration-300 drop-shadow-sm group-hover:stroke-gold"
                                />

                                {/* Glowing node highlight */}
                                {isCurrent && (
                                  <circle 
                                    cx={node.cx} 
                                    cy={node.cy} 
                                    r="18" 
                                    fill="url(#goldGrad)"
                                    fillOpacity={0.15}
                                    className="transition-all duration-300"
                                  />
                                )}

                                {/* JetBrains Mono Number Indicator */}
                                <text 
                                  x={node.cx} 
                                  y={isCurrent ? node.cy + 4.5 : node.cy + 3.5} 
                                  textAnchor="middle" 
                                  className="font-mono transition-all duration-300 font-bold"
                                  fill={isCurrent ? "#C5A059" : "#00172D"}
                                  fillOpacity={isCurrent ? 1 : 0.6}
                                  fontSize={isCurrent ? 11 : 9}
                                >
                                  {node.num}
                                </text>

                                {/* Aesthetic label markers */}
                                <text
                                  x={node.xText}
                                  y={node.yText}
                                  textAnchor={node.anchor}
                                  className="font-sans tracking-widest uppercase transition-all duration-300 font-semibold text-[8px]"
                                  fill="#00172D"
                                  fillOpacity={isCurrent ? 1 : 0.45}
                                  fontSize={isCurrent ? 9.5 : 8}
                                >
                                  {node.label}
                                </text>
                              </g>
                            );
                          })}
                        </svg>

                        {/* Interactive Play/Pause Controller Panel */}
                        <div className="flex flex-col items-center gap-3 mt-4 w-full">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setIsPlaying(!isPlaying)}
                              className="p-2 w-9 h-9 rounded-full bg-navy/5 text-navy hover:bg-gold/15 hover:text-navy transition-colors flex items-center justify-center border border-navy/5"
                              title={isPlaying ? "Pause Automatic Cycle" : "Play Automatic Cycle"}
                            >
                              {isPlaying ? (
                                <span className="flex gap-0.5">
                                  <span className="w-1.5 h-3 bg-current rounded-full" />
                                  <span className="w-1.5 h-3 bg-current rounded-full" />
                                </span>
                              ) : (
                                <svg className="w-3 h-3 fill-current ml-0.5" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              )}
                            </button>

                            <button
                              onClick={() => {
                                setActivePhase(0);
                                setIsPlaying(true);
                              }}
                              className="p-2 w-9 h-9 rounded-full bg-navy/5 text-navy hover:bg-gold/15 hover:text-navy transition-colors flex items-center justify-center border border-navy/5"
                              title="Restart and Rerun Cycle"
                            >
                              <RotateCcw size={13} className="text-navy" />
                            </button>
                            
                            <div className="flex gap-1 bg-navy/[0.03] p-1 rounded-full border border-navy/5">
                              {corePillars.map((p, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => {
                                    setActivePhase(idx);
                                    setIsPlaying(false);
                                  }}
                                  className={`px-3 py-1 text-[9px] font-mono font-bold rounded-full transition-all uppercase tracking-wider ${
                                    activePhase === idx
                                      ? 'bg-gold text-navy shadow-sm'
                                      : 'text-navy/50 hover:text-navy/80 hover:bg-navy/5'
                                  }`}
                                >
                                  Ph {idx + 1}
                                </button>
                              ))}
                            </div>
                          </div>
                          <p className="text-[9px] font-mono text-navy/40 uppercase tracking-widest">
                            {isPlaying ? "🔄 Auto-Cycling System Loop (4.5s Interval)" : "💡 Manual Diagnostics Active"}
                          </p>
                        </div>
                      </div>

                      {/* Right: Dynamics Active Phase Portal Display */}
                      <div className="md:col-span-6 h-full">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activePhase}
                            initial={{ opacity: 0, x: 12 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -12 }}
                            transition={{ duration: 0.3 }}
                            className="p-5 md:p-6 bg-ivory/50 rounded-xl border border-gold/10 space-y-4 h-full flex flex-col justify-between"
                          >
                            <div className="space-y-4">
                              <div className="flex justify-between items-center pb-2 border-b border-navy/5">
                                <span className="font-mono text-[9px] text-[#a88a4c] uppercase tracking-widest font-black">PHASE DEPLOYED IN MULTIPLIER</span>
                                <span className={`text-[8.5px] font-mono font-bold tracking-widest px-2 py-0.5 border rounded uppercase ${corePillars[activePhase].color}`}>
                                  PHASE 0{corePillars[activePhase].step}
                                </span>
                              </div>

                              <div className="space-y-2">
                                <h3 className="text-lg font-serif text-navy font-bold uppercase tracking-tight">{corePillars[activePhase].title}</h3>
                                <p className="text-sm text-amber-900/90 font-serif italic">{corePillars[activePhase].subtitle}</p>
                                <p className="text-xs text-navy/70 leading-relaxed font-sans">{corePillars[activePhase].desc}</p>
                              </div>
                            </div>

                            <div className="space-y-2.5 pt-3 border-t border-navy/5">
                              <span className="text-[9px] font-mono text-gold block uppercase tracking-wider font-extrabold">Active Deliverables & Telemetry Logs:</span>
                              <div className="grid grid-cols-1 gap-2">
                                {corePillars[activePhase].metrics.split(', ').map((metric, mIdx) => (
                                  <div key={mIdx} className="flex gap-2.5 items-center text-xs text-navy/80 bg-white/50 hover:bg-white p-2 border border-navy/5 rounded-lg transition-colors">
                                    <Check size={11} className="text-gold shrink-0" />
                                    <span className="font-mono text-[10px] leading-tight font-medium text-navy/70">{metric}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="pt-3 flex items-center justify-between text-[9px] font-mono text-navy/40">
                              <div className="flex items-center gap-1.5 font-bold text-gold">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
                                <span>MKB PORTAL SECURED</span>
                              </div>
                              <span>UNIT ID // LX-{corePillars[activePhase].title.toUpperCase().slice(0, 3).replace(/\s/g, 'X')}-2026</span>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Disclaimer & Telemetry note */}
            <div className="font-mono text-[10px] text-navy/40 flex items-center justify-between px-2">
              <span>SYSTEM MAP REVISION v4.2 // MULTIPLIER CYCLE ACTIVE INTELLIGENCE MAP</span>
              <span>CONFIDENTIAL - EXCLUSIVE CLIENT PORTAL VIEW</span>
            </div>
          </div>

          {/* Right Block: Explanatory Breakdown */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-28">
            <div className="p-6 bg-ivory border border-gold/15 rounded-xl space-y-6">
              <span className="caps-label text-[11px] text-[#a88a4c] block font-mono">Stewardship Principle</span>
              <p className="text-sm font-serif italic text-navy/80 leading-relaxed">
                “Brand clarity isn't cataloged artwork—it is the supreme catalyst. Clear branding improves your creators' output; spectacular assets cut through noisy media bids; audience feedback fuels deep intelligence; systematic optimization deletes digital friction; and flawless customer delivery drives unshakeable LTV.”
              </p>
              <div className="flex gap-2.5 items-start mt-4 pt-4 border-t border-navy/5 text-xs text-navy/70 leading-relaxed font-sans">
                <ShieldCheck size={16} className="text-gold shrink-0 mt-0.5" />
                <span>
                  <strong>Closed-Loop Compounding:</strong> Every consumer transaction, checkout speed metric, and asset CTR is logged into the MKB container directly, keeping all creative efforts mathematically optimized.
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <span className="caps-label text-[11px] text-navy/50 tracking-wider font-mono">The Connectivity Layers</span>
              <div className="space-y-3">
                {[
                  { title: "Fixed Infrastructure", desc: "Your branding guidelines, core value propositions, master assets, and database telemetry containers are absolute bedrock." },
                  { title: "Fluid Execution Pods", desc: "Specialist clusters (Strategy, Design, Performance, Copywriting) execute agile brand updates without silos." },
                  { title: "Master Knowledge Base", desc: "Our centralized intelligence system holding all customer segments, historical responses, brand vectors, and active campaign variables." }
                ].map((layer, j) => (
                  <div key={j} className="p-4 border border-navy/5 bg-navy/[0.01] rounded-xl space-y-1">
                    <h4 className="text-xs font-bold text-navy uppercase tracking-tight">{layer.title}</h4>
                    <p className="text-[11px] leading-relaxed text-navy/60">{layer.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Deep-Dive Segments Section */}
      <section className="py-20 px-[5vw] max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="caps-label text-gold font-mono">THE COMPREHENSIVE MULTIPLIER ENGINE</span>
          <h2 className="text-3xl font-serif text-black uppercase tracking-tight">Five Phases of Compounding Growth</h2>
          <p className="text-sm text-navy/60 leading-relaxed font-sans">
            The operational engine scales with systematic checkpoints, ensuring brand guidelines, assets, media selection, targeting updates, and loyalty rewards compound automatically.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {corePillars.map((pillar, idx) => (
            <div key={idx} className="bg-white border border-navy/10 rounded-xl p-8 space-y-6 flex flex-col justify-between hover:border-gold/40 hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-serif text-gold font-light italic">Phase 0{pillar.step}</span>
                  <span className={`text-[10px] font-mono font-bold tracking-widest px-2 py-0.5 border rounded uppercase ${pillar.color}`}>
                    P0{pillar.step}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-navy uppercase tracking-tight">{pillar.title}</h3>
                  <p className="text-xs text-amber-800 font-serif italic text-xs block leading-tight">{pillar.subtitle}</p>
                  <p className="text-[11.5px] text-navy/70 leading-relaxed font-sans">{pillar.desc}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-navy/5 space-y-2 mt-auto">
                <span className="text-[9px] font-mono text-[#a88a4c] block uppercase tracking-wider font-semibold">Active Metrics / Deliverables:</span>
                <p className="text-[10px] font-mono text-navy/60 leading-tight italic">{pillar.metrics}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="bg-navy rounded-2xl p-8 md:p-12 text-center text-white border border-gold/30 space-y-6 max-w-4xl mx-auto shadow-lux-navy">
          <div className="space-y-3">
            <span className="text-gold text-[10px] tracking-[0.3em] font-bold uppercase font-mono">BRING THIS MULTIPLIER BLUEPRINT TO YOUR BRAND</span>
            <h3 className="text-2xl md:text-3xl font-serif uppercase">Ready to install the Luxbury Operating Model?</h3>
            <p className="text-xs md:text-sm text-white/75 max-w-2xl mx-auto font-sans">
              Connect your brand clarity, creative assets, media selection workflow, and database telemetry into a high-performance, compounding growth engine under senior operating stewards.
            </p>
          </div>
          <div className="pt-2">
            <button 
              onClick={onContactClick}
              className="btn-primary"
            >
              <span className="text-[10px] tracking-[0.18em]">REQUEST CO-BRANDED INTEGRATION</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

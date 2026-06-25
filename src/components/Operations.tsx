import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronUp, Database, Cpu, Shuffle, Layers, Sparkles, Server, Check, Activity, RefreshCw } from 'lucide-react';

export default function Operations() {
  const navigate = useNavigate();

  // State for interactive workflow presentation
  const [selectedPodIdx, setSelectedPodIdx] = useState<number | null>(0); // Pre-select first pod
  const [selectedModuleIdx, setSelectedModuleIdx] = useState<number | null>(0); // Pre-select first module

  // 6 Solution Cards mapping to original problems
  const solutions = [
    {
      num: "01",
      title: "CLEARER POSITIONING",
      problem: "Positioning is unclear.",
      how: "Luxbury clarifies the customer, category, competitive context, brand promise, message, and reason to choose. This gives every campaign a sharper strategic foundation before money is spent in market.",
      outcome: "The business knows what it stands for, who it is trying to reach, and why the customer should care."
    },
    {
      num: "02",
      title: "CREATIVE THAT COMPOUNDS",
      problem: "Creative does not compound.",
      how: "Luxbury turns the brand idea into a consistent creative system across campaigns, assets, content, offers, and customer touchpoints. Work is not produced as isolated pieces; it is built to create memory, trust, recognition, and demand over time.",
      outcome: "The brand becomes easier to remember, easier to trust, and more efficient to sell."
    },
    {
      num: "03",
      title: "MEDIA CONNECTED TO BRAND VALUE",
      problem: "Media chases activity.",
      how: "Luxbury connects paid, owned, earned, and direct channels to the brand strategy, customer intent, commercial priorities, and margin logic. Media is not treated as a click machine; it becomes the distribution layer for a stronger business idea.",
      outcome: "Spend is more focused, demand is better qualified, and performance has a stronger brand signal behind it."
    },
    {
      num: "04",
      title: "DATA USED FOR DECISIONS",
      problem: "Data is trapped or underused.",
      how: "Luxbury organizes customer, campaign, creative, channel, and performance data so it can inform practical decisions. This can work with existing systems, traditional CDP structures, or composable CDP environments, minimizing disruption while improving how the business learns from customer behavior.",
      outcome: "Data becomes useful to marketers, operators, and leadership — not just something stored in disconnected systems."
    },
    {
      num: "05",
      title: "MEASUREMENT THAT GUIDES LEADERSHIP",
      problem: "Measurement does not guide leadership.",
      how: "Luxbury measures activity against commercial impact, brand progress, customer response, and decision value. Reporting is designed to show what to keep, cut, scale, refine, or test next.",
      outcome: "Leadership gets a clearer view of what is working, what is wasting money, and where growth is most likely to come from."
    },
    {
      num: "06",
      title: "A SYSTEM THAT LEARNS",
      problem: "The system does not learn.",
      how: "Luxbury closes the loop between strategy, creative, media, customer data, and results. Each campaign improves the next one. Insights do not stay trapped in reports; they are fed back into positioning, creative direction, audience selection, channel planning, and execution.",
      outcome: "Marketing becomes a compounding operating system, not a series of disconnected campaigns."
    }
  ];

  // Simplified 4-Part Operating Model
  const phases = [
    {
      id: "I",
      phase: "PHASE I",
      title: "DIFFERENTIATION",
      copy: "Clarify the customer, category, positioning, message, brand value, and reason to choose.",
      solves: "Unclear positioning.",
      creates: "A sharper strategic foundation for all marketing activity.",
      href: "/differentiation"
    },
    {
      id: "II",
      phase: "PHASE II",
      title: "CREATIVE",
      copy: "Build the creative system, assets, campaigns, workflows, content, and customer touchpoints needed to execute properly.",
      solves: "Inconsistent creative and disconnected execution.",
      creates: "A repeatable operating layer for producing work that is consistent, useful, and commercially relevant.",
      href: "/operations"
    },
    {
      id: "III",
      phase: "PHASE III",
      title: "DEMAND",
      copy: "Activate the right channels across media, advertising, search, social, PR, email, events, partnerships, and direct customer communication.",
      solves: "Media operating in isolation.",
      creates: "A connected demand engine where spend, message, audience, and business priorities work together.",
      href: "/demand"
    },
    {
      id: "IV",
      phase: "PHASE IV",
      title: "MULTIPLIER",
      copy: "Measure what happened, understand what mattered, and make the next decision stronger.",
      solves: "Weak measurement, underused data, and poor learning loops.",
      creates: "A feedback system that improves brand value, media efficiency, customer understanding, and commercial performance over time.",
      href: "/multiplier"
    }
  ];

  // Ensure all solution cards are expanded by default so the section is fully completed and readable on load, while preserving interactive collapse control
  const [expandedCards, setExpandedCards] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
    3: true,
    4: true,
    5: true
  });

  const toggleCard = (index: number) => {
    setExpandedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const isAllExpanded = Object.values(expandedCards).filter(Boolean).length === 6;

  const toggleAll = () => {
    if (isAllExpanded) {
      setExpandedCards({
        0: false,
        1: false,
        2: false,
        3: false,
        4: false,
        5: false
      });
    } else {
      setExpandedCards({
        0: true,
        1: true,
        2: true,
        3: true,
        4: true,
        5: true
      });
    }
  };

  const podsList = [
    {
      num: "01",
      title: "Strategy Pod",
      desc: "Defines the commercial direction, customer priorities, and growth focus.",
      explanation: "This pod aligns marketing efforts with long-term commercial goals, ensuring and allocating budget to high-leverage activities first.",
      example: "Aligning a brand launch or expansion target with exact Customer Acquisition Cost (CAC) thresholds and Lifetime Value (LTV) guardrails.",
      inputs: "Commercial goals, target unit-economics, high-level legacy data.",
      outputs: "Strategic mandate briefs, budget allocations by cohort, target definitions."
    },
    {
      num: "02",
      title: "Brand Pod",
      desc: "Protects positioning, messaging, identity, and brand consistency.",
      explanation: "Audits, updates, and protects the core visual identity, voice tones, and brand positioning boundaries across channels.",
      example: "Verifying that creative materials do not deviate from the core 'High-Performance Brand Stewards' premium visual tone.",
      inputs: "Brand positioning, design manuals, messaging guardrails, market data.",
      outputs: "Tone compliance checkmarks, brand assets approvals, refined style definitions."
    },
    {
      num: "03",
      title: "Creative Pod",
      desc: "Turns strategy into campaigns, content, design, copy, and assets.",
      explanation: "The factory where copywriters, visual designers, and system architects craft brand-compliant marketing assets.",
      example: "Producing a library of dynamic performance advertising graphics that directly connect to target customer pain points.",
      inputs: "Creative brief, audience target insights, specific layout specifications.",
      outputs: "Completed ad formats, text scripts, landing page designs."
    },
    {
      num: "04",
      title: "Campaign & Media Pod",
      desc: "Plans channel mix, campaign structure, timing, offers, and activation.",
      explanation: "Maps campaign delivery, sets channel spending splits, and oversees targeted distribution frameworks.",
      example: "Configuring multi-platform ad campaign architectures, launch day pacing, and remarketing audiences.",
      inputs: "Creative outputs, campaign budgets, audience criteria, historical benchmarks.",
      outputs: "Media distribution plan, platform structure map, budget scheduling tracker."
    },
    {
      num: "05",
      title: "Performance Pod",
      desc: "Tracks results, reads signals, identifies what to improve, and guides optimization.",
      explanation: "Monitors active performance metrics and makes live configuration adjustments for continuous efficiency.",
      example: "Sensing high ad-frequency fatigue, automatically shifting spend to fresher creative assets, or re-bidding on high-value terms.",
      inputs: "Real-time media feeds, clickstream trails, conversion events log.",
      outputs: "Live channel allocations, updated bids, optimization logs."
    },
    {
      num: "06",
      title: "Support / Production Pod",
      desc: "Coordinates execution support, production needs, approvals, and delivery.",
      explanation: "Handles operational support, checks legal compliance, prepares final files, and manages the delivery workspace pipelines.",
      example: "Ensuring video codecs, typography files, and legal disclaimers are pixel-perfect and ready for deployment.",
      inputs: "Raw creative drafts, delivery specifications, compliance criteria.",
      outputs: "Flight-ready certified assets, deployment manifests, final approvals."
    },
    {
      num: "07",
      title: "Data Engineering Pod",
      desc: "Manages ingestion, schema mapping, and secure warehouse integration.",
      explanation: "Setup the CDP pipelines, clean incoming traffic telemetry, and verify API connectivity.",
      example: "Connecting real-time POS purchase trails with the Snowflake database through a composable data flow.",
      inputs: "Raw API logs, database access profiles, encryption schemas.",
      outputs: "Unified profiles table, optimized query routes, API green-lights."
    },
    {
      num: "08",
      title: "AI Stewards Pod",
      desc: "Deploys language models, predictive signals, and auto-optimization.",
      explanation: "Coordinates with the Master Knowledge Base (MKB) to automate copy variations and model customer churn risk.",
      example: "Fine-tuning a system model to synthesize fresh social media hooks matching visual equity.",
      inputs: "MKB documents, historical high-performing copy, feedback loop logs.",
      outputs: "Engine generated content blueprints, churn warning indicators, prediction tables."
    }
  ];

  const modulesList = [
    {
      num: "01",
      title: "Research & Positioning",
      desc: "Understand the market, customer, segments, category, and opportunity.",
      explanation: "The core starting point for establishing why you should be chosen over alternatives in the market.",
      example: "Unveiling whitespace in a crowded premium landscape to draft a high-intent messaging pillar.",
      inputs: "Competitive reports, stakeholder audits, customer surveys.",
      outputs: "Positioning framework, customer profiles, competitive brief."
    },
    {
      num: "02",
      title: "Brand ID & Guardrails",
      desc: "Define the brand, messaging, visual system, tone, rules, and decision boundaries.",
      explanation: "Establishes a solid language, look, and stylebook that guarantees consistency without slow reviews.",
      example: "Packaging digital styleboards, copywriting blocks, and image rules into a single accessible portal.",
      inputs: "Positioning vectors, historical style assets, creative voice targets.",
      outputs: "Brand playbook, design rules, core copywriting code."
    },
    {
      num: "03",
      title: "Creative Studio",
      desc: "Create campaigns, content, design, copy, offers, landing pages, and assets.",
      explanation: "Brings designs to life physically and digitally through bespoke visual art, copy, and layout structures.",
      example: "Publishing a modern conversion-optimized custom landing page for targeted search ad campaigns.",
      inputs: "Playbook rules, creative brief, modular template grids.",
      outputs: "Deployable high-fidelity assets, high-impact landing pages, graphic ad elements."
    },
    {
      num: "04",
      title: "Campaign Planner",
      desc: "Turn strategy into channel plans, timelines, budgets, briefs, offers, and KPIs.",
      explanation: "Structures budgets, timelines, and asset distribution so everyone knows exactly when things launch.",
      example: "A clear seasonal flight map detailing weekly performance targets, bid ranges, and audience cohorts.",
      inputs: "Studio proofs, media directives, historic cost performance guides.",
      outputs: "Campaign timeline maps, budget sheets, target sheets."
    },
    {
      num: "05",
      title: "Media & Distribution",
      desc: "Launch and manage paid, owned, earned, partner, and direct channels.",
      explanation: "Activates and scales campaigns in real-time across search, social, PR, direct mail, and partner platforms.",
      example: "Directing high-relevance search bids and social media targeting to reach high-value buyers.",
      inputs: "Completed campaign timelines, tracking parameters, verified assets.",
      outputs: "Active pipelines, direct engagement indicators, marketing touchpoints."
    },
    {
      num: "06",
      title: "Measurement & Insights",
      desc: "Track results, learn what matters, optimize performance, and feed insight back into strategy.",
      explanation: "Closes the learning loop by translating downstream performance metrics right back into top-of-funnel strategy.",
      example: "Assessing multi-touch attribution reports to realize Top-Of-Funnel brand investments are driving long-term enterprise goals.",
      inputs: "Sales receipts, dynamic tracking reports, digital conversion metrics.",
      outputs: "Performance dashboard, core strategic focus, continuous improvement roadmap."
    }
  ];

  const dataFlowSteps = [
    {
      num: "1",
      title: "CDP",
      desc: "Either CDP securely feeds Luxbury with customer data."
    },
    {
      num: "2",
      title: "Luxbury Ingests",
      desc: "Data is securely ingested, structured, and prepared for intelligence."
    },
    {
      num: "3",
      title: "AI & Specialists Analyze",
      desc: "Generate insights, segments, signals, and strategic implications."
    },
    {
      num: "4",
      title: "Strategy & Activation",
      desc: "Insights turn into plans, creative direction, channel decisions, and campaign briefs."
    },
    {
      num: "5",
      title: "Activate to Destination",
      desc: "Campaigns go live across the right channels and customer touchpoints."
    },
    {
      num: "6",
      title: "Results Flow Back",
      desc: "Performance data returns to the CDP and Luxbury for measurement, optimization, and the next decision."
    }
  ];

  return (
    <section id="process" className="bg-white text-navy section-padding border-y border-navy/5">
      <div className="max-w-screen-2xl mx-auto space-y-24">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="caps-label text-gold">THE LUXBURY SOLUTION</span>
            <h2 className="title-lg tracking-tight">
              One steward.<br />
              One system.<br />
              Better marketing decisions.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6 pt-2 lg:pt-8">
            <p className="text-xl md:text-2xl text-navy/90 font-sans font-light leading-relaxed">
              Luxbury turns fragmented marketing into one connected operating model.
            </p>
            <div className="space-y-4 text-navy/70 leading-relaxed font-sans text-base md:text-lg">
              <p>
                It does not add another agency, platform, or vendor layer. It gives leadership a disciplined way to define the brand, produce consistent market-facing work, activate demand, use customer data, measure impact, and improve the next decision.
              </p>
              <p className="text-navy font-semibold">
                Where the modern marketing problem is fragmentation, the Luxbury solution is integration: the right strategy, the right work, the right channels, the right data, and the right learning process moving together.
              </p>
            </div>
          </div>
        </div>

        {/* Six Solution Cards */}
        <div className="space-y-8">
          <div className="border-b border-navy/10 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
            <span className="caps-label text-[11px] text-navy/55 tracking-widest">
              Mapping Solutions directly to the six fragmentation issues
            </span>
            <button 
              onClick={toggleAll}
              className="font-mono text-[10px] tracking-widest font-bold text-gold hover:text-navy uppercase transition-colors"
            >
              {isAllExpanded ? "[ Collapse All ]" : "[ Expand All ]"}
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((sol, idx) => {
              const isOpen = !!expandedCards[idx];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="bg-ivory border border-gold/15 hover:border-gold/35 rounded-xl p-8 flex flex-col justify-between transition-all duration-300 shadow-lux-ivory cursor-pointer group"
                  onClick={() => toggleCard(idx)}
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="font-mono text-xs tracking-wider text-gold font-semibold">{sol.num}</span>
                      <span className="text-navy/40 group-hover:text-gold transition-colors">
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg md:text-xl font-serif text-navy font-bold tracking-tight mb-2 group-hover:text-gold transition-colors">
                        {sol.title}
                      </h3>
                      <div className="text-xs text-navy/50 uppercase tracking-widest font-sans mb-1">
                        Problem solved:
                      </div>
                      <p className="text-sm font-sans text-red-700/85 font-medium">
                        {sol.problem}
                      </p>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden space-y-4 pt-4 border-t border-navy/10"
                        >
                          <div>
                            <div className="text-xs text-navy/50 uppercase tracking-widest font-sans mb-1">
                              How Luxbury solves it:
                            </div>
                            <p className="text-sm font-sans text-navy/80 leading-relaxed">
                              {sol.how}
                            </p>
                          </div>
                          <div>
                            <div className="text-xs text-gold uppercase tracking-widest font-sans mb-1 font-semibold">
                              Outcome:
                            </div>
                            <p className="text-sm font-serif text-navy italic leading-relaxed">
                              {sol.outcome}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  
                  {!isOpen && (
                    <div className="pt-4 text-xs font-sans text-navy/40 group-hover:text-navy/70 flex items-center gap-1.5 transition-colors mt-2">
                      <span>Click to view solution details</span>
                      <ArrowRight size={12} className="opacity-60" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ======================================================== */}
        {/* HOW LUXBURY WORKS SECTION */}
        {/* ======================================================== */}
        <div id="how-it-works" className="pt-16 border-t border-navy/10 space-y-16">
          <div className="text-center space-y-4 max-w-4xl mx-auto">
            <span className="caps-label text-gold">SYSTEM OVERVIEW</span>
            <h2 className="text-3xl md:text-5xl font-serif text-navy tracking-tight uppercase">HOW LUXBURY WORKS</h2>
            <p className="text-lg md:text-xl text-navy/70 font-sans leading-relaxed max-w-3xl mx-auto">
              One connected operating model: customer data enters the system, specialists and AI stewards shape the work, campaigns activate across channels, and results feed the next cycle.
            </p>
          </div>

          {/* THE THREE PANEL OPERATING VISUAL FLOW */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            
            {/* 1. DATA SOURCES Panel */}
            <div 
              onClick={() => navigate('/cdp-comparison')}
              className="lg:col-span-3 flex flex-col justify-between space-y-8 bg-ivory/50 border border-navy/10 hover:border-gold/50 hover:bg-ivory/80 cursor-pointer p-8 rounded-2xl relative transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group/datapanel"
            >
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <Database size={16} className="text-gold group-hover/datapanel:scale-110 transition-transform" />
                      <span className="caps-label text-[12px] text-navy font-bold tracking-widest">1. DATA SOURCES</span>
                    </div>
                    <span className="font-mono text-[9px] text-gold font-bold opacity-75 group-hover/datapanel:opacity-100 transition-opacity whitespace-nowrap">
                      [ VIEW ]
                    </span>
                  </div>
                  <p className="text-xs text-navy/60 font-sans">
                    Secure and unified customer entry points. Click to compare architectures.
                  </p>
                </div>

                {/* CDP Options */}
                <div className="space-y-3">
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/cdp-comparison?view=traditional');
                    }}
                    className="border border-navy/10 bg-white p-4 rounded-xl shadow-sm cursor-pointer hover:border-gold/55 hover:bg-gold/[0.02] hover:-translate-y-0.5 transition-all duration-200 group/trad"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                        <h4 className="text-xs font-mono font-bold text-navy uppercase tracking-wider group-hover/trad:text-gold transition-colors">Traditional CDP</h4>
                      </div>
                      <ArrowRight size={10} className="text-navy/20 group-hover/trad:text-gold group-hover/trad:translate-x-0.5 transition-all" />
                    </div>
                    <p className="text-[11px] leading-relaxed text-navy/70">
                      Data is warehoused and processed within Luxbury.
                    </p>
                  </div>

                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/cdp-comparison?view=composable');
                    }}
                    className="border border-navy/10 bg-white p-4 rounded-xl shadow-sm cursor-pointer hover:border-navy/40 hover:bg-navy/[0.01] hover:-translate-y-0.5 transition-all duration-200 group/comp"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-navy/40" />
                        <h4 className="text-xs font-mono font-bold text-navy uppercase tracking-wider group-hover/comp:text-gold transition-colors">Composable CDP</h4>
                      </div>
                      <ArrowRight size={10} className="text-navy/20 group-hover/comp:text-gold group-hover/comp:translate-x-0.5 transition-all" />
                    </div>
                    <p className="text-[11px] leading-relaxed text-navy/70">
                      Data is warehoused and processed in the customer’s cloud.
                    </p>
                  </div>
                </div>

                {/* Source Streams list */}
                <div className="space-y-3 pt-4 border-t border-navy/10">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#a88a4c] block font-bold">Source Streams</span>
                  <div className="grid grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2 text-xs font-mono text-navy/80">
                    {[
                      { name: "Web & App", short: "WEB" },
                      { name: "CRM Data", short: "CRM" },
                      { name: "POS / Orders", short: "POS" },
                      { name: "Email & SMS", short: "MESS" },
                      { name: "In-Store Activity", short: "RETAIL" },
                      { name: "Support / CRM", short: "HELP" },
                      { name: "Third-Party", short: "EXT" }
                    ].map((source, index) => (
                      <div key={index} className="border border-navy/5 bg-navy/[0.02] px-2 py-1.5 rounded text-[10px] lg:text-[11px] leading-none uppercase flex items-center justify-between">
                        <span className="truncate">{source.name}</span>
                        <span className="text-[8px] bg-navy/5 text-navy/60 px-1 rounded font-normal shrink-0">{source.short}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* System Data Flow Sequence inside Data Sources */}
                <div className="space-y-4 pt-4 border-t border-navy/10">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gold block font-bold">INTEGRATED DATA FLOW</span>
                  <div className="space-y-3.5">
                    {dataFlowSteps.map((step, idx) => {
                      const isCdpStep = idx === 0;
                      return (
                        <div 
                          key={idx}
                          onClick={(e) => {
                            if (isCdpStep) {
                              e.stopPropagation();
                              navigate('/cdp-comparison');
                            }
                          }}
                          className={`flex gap-3 text-left relative group/flow-step ${
                            isCdpStep ? "cursor-pointer" : ""
                          }`}
                        >
                          <div className="flex flex-col items-center">
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center text-[9px] font-mono font-bold transition-all duration-300 shrink-0 ${
                              isCdpStep 
                                ? "bg-gold border-gold text-navy shadow-xs group-hover/flow-step:bg-navy group-hover/flow-step:text-white"
                                : "bg-white border-navy/10 text-navy group-hover/flow-step:border-gold group-hover/flow-step:text-gold"
                            }`}>
                              {step.num}
                            </div>
                            {idx < dataFlowSteps.length - 1 && (
                              <div className="w-[1px] bg-navy/10 flex-grow my-1.5 min-h-[16px]" />
                            )}
                          </div>
                          
                          <div className="flex-grow space-y-0.5">
                            <h5 className={`text-[10.5px] font-sans font-bold uppercase tracking-tight leading-none ${
                              isCdpStep ? "text-gold group-hover/flow-step:text-navy transition-colors" : "text-navy"
                            }`}>
                              {step.title}
                            </h5>
                            <p className="text-[10px] text-navy/60 leading-normal font-sans">
                              {step.desc}
                            </p>
                            {isCdpStep && (
                              <span className="text-[8px] text-gold font-mono uppercase font-semibold tracking-wider block group-hover/flow-step:underline">
                                Compare models →
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-navy/10 mt-auto">
                <p className="text-[11px] font-sans text-navy/65 italic leading-relaxed">
                  Either CDP option securely feeds Luxbury with unified customer insight and context.
                </p>
              </div>
            </div>


            {/* 2. THE MARKETING ENGINE Panel */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8 border-y lg:border-y-0 lg:border-x border-navy/10 px-0 lg:px-8 py-8 lg:py-0">
              <div className="space-y-8">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Cpu size={16} className="text-gold" />
                      <span className="caps-label text-[12px] text-navy font-bold tracking-widest">2. THE MARKETING ENGINE</span>
                    </div>
                    <span className="text-[10px] font-mono text-navy/50 bg-navy/5 px-2 py-0.5 rounded uppercase hidden sm:inline-block">Specialist + AI</span>
                  </div>
                  <p className="text-xs text-navy/60 font-sans mt-2">
                    Specialists and AI stewards work together across the full process. Click on items to inspect.
                  </p>
                </div>

                {/* THE 4 LAYERS (HEADINGS) */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-navy/5 pb-2">
                    <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-navy/50">Core Structural Layers</span>
                    <span className="text-[9px] font-mono tracking-wider text-gold uppercase">[ Architecture ]</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-navy">
                    {[
                      { name: "Differentiation", num: "I", href: "/differentiation" },
                      { name: "Creative", num: "II", href: "/operations" },
                      { name: "Demand", num: "III", href: "/demand" },
                      { name: "Multiplier", num: "IV", href: "/multiplier" }
                    ].map((layer, idx) => (
                      <div 
                        key={idx} 
                        onClick={() => navigate(layer.href)}
                        className="bg-ivory/50 border border-navy/10 hover:border-gold/50 rounded-lg p-2.5 transition-all duration-300 relative group/layer cursor-pointer flex flex-col justify-center items-center"
                      >
                        <span className="text-[9px] font-mono text-gold group-hover/layer:scale-105 transition-transform">{layer.num}</span>
                        <span className="text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-tight text-navy">{layer.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* MODULES EXECUTION SEQUENCE */}
                <div className="space-y-4 pt-4 border-t border-navy/5">
                  <div className="flex items-center justify-between border-b border-navy/5 pb-2">
                    <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-navy/50">Modular Execution Sequence</span>
                    <span className="text-[9px] font-mono tracking-wider text-gold uppercase">[ Pipeline View ]</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {modulesList.map((mod, idx) => {
                      const isSelected = selectedModuleIdx === idx;
                      return (
                        <div
                          key={idx}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedModuleIdx(selectedModuleIdx === idx ? null : idx)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              setSelectedModuleIdx(selectedModuleIdx === idx ? null : idx);
                            }
                          }}
                          className={`p-3 rounded-lg border text-left cursor-pointer transition-all duration-200 select-none flex flex-col justify-between h-[90px] ${
                            isSelected 
                            ? "bg-navy border-gold text-white shadow-md ring-1 ring-gold/20" 
                            : "bg-white border-navy/10 hover:border-gold/50 text-navy shadow-sm"
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span className={`text-[10px] font-mono ${isSelected ? "text-gold" : "text-navy/40"}`}>{mod.num}</span>
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />}
                          </div>
                          <div>
                            <h5 className="text-[10px] font-sans font-bold tracking-tight leading-tight uppercase line-clamp-2">{mod.title}</h5>
                            <span className="text-[8px] opacity-75 inline-block mt-0.5 font-mono uppercase tracking-tighter">Step {idx + 1}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Modular Inspector panel */}
                  <AnimatePresence mode="wait">
                    {selectedModuleIdx !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.2 }}
                        className="bg-navy text-white rounded-xl p-5 border border-gold/20 shadow-md space-y-3 relative text-xs"
                      >
                        <div className="flex justify-between items-center border-b border-white/10 pb-2">
                          <span className="text-[9px] font-mono text-gold uppercase tracking-wider">Active Module Task // Step 0{selectedModuleIdx+1}</span>
                          <span className="text-[11px] font-serif font-bold text-white">{modulesList[selectedModuleIdx].title}</span>
                        </div>
                        <p className="text-[11.5px] leading-relaxed text-white/80 font-sans">
                          {modulesList[selectedModuleIdx].explanation}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px] pt-1">
                          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 space-y-1">
                            <span className="text-[9px] font-mono text-gold/80 block uppercase">Technical Inputs</span>
                            <p className="text-white/70 leading-normal font-sans italic">{modulesList[selectedModuleIdx].inputs}</p>
                          </div>
                          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 space-y-1">
                            <span className="text-[9px] font-mono text-gold/80 block uppercase">Technical Outputs</span>
                            <p className="text-white/70 leading-normal font-sans italic">{modulesList[selectedModuleIdx].outputs}</p>
                          </div>
                        </div>
                        <div className="bg-gold/5 p-2.5 rounded-lg border border-gold/10 text-[10.5px] text-gold/90 font-mono italic">
                          <strong className="not-italic text-white">Application Example:</strong> {modulesList[selectedModuleIdx].example}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* THE 8 CORE PODS */}
                <div className="space-y-4 pt-4 border-t border-navy/5">
                  <div className="flex items-center justify-between border-b border-navy/5 pb-2">
                    <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-navy/50">Core Operational Pods</span>
                    <span className="text-[9px] font-mono tracking-wider text-gold uppercase">[ Select to Inspect ]</span>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {podsList.map((pod, idx) => {
                      const isSelected = selectedPodIdx === idx;
                      return (
                        <div
                          key={idx}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedPodIdx(selectedPodIdx === idx ? null : idx)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              setSelectedPodIdx(selectedPodIdx === idx ? null : idx);
                            }
                          }}
                          className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all duration-200 select-none flex flex-col justify-between h-[85px] relative ${
                            isSelected 
                            ? "bg-navy border-gold text-white shadow-md ring-1 ring-gold/20" 
                            : "bg-ivory/30 border-navy/10 hover:border-gold/50 text-navy"
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <span className={`text-[10px] font-mono ${isSelected ? "text-gold" : "text-navy/40"}`}>{pod.num}</span>
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />}
                          </div>
                          <div>
                            <h5 className="text-[10.5px] font-sans font-bold tracking-tight leading-tight uppercase truncate">{pod.title}</h5>
                            <p className={`text-[9px] truncate ${isSelected ? "text-white/60" : "text-navy/50"}`}>{pod.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Pod Inspector panel */}
                  <AnimatePresence mode="wait">
                    {selectedPodIdx !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.2 }}
                        className="bg-navy text-white rounded-xl p-5 border border-gold/20 shadow-md space-y-3 relative text-xs"
                      >
                        <div className="flex justify-between items-center border-b border-white/10 pb-2">
                          <span className="text-[9px] font-mono text-gold uppercase tracking-wider">Active Pod Profile // {podsList[selectedPodIdx].num}</span>
                          <span className="text-[11px] font-serif font-bold text-white">{podsList[selectedPodIdx].title}</span>
                        </div>
                        <p className="text-[11.5px] leading-relaxed text-white/80 font-sans">
                          {podsList[selectedPodIdx].explanation}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px] pt-1">
                          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 space-y-1">
                            <span className="text-[9px] font-mono text-gold/80 block uppercase">Inbound Context</span>
                            <p className="text-white/70 leading-normal font-sans italic">{podsList[selectedPodIdx].inputs}</p>
                          </div>
                          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 space-y-1">
                            <span className="text-[9px] font-mono text-gold/80 block uppercase">Outbound Deliverables</span>
                            <p className="text-white/70 leading-normal font-sans italic">{podsList[selectedPodIdx].outputs}</p>
                          </div>
                        </div>
                        <div className="bg-gold/5 p-2.5 rounded-lg border border-gold/10 text-[10.5px] text-gold/90 font-mono italic">
                          <strong className="not-italic text-white">Practical Instance:</strong> {podsList[selectedPodIdx].example}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-col sm:flex-row justify-between items-center pt-2 text-[10px] text-navy/40 font-mono gap-2">
                    <span className="flex items-center gap-1">
                      <RefreshCw size={10} className="animate-spin duration-3000 text-gold" style={{ animationDuration: '6s' }} />
                      Measurement loops back to Positioning step to optimize.
                    </span>
                    <span className="uppercase text-navy/60 font-semibold text-[9px] tracking-widest text-right">
                      Managed by Luxbury’s Brand Stewardship
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-navy/10 mt-auto bg-ivory/20 -mx-4 lg:-mx-8 px-4 lg:px-8 pb-1 text-center">
                <p className="text-[11px] font-sans text-navy/65 italic leading-relaxed">
                  "Insights, optimization, approvals, and new briefs feed the next cycle."
                </p>
              </div>
            </div>


            {/* 3. DESTINATION + OUTCOMES Panel */}
            <div className="lg:col-span-3 flex flex-col justify-between space-y-8 bg-ivory/50 border border-navy/10 p-8 rounded-2xl relative col-span-1">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Layers size={16} className="text-gold" />
                    <span className="caps-label text-[12px] text-navy font-bold tracking-widest">3. DESTINATION</span>
                  </div>
                  <p className="text-xs text-navy/60 font-sans">
                    Where we activate, scale, and engage.
                  </p>
                </div>

                {/* Destinations Lists */}
                <div className="space-y-3 font-sans">
                  {[
                    { label: "Paid Media", sub: "Search, Social, Display" },
                    { label: "Owned Channels", sub: "Web, App, Email, SMS" },
                    { label: "Earned Media & PR", sub: "Influencers, Press, Social" },
                    { label: "Retail & In-Store", sub: "POS, Signage, Events" },
                    { label: "Partner & Affiliate Networks", sub: "Strategic syndication" },
                    { label: "Customer Support & Success", sub: "Conversion feedback loops" }
                  ].map((dest, idx) => (
                    <div key={idx} className="bg-white border border-navy/10 p-3 rounded-xl shadow-xs">
                      <h4 className="text-[11px] font-sans font-bold text-navy uppercase tracking-tight leading-tight">{dest.label}</h4>
                      <p className="text-[9px] text-navy/50 font-mono">{dest.sub}</p>
                    </div>
                  ))}
                </div>

                {/* OUTCOMES Box */}
                <div className="pt-6 border-t border-navy/10 space-y-4 bg-white p-6 md:p-7 rounded-xl border-2 border-gold/60 shadow-lg relative group/outcomes transition-all duration-300">
                  <div className="absolute top-2 right-2 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
                  </div>
                  <span className="text-xs md:text-sm font-bold tracking-[0.2em] text-gold font-sans uppercase block pb-1.5 border-b border-navy/5">OUTCOMES</span>
                  <ul className="text-xs md:text-[13px] font-sans text-navy/90 space-y-2.5 leading-relaxed font-semibold">
                    {[
                      "More qualified demand",
                      "Higher conversion efficiency",
                      "Better customer experience",
                      "Stronger brand consistency",
                      "Continuous improvement"
                    ].map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-tight">
                        <Check size={14} className="text-gold mt-0.5 shrink-0" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

          </div>



          {/* BOTTOM EMPHASIS LINE */}
          <div className="text-center pt-2">
            <p className="text-[11.5px] font-mono uppercase tracking-widest text-navy/70 leading-relaxed md:leading-none">
              Customer in control. <span className="text-gold font-bold">Luxbury connects the moving parts.</span> Every cycle improves the next.
            </p>
          </div>
        </div>

        {/* Simplified Four-Part Model Timeline */}
        <div className="space-y-12 pt-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="caps-label text-gold">The 4-Part Operating Framework</span>
            <h3 className="text-3xl font-serif text-navy">Interactive Operating System</h3>
            <p className="text-sm text-navy/60 font-sans">
              Click any phase below to explore its deep strategic modules, workflows, and deliverables.
            </p>
            <div className="pt-3">
              <button
                onClick={() => navigate('/operating-cycle')}
                className="btn-primary"
                id="btn-visualize-cycle"
              >
                <span className="text-[10px] tracking-[0.18em]">VIEW OPERATING CYCLE DIAGRAM</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {phases.map((phase, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                onClick={() => navigate(phase.href)}
                className="group relative bg-white border border-navy/10 hover:border-gold rounded-xl p-8 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between min-h-[380px]"
              >
                {/* Visual accent top line indicator */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-navy/5 group-hover:bg-gold transition-colors duration-500 rounded-t-xl" />

                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-3xl font-serif text-gold font-light italic">{phase.id}</span>
                    <span className="caps-label text-[10px] text-navy/40 font-mono tracking-wider">{phase.phase}</span>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-lg font-serif font-bold tracking-tight text-navy group-hover:text-gold transition-colors">
                      {phase.title}
                    </h4>
                    <p className="text-sm text-navy/70 leading-relaxed font-sans">
                      {phase.copy}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-navy/5">
                    <div>
                      <span className="text-[10px] uppercase font-sans tracking-widest text-navy/50 block">Solves:</span>
                      <span className="text-xs font-sans text-navy/90 font-medium">{phase.solves}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-sans tracking-widest text-gold block font-semibold">Creates:</span>
                      <span className="text-xs font-sans text-navy/80 italic">{phase.creates}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 flex items-center justify-between border-t border-navy/5 mt-4">
                  <span className="text-xs font-mono font-medium tracking-tight text-navy group-hover:text-gold transition-colors">
                    Explore Phase {phase.id}
                  </span>
                  <ArrowRight size={14} className="text-navy/30 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Final Emphasis Section */}
        <div className="pt-8 border-t border-navy/10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto px-4"
          >
            <p className="text-lg md:text-xl lg:text-2xl font-serif italic text-navy/90 leading-relaxed">
              "Luxbury makes marketing work as one connected system: <span className="font-semibold text-gold not-italic">define the difference</span>, produce the work, activate demand, measure the impact, and use what is learned to make every next move sharper."
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

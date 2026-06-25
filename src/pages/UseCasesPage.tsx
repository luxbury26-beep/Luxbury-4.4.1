import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface UseCasesPageProps {
  onContactClick: () => void;
}

export default function UseCasesPage({ onContactClick }: UseCasesPageProps) {
  const navigate = useNavigate();
  const [expandedSmallBlock, setExpandedSmallBlock] = useState<number | null>(null);
  const [expandedMediumBlock, setExpandedMediumBlock] = useState<number | null>(null);
  const [expandedLargeBlock, setExpandedLargeBlock] = useState<number | null>(null);

  const smallHelps = [
    {
      title: "Clarify the boutique’s premium position",
      desc: "We define and highlight your unique curation aesthetic and style point-of-view against general retail competitors.",
      example: "E.g., Shifting social visual direction from catalog layouts to styled editorials emphasizing Greenwich lifestyle moods."
    },
    {
      title: "Improve the local digital front door",
      desc: "We optimize your discovery footprint across local high-intent search, maps, and premium boutique queries.",
      example: "E.g., Overhauling your Google Business profile and SEO tags to capture affluent local shoppers searching for luxury tailoring and trunk shows."
    },
    {
      title: "Build a seasonal demand calendar",
      desc: "We coordinate seasonal collection drops, physical Trunk events, and private previews into a continuous marketing rhythm.",
      example: "E.g., Syncing coordinated email invitations, private instore styling previews, and social styling reels 2 weeks before a designer drop."
    },
    {
      title: "Capture customer preferences",
      desc: "We set up simple operational ways to record VIP clients' sizing, favorite designers, and specific category interests.",
      example: "E.g., Instilling a clean clienteling flow that equips showroom staff with fast styling notes and client anniversary profiles."
    },
    {
      title: "Increase repeat visits and higher-value purchases",
      desc: "We build tailored stylist outreach protocols and bespoke private collection Pre-Sale invitation flows.",
      example: "E.g., Distributing customized lookbook messages with specific direct checkout options matching the client's past purchases."
    },
    {
      title: "Track the metrics that matter",
      desc: "We isolate clear, honest metrics like repeat visit frequency, VIP contribution margins, and campaign-driven sales.",
      example: "E.g., Directly tracing physical counter revenue back to specific holiday email preview campaigns with visual proof."
    }
  ];

  const mediumHelps = [
    {
      title: "Clarify the customer and market position",
      desc: "We map your core buyers and refine your distinct competitive placement.",
      example: "E.g., Defining high-intent audience subsets to shift messaging from general wellness to design-forward durability, reducing CPA."
    },
    {
      title: "Build one commercial marketing plan",
      desc: "We align your brand, digital, and retail goals into a single calendar.",
      example: "E.g., Integrating DTC product drops, wholesale delivery calendars, and seasonal Amazon events into a unified 12-month campaign roadmap."
    },
    {
      title: "Improve creative and campaign consistency",
      desc: "We secure a unified, premium look and feel across every customer touchpoint.",
      example: "E.g., Auditing and establishing single visual asset guidelines that standardize editorial photography across email, social, and retail channels."
    },
    {
      title: "Coordinate execution across vendors and internal teams",
      desc: "We act as the connective layer making sure internal staff and external agencies stay aligned.",
      example: "E.g., Structuring and facilitating weekly syncs between your PPC agency, in-house content creators, and web developers on a single sprint model."
    },
    {
      title: "Use data to improve decisions",
      desc: "We build integrated visibility across channels to measure actual media efficiency.",
      example: "E.g., Building a custom pipeline to monitor how Top-of-Funnel awareness ad spend correlates with organic search uplift and physical retail demand."
    },
    {
      title: "Create measurable growth discipline",
      desc: "We establish standard operating rhythms and clear KPIs for commercial activity.",
      example: "E.g., Setting up a bi-weekly performance dashboard that empowers founders to safely redirect budgets from low-yielding campaigns to high-margin SKUs."
    }
  ];

  const largeHelps = [
    {
      title: "Map the real buyer journey",
      desc: "We trace how search, video, PR, retargeting, and offline reviews intersect before showroom visits.",
      example: "E.g., Mapping early-stage YouTube reviews and active model comparisons as critical purchase drivers in CRM profiles."
    },
    {
      title: "Redesign measurement around sales outcomes",
      desc: "We align attribution schemes to credit long-term consideration and brand value over short-term form clicks.",
      example: "E.g., Overhauling dealership systems to weigh pre-showroom digital engagement over superficial form conversions."
    },
    {
      title: "Improve media allocation discipline",
      desc: "We continuously shift regional budgets to high-influence customer discovery channels, removing agency waste.",
      example: "E.g., Shifting 15% of low-ROI display campaigns into high-retention video guides targeting active buyers."
    },
    {
      title: "Build better content for each decision stage",
      desc: "We deliver tailored, high-fidelity creative assets corresponding to exact buyer consideration milestones.",
      example: "E.g., Utilizing high-fidelity 3D virtual test tours for discovery, paired with localized incentive calculators for closing."
    },
    {
      title: "Connect CRM, media, and sales signals",
      desc: "We unify offline dealership CRM flags and digital intent signals to prevent broken dealer-customer service loops.",
      example: "E.g., Auto-surfacing pre-configured digital vehicles onto physical dealership sales tablets at check-in."
    },
    {
      title: "Give leadership commercial accountability",
      desc: "We build transparent pipelines from media investment directly to quarterly vehicle delivery totals.",
      example: "E.g., Providing CFO-focused reports directly linking multi-channel programmatic layout with actual showroom deliveries."
    }
  ];

  return (
    <div className="bg-ivory pt-24 min-h-screen font-sans text-navy selection:bg-gold/25">
      {/* Page Header */}
      <section className="section-padding relative overflow-hidden bg-white border-b border-navy/5">
        <div className="absolute inset-0 bg-gradient-to-b from-navy/[0.01] to-transparent pointer-events-none" />
        
        <div className="max-w-screen-2xl mx-auto space-y-8 relative z-10">
          
          <button 
            onClick={() => navigate('/')} 
            className="inline-flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-[0.2em] text-navy/65 hover:text-gold transition-colors group mb-4"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1.5 transition-transform text-gold" />
            <span>Return to Home</span>
          </button>

          <div className="space-y-4 max-w-4xl">
            <div className="flex items-center gap-2">
              <span className="caps-label text-gold">REPRESENTATIVE REALITY</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold/50" />
              <span className="font-mono text-[10px] text-navy/40 tracking-wider">MODELS v1.4</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif text-navy uppercase tracking-tight leading-none">
              REALISTIC USE CASES
            </h1>
            <p className="text-sm md:text-md text-navy/70 max-w-3xl leading-relaxed pt-2">
              Luxbury adapts to your unique level of scale — acting as the senior commercial operating layer that makes your existing team, customer understanding, media channels, and data assets work in pure synergy.
            </p>
          </div>
        </div>
      </section>

      {/* Grid Content Selection */}
      <section className="section-padding">
        <div className="max-w-screen-2xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            
            {/* ================= SMALL BUSINESS ================= */}
            <div
              className="flex flex-col bg-white border border-navy/10 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all p-8 md:p-10 justify-between relative"
              id="case-study-small"
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="font-mono text-[10px] text-navy/40 uppercase tracking-widest font-bold block">
                    1. SMALL BUSINESS — BELOW $2M REVENUE
                  </span>
                  <h3 className="text-xl md:text-2xl font-serif text-black uppercase tracking-tight font-bold">
                    Premium Fashion Boutique — Greenwich, CT
                  </h3>
                </div>

                {/* The Business Reality */}
                <div className="space-y-2">
                  <span className="caps-label text-[9px] text-navy/40">The Business Reality</span>
                  <p className="text-xs text-navy/70 font-sans leading-relaxed">
                    A Greenwich fashion boutique is not only selling clothing. It is selling taste, trust, service, access, convenience, and the feeling of being personally known. The boutique may have loyal local customers, strong founder taste, curated brands, and meaningful in-store relationships. However, growth often depends too heavily on walk-ins, word of mouth, Instagram activity, trunk shows, seasonal events, and the founder’s personal memory of what customers like. The boutique needs a simple system for capturing customer preferences, promoting new arrivals, following up after visits, reactivating past customers, supporting styling appointments, and increasing repeat visits and average spend.
                  </p>
                </div>

                {/* Luxbury Angle */}
                <div className="space-y-2 pt-1">
                  <span className="caps-label text-[9px] text-navy/40">Luxbury Angle</span>
                  <p className="text-xs font-sans font-medium text-navy leading-relaxed border-l-2 border-gold pl-4 bg-ivory/30 py-2.5 pr-2 rounded-r">
                    “You do not need a large marketing department. You need a sharper boutique position, a stronger local digital front door, and a simple customer system that turns taste, service, and trust into repeat visits, higher spend, and stronger loyalty.”
                  </p>
                </div>

                {/* How Luxbury Helps with Expandable */}
                <div className="space-y-3 pt-1">
                  <div className="flex flex-col gap-1 justify-between lg:flex-row lg:items-center">
                    <span className="caps-label text-[9px] text-navy/40">How Luxbury Helps</span>
                    <span className="text-[10px] font-sans text-navy/40 font-semibold italic">Toggle row to expand details</span>
                  </div>
                  
                  <div className="space-y-2.5">
                    {smallHelps.map((block, i) => {
                      const isExpanded = expandedSmallBlock === i;
                      return (
                        <div 
                          key={i}
                          onClick={() => setExpandedSmallBlock(isExpanded ? null : i)}
                          className={`border rounded-lg p-3 transition-all duration-200 cursor-pointer text-left ${
                            isExpanded 
                              ? 'bg-ivory/50 border-gold/75 shadow-sm' 
                              : 'bg-white border-navy/5 hover:border-navy/20 hover:bg-ivory/20'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2.5">
                              <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5 flex-shrink-0 ${
                                isExpanded ? 'bg-gold text-navy' : 'bg-navy/5 text-navy/40'
                              }`}>
                                {i + 1}
                              </span>
                              <span className="text-[11.5px] font-sans font-bold text-navy leading-tight">
                                {block.title}
                              </span>
                            </div>
                            <span className="text-navy/35 flex-shrink-0 mt-0.5">
                              {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                            </span>
                          </div>
                          
                          <p className="text-[11px] text-navy/65 font-sans mt-2 leading-relaxed ml-6">
                            {block.desc}
                          </p>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-2.5 pt-2 border-t border-gold/20 flex items-start gap-2 text-[10px] font-mono text-[#a88a4c] font-semibold bg-white/60 p-2 rounded ml-6 leading-relaxed">
                                  <span className="flex-shrink-0">🚀</span>
                                  <span>{block.example}</span>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Realistic Outcome */}
              <div className="mt-8 pt-6 border-t border-navy/10 bg-ivory/30 p-5 rounded-lg space-y-2">
                <span className="caps-label text-[9px] text-[#a88a4c] font-bold block">Realistic Outcome</span>
                <p className="text-xs text-navy/80 font-sans leading-relaxed">
                  Within 60–120 days the boutique should have a clearer premium position, a stronger Greenwich-local digital presence, a more consistent seasonal marketing rhythm, better customer follow-up, and a clearer view of what is driving visits, purchases, repeat customers, and higher average spend.
                </p>
                <div className="flex items-start gap-2 pt-2 mt-2 border-t border-navy/5 text-[10.5px] font-sans text-navy/60 leading-relaxed">
                  <ShieldCheck size={14} className="text-gold flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>connective layer:</strong> Luxbury supports the founder and lean team. We act as the operating layer that turns personal customer knowledge into a disciplined growth system.
                  </span>
                </div>
              </div>
            </div>

            {/* ================= MEDIUM BUSINESS ================= */}
            <div
              className="flex flex-col bg-white border-2 border-gold rounded-xl overflow-hidden shadow-lg transition-all p-8 md:p-10 justify-between relative"
              id="case-study-medium"
            >
              {/* Elite Badge */}
              <div className="absolute top-0 right-0 bg-gold text-navy font-mono text-[9px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-bl-lg">
                Primary Segment
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="font-mono text-[10px] text-gold uppercase tracking-widest font-bold block">
                    2. MEDIUM BUSINESS — UP TO $20M REVENUE
                  </span>
                  <h3 className="text-xl md:text-2xl font-serif text-black uppercase tracking-tight font-bold">
                    Scaling Consumer Goods Brand
                  </h3>
                </div>

                {/* The Business Reality */}
                <div className="space-y-2">
                  <span className="caps-label text-[9px] text-navy/40">The Business Reality</span>
                  <p className="text-xs text-navy/70 font-sans leading-relaxed">
                    Managing multiple complex channels simultaneously — DTC, Amazon, wholesale, and brick-and-mortar retail — with a highly dedicated but stretched internal team. You rely on disconnected vendors, static agencies, and siloed software tools. The critical problem is not a lack of effort or raw hard work, but rather the absolute absence of a single connected marketing operating system.
                  </p>
                </div>

                {/* Luxbury Angle */}
                <div className="space-y-2 pt-1">
                  <span className="caps-label text-[9px] text-navy/40">Luxbury Angle</span>
                  <p className="text-xs font-sans font-medium text-navy leading-relaxed border-l-2 border-gold pl-4 bg-ivory/30 py-2.5 pr-2 rounded-r">
                    “You have reached the point where marketing complexity is now a management problem, not just a creative or media problem. Luxbury gives your team senior marketing leadership, connected execution, and a clearer system for turning customer understanding into demand, conversion, and measurable growth.”
                  </p>
                </div>

                {/* How Luxbury Helps with Expandable */}
                <div className="space-y-3 pt-1">
                  <div className="flex flex-col gap-1 justify-between lg:flex-row lg:items-center">
                    <span className="caps-label text-[9px] text-navy/40">How Luxbury Helps</span>
                    <span className="text-[10px] font-sans text-navy/40 font-semibold italic">Toggle row to expand details</span>
                  </div>
                  
                  <div className="space-y-2.5">
                    {mediumHelps.map((block, i) => {
                      const isExpanded = expandedMediumBlock === i;
                      return (
                        <div 
                          key={i}
                          onClick={() => setExpandedMediumBlock(isExpanded ? null : i)}
                          className={`border rounded-lg p-3 transition-all duration-200 cursor-pointer text-left ${
                            isExpanded 
                              ? 'bg-ivory/50 border-gold/75 shadow-sm' 
                              : 'bg-white border-navy/5 hover:border-navy/20 hover:bg-ivory/20'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2.5">
                              <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5 flex-shrink-0 ${
                                isExpanded ? 'bg-gold text-navy' : 'bg-navy/5 text-navy/40'
                              }`}>
                                {i + 1}
                              </span>
                              <span className="text-[11.5px] font-sans font-bold text-navy leading-tight">
                                {block.title}
                              </span>
                            </div>
                            <span className="text-navy/35 flex-shrink-0 mt-0.5">
                              {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                            </span>
                          </div>
                          
                          <p className="text-[11px] text-navy/65 font-sans mt-2 leading-relaxed ml-6">
                            {block.desc}
                          </p>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-2.5 pt-2 border-t border-gold/20 flex items-start gap-2 text-[10px] font-mono text-[#a88a4c] font-semibold bg-white/60 p-2 rounded ml-6 leading-relaxed">
                                  <span className="flex-shrink-0">🚀</span>
                                  <span>{block.example}</span>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Realistic Outcome */}
              <div className="mt-8 pt-6 border-t border-gold/50 bg-gold/[0.02] p-5 rounded-lg space-y-2">
                <span className="caps-label text-[9px] text-[#a88a4c] font-bold block">Realistic Outcome</span>
                <p className="text-xs text-navy/80 font-sans leading-relaxed">
                  Within 90–180 days the business establishes a much clearer position, a highly consistent campaign rhythm, superior creative consistency across digital/offline, significantly improved channel coordination, and an accountable commercial system.
                </p>
                <div className="flex items-start gap-2 pt-2 mt-2 border-t border-navy/5 text-[10.5px] font-sans text-navy/60 leading-relaxed">
                  <ShieldCheck size={14} className="text-gold flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>connective layer:</strong> Luxbury does not require replacing your current internal team, platforms, or trusted agencies. We unify them to run as one cohesive engine.
                  </span>
                </div>
              </div>
            </div>

            {/* ================= LARGE BUSINESS ================= */}
            <div
              className="flex flex-col bg-white border border-navy/10 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all p-8 md:p-10 justify-between relative"
              id="case-study-large"
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="font-mono text-[10px] text-navy/40 uppercase tracking-widest font-bold block">
                    3. LARGE BUSINESS — OVER $20M REVENUE
                  </span>
                  <h3 className="text-xl md:text-2xl font-serif text-black uppercase tracking-tight font-bold">
                    Multi-Location Automotive Retail Group
                  </h3>
                </div>

                {/* The Business Reality */}
                <div className="space-y-2">
                  <span className="caps-label text-[9px] text-navy/40">The Business Reality</span>
                  <p className="text-xs text-navy/70 font-sans leading-relaxed">
                    Selling a vehicle is a long, fragmented, high-consideration purchase journey. Buyers research across many digital and offline touchpoints before entering a showroom or closing a deal. Most dealership reporting still measures the journey like a short ecommerce checkout, over-crediting form fills, calls, and last-touch CRM activity while under-crediting the media, content, search, video, retargeting, third-party listings, and local campaigns that shaped the buyer’s decision. The real issue is measurement design, customer journey architecture, content discipline, and connecting marketing activity to actual commercial outcomes, rather than simply having the right technology.
                  </p>
                </div>

                {/* Luxbury Angle */}
                <div className="space-y-2 pt-1">
                  <span className="caps-label text-[9px] text-navy/40">Luxbury Angle</span>
                  <p className="text-xs font-sans font-medium text-navy leading-relaxed border-l-2 border-gold pl-4 bg-ivory/30 py-2.5 pr-2 rounded-r">
                    “You do not need another dashboard showing clicks, calls, and form fills in isolation. You need a connected marketing engine that understands the full vehicle purchase journey — aligning attribution, paid media, content, CRM signals, showroom activity, and sales outcomes into one accountable growth system.”
                  </p>
                </div>

                {/* How Luxbury Helps with Expandable */}
                <div className="space-y-3 pt-1">
                  <div className="flex flex-col gap-1 justify-between lg:flex-row lg:items-center">
                    <span className="caps-label text-[9px] text-navy/40">How Luxbury Helps</span>
                    <span className="text-[10px] font-sans text-navy/40 font-semibold italic">Toggle row to expand details</span>
                  </div>
                  
                  <div className="space-y-2.5">
                    {largeHelps.map((block, i) => {
                      const isExpanded = expandedLargeBlock === i;
                      return (
                        <div 
                          key={i}
                          onClick={() => setExpandedLargeBlock(isExpanded ? null : i)}
                          className={`border rounded-lg p-3 transition-all duration-200 cursor-pointer text-left ${
                            isExpanded 
                              ? 'bg-ivory/50 border-gold/75 shadow-sm' 
                              : 'bg-white border-navy/5 hover:border-navy/20 hover:bg-ivory/20'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2.5">
                              <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5 flex-shrink-0 ${
                                isExpanded ? 'bg-navy text-white' : 'bg-navy/5 text-navy/40'
                              }`}>
                                {i + 1}
                              </span>
                              <span className="text-[11.5px] font-sans font-bold text-navy leading-tight">
                                {block.title}
                              </span>
                            </div>
                            <span className="text-navy/35 flex-shrink-0 mt-0.5">
                              {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                            </span>
                          </div>
                          
                          <p className="text-[11px] text-navy/65 font-sans mt-2 leading-relaxed ml-6">
                            {block.desc}
                          </p>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-2.5 pt-2 border-t border-gold/20 flex items-start gap-2 text-[10px] font-mono text-[#a88a4c] font-semibold bg-white/60 p-2 rounded ml-6 leading-relaxed">
                                  <span className="flex-shrink-0">🚀</span>
                                  <span>{block.example}</span>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Realistic Outcome */}
              <div className="mt-8 pt-6 border-t border-navy/10 bg-ivory/30 p-5 rounded-lg space-y-2">
                <span className="caps-label text-[9px] text-[#a88a4c] font-bold block">Realistic Outcome</span>
                <p className="text-xs text-navy/80 font-sans leading-relaxed">
                  Within 90–180 days the automotive group should have a clearer buyer journey model, better attribution logic, stronger content by decision stage, cleaner media accountability, and more confidence that marketing spend is tied to actual vehicle sales — not only surface-level lead activity.
                </p>
                <div className="flex items-start gap-2 pt-2 mt-2 border-t border-navy/5 text-[10.5px] font-sans text-navy/60 leading-relaxed">
                  <ShieldCheck size={14} className="text-gold flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>connective layer:</strong> Luxbury does not replace the dealership’s internal team, CRM, media partners, or sales process. We act as the operating discipline needed to connect those pieces into a more cohesive and commercially aligned engine.
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Action Trigger Block */}
          <div className="text-center space-y-4 pt-4">
            <button 
              onClick={onContactClick} 
              className="btn-primary group tracking-widest font-mono text-xs py-5 px-10 inline-flex items-center"
              id="use-cases-page-cta"
            >
              <span>Join the Stewardship</span>
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-[10px] font-mono text-navy/40 uppercase tracking-wider block">
              No immediate commitment • Strategic compatibility discussion
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft,
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  Eye, 
  Sparkles, 
  Users, 
  Hammer, 
  ShieldCheck, 
  RefreshCw 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface EngagementPageProps {
  onContactClick: () => void;
}

export default function EngagementPage({ onContactClick }: EngagementPageProps) {
  const navigate = useNavigate();
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  const steps = [
    {
      num: "01",
      title: "REVIEW",
      desc: "We assess the current state across brand, customer understanding, creative, media, data, technology, workflows, reporting, and commercial goals.",
      icon: <Eye size={18} className="text-gold" />,
      label: "What we look for:",
      detail: "What is working, what is duplicated, what is unclear, what is slowing the team down, and where customer insight is not being used properly."
    },
    {
      num: "02",
      title: "CLARIFY",
      desc: "We separate facts from assumptions and identify what is connected, what is fragmented, and what decisions the business needs to make.",
      icon: <Sparkles size={18} className="text-gold" />,
      label: "What we define:",
      detail: "Customer priorities, positioning gaps, creative issues, media inefficiencies, data opportunities, measurement weaknesses, and immediate growth levers."
    },
    {
      num: "03",
      title: "ALIGN",
      desc: "We bring the key people and systems into one operating view.",
      icon: <Users size={18} className="text-gold" />,
      label: "What this changes:",
      detail: "Leadership, internal teams, external partners, data sources, creative workflows, media activity, and reporting begin working from the same plan, not separate agendas."
    },
    {
      num: "04",
      title: "BUILD",
      desc: "We define the practical operating plan across differentiation, operations, data usage, and measurement.",
      icon: <Hammer size={18} className="text-gold" />,
      label: "What gets built:",
      detail: "A sharper brief, clearer roles, improved workflows, priority campaigns, data-use cases, channel plans, customer touchpoints, KPIs, and decision rules."
    },
    {
      num: "05",
      title: "STEWARD",
      desc: "Luxbury supports execution without taking control away from the business.",
      icon: <ShieldCheck size={18} className="text-gold" />,
      label: "How we work:",
      detail: "We coordinate, guide, produce where needed, support existing teams, improve briefs, help manage partners, read signals, and keep the system moving."
    },
    {
      num: "06",
      title: "IMPROVE",
      desc: "Each cycle feeds the next.",
      icon: <RefreshCw size={18} className="text-gold" />,
      label: "What improves:",
      detail: "Customer understanding, creative consistency, media efficiency, acquisition, retention, loyalty, expansion, lifetime value, and leadership’s ability to decide what to keep, cut, scale, or test."
    }
  ];

  const handleToggle = (idx: number) => {
    setExpandedIdx(expandedIdx === idx ? null : idx);
  };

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
              <span className="caps-label text-gold">THE ENGAGEMENT PATH</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold/50" />
              <span className="font-mono text-[10px] text-navy/40 tracking-wider">PROCESS v2.1</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif text-navy uppercase tracking-tight leading-none">
              How engagement starts.
            </h1>
            <p className="text-sm md:text-md text-navy/70 max-w-3xl leading-relaxed pt-2">
              Luxbury does not begin by replacing your team, changing every system, or forcing a new marketing stack. It begins by understanding how your business already works to strengthen current operations and improve performance in practical phases.
            </p>
          </div>
        </div>
      </section>

      {/* Steps Content Selection */}
      <section className="section-padding">
        <div className="max-w-screen-2xl mx-auto space-y-16">
          
          <div className="space-y-6 text-navy/70 leading-relaxed font-sans text-sm md:text-base max-w-3xl">
            <p className="font-serif italic text-navy/90 text-lg md:text-xl">
              Understanding current state mechanics allows us to isolate friction and amplify commercial leverage.
            </p>
            <p>
              By aligning leadership, internal designers, agency partners, data analysts, and execution tools under one clean operational viewpoint, we transform fragmented marketing into a highly consistent brand and demand loop.
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 pt-4">
            {steps.map((step, idx) => {
              const isExpanded = expandedIdx === idx;
              return (
                <div
                  key={idx}
                  onClick={() => handleToggle(idx)}
                  className={`p-6 rounded-xl border transition-all duration-300 relative cursor-pointer group bg-white ${
                    isExpanded 
                      ? "border-gold shadow-lux-gold ring-1 ring-gold/15" 
                      : "border-navy/5 shadow-lux-ivory hover:border-gold/30"
                  }`}
                  id={`engagement-step-${idx}`}
                >
                  
                  {/* Visual Connector Line */}
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-navy/5 group-hover:bg-gold transition-colors duration-500 rounded-t-xl" />

                  <div className="space-y-4">
                    {/* Step Metadata & Mini Icon */}
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-xl md:text-2xl font-light italic text-gold">{step.num}</span>
                      <div className="opacity-60 group-hover:opacity-100 transition-opacity">
                        {step.icon}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-sm font-serif font-bold tracking-tight text-navy uppercase group-hover:text-gold transition-colors">
                      {step.title}
                    </h3>

                    {/* Headline Description */}
                    <p className="text-xs text-navy/75 leading-relaxed font-sans">
                      {step.desc}
                    </p>
                  </div>

                  {/* Expanded Details Section */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-navy/5 space-y-2">
                          <span className="font-mono text-[9px] text-gold font-bold uppercase tracking-widest block">
                            {step.label}
                          </span>
                          <p className="text-xs text-navy/90 leading-relaxed font-sans italic bg-ivory/65 p-2.5 rounded border border-navy/5">
                            "{step.detail}"
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Prompt Hint */}
                  {!isExpanded && (
                    <div className="mt-3 text-[9px] font-mono text-navy/30 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest flex items-center gap-1">
                      <span>Explore details</span>
                      <ChevronDown size={10} />
                    </div>
                  )}
                  {isExpanded && (
                    <div className="mt-3 text-[9px] font-mono text-gold uppercase tracking-widest flex items-center gap-1">
                      <span>Close details</span>
                      <ChevronUp size={10} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Core Doctrine Callout */}
          <div className="bg-navy text-white p-10 rounded-2xl border border-gold/20 shadow-lux-dark max-w-4xl mx-auto space-y-6 text-center">
            <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase font-bold block">OUR ACTIVE SOVEREIGNTY STANDARD</span>
            <p className="text-lg md:text-xl font-serif italic text-white/95 leading-relaxed">
              "Luxbury is not a takeover. It is a disciplined operating layer that helps the people, platforms, data, and partners you already have work better together."
            </p>
            <div className="h-px bg-white/10 w-24 mx-auto" />
            <p className="text-xs text-white/60 font-sans tracking-wide max-w-2xl mx-auto">
              We work with leadership, internal teams, agencies, freelancers, technology partners, and existing platforms to create a clearer operating rhythm. No material step, change, or media spend is made without strict approval gates.
            </p>
          </div>

          {/* Action Trigger Block */}
          <div className="text-center space-y-4 pt-4">
            <button 
              onClick={onContactClick} 
              className="btn-primary group tracking-widest font-mono text-xs py-5 px-10 inline-flex items-center"
              id="engagement-page-cta"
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

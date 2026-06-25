import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  ChevronUp, 
  Compass, 
  PenTool, 
  Scale, 
  Users, 
  Database, 
  Zap, 
  ShieldAlert, 
  TrendingUp, 
  RefreshCw, 
  BarChart4,
  Briefcase
} from 'lucide-react';

export default function Benefits() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  const advantages = [
    {
      num: "01",
      title: "CLEARER COMMERCIAL DIRECTION",
      highlight: "Your market understands why you matter, who you serve, and why customers should choose you.",
      icon: <Compass size={18} />,
      whatChanges: "Luxbury aligns brand positioning, target segments, and market messages with precise unit economics.",
      whyItMatters: "Eliminates waste on untargeted efforts and makes standard messaging highly performant.",
      example: "Refocusing campaigns on high-margin, high-LTV cohorts with bespoke premium messaging."
    },
    {
      num: "02",
      title: "STRONGER CREATIVE CONSISTENCY",
      highlight: "Every campaign, asset, message, offer, and touchpoint reinforces the same brand value and commercial story.",
      icon: <PenTool size={18} />,
      whatChanges: "Every campaign asset, video, and design copy is automatically filtered through the brand's style guardrails.",
      whyItMatters: "Protects brand equity and ensures a cohesive customer journey without slow reviews.",
      example: "All ad variants, web templates, and social posts maintain consistent visual and tonal identity across channels automatically."
    },
    {
      num: "03",
      title: "BETTER MEDIA ACCOUNTABILITY",
      highlight: "Spend is connected to customer intent, brand value, margin, acquisition, retention, loyalty, and measurable demand.",
      icon: <Scale size={18} />,
      whatChanges: "Ad spend is directly connected to target customer acquisition costs (CAC) and customer lifecycle values (LTV).",
      whyItMatters: "Ends the practice of buying unguided clicks and aligns spend strictly with commercial performance.",
      example: "Scaling down low-margin search terms and reallocating budget toward retention pathways for premium cohorts."
    },
    {
      num: "04",
      title: "LESS VENDOR FRAGMENTATION",
      highlight: "Agencies, freelancers, technology partners, internal teams, and production resources work from one plan, one brief, and one learning loop.",
      icon: <Users size={18} />,
      whatChanges: "Agencies, internal designers, media planners, and developers work within a single shared operating brief.",
      whyItMatters: "Reduces coordination drag, alignment meetings, and costly miscommunications.",
      example: "Instead of four agency silos pitching separate concepts, all assets are built from one unified strategic directive."
    },
    {
      num: "05",
      title: "MORE USEFUL CUSTOMER DATA",
      highlight: "Traditional CDP or composable CDP structures can feed Luxbury with customer insight, so data becomes practical direction rather than disconnected reporting.",
      icon: <Database size={18} />,
      whatChanges: "Customer data feeds directly into active campaign planning rather than static retrospective dashboards.",
      whyItMatters: "Enables dynamic messaging based on live customer signals instead of outdated reports.",
      example: "A high-intent action triggers a personalized email and web experience in real-time, unified across touchpoints."
    },
    {
      num: "06",
      title: "FASTER ACTIVATION",
      highlight: "Strategy, creative, campaign planning, media, and destination channels are connected, reducing the handoff delays that slow most marketing systems.",
      icon: <Zap size={18} />,
      whatChanges: "Eliminates major disconnects between creative handoff and media publishing.",
      whyItMatters: "Allows campaigns to go live in days, not months, capturing market moments instantly.",
      example: "Using modular templates, brand-approved templates are populated, activated, and tracked in a streamlined pipeline."
    },
    {
      num: "07",
      title: "LOWER CHANGE FRICTION",
      highlight: "Luxbury can work around the systems a business already has. The goal is not a disruptive rip-and-replace transformation; it is a phased operating upgrade that improves the current stack while preserving customer control.",
      icon: <ShieldAlert size={18} className="text-gold" />,
      isSpecial: true,
      whatChanges: "Luxbury works with the systems the business already uses instead of forcing a full rebuild.",
      whyItMatters: "This reduces implementation anxiety, protects operational continuity, and allows improvement in phases.",
      example: "A business can keep its current CRM, CDP, email platform, media accounts, and reporting tools while Luxbury connects strategy, creative, activation, and measurement into a cleaner operating rhythm."
    },
    {
      num: "08",
      title: "BETTER SPEND DECISIONS",
      highlight: "Leadership can see what is working, what is assumed, what is wasting money, and what should be kept, cut, scaled, or tested next.",
      icon: <BarChart4 size={18} />,
      whatChanges: "Media performance is audited against actual business results, not just platform vanity metrics.",
      whyItMatters: "Prevents double-counting of conversions and reveals which platforms actually drive incrementality.",
      example: "Discovering that an ad platform was merely claiming credit for organic shoppers, and safely halting that spend."
    },
    {
      num: "09",
      title: "CONTINUOUS LEARNING",
      highlight: "Results flow back into the system, improving the next brief, audience decision, creative asset, channel plan, and customer experience.",
      icon: <RefreshCw size={18} />,
      whatChanges: "Performance results are converted directly into creative and strategic insights for upcoming cycles.",
      whyItMatters: "The marketing system inherits intelligence automatically, compounding efficiency over time.",
      example: "A subtle shift in visual focus yields a 30% conversion uplift, which instantly dictates the guidelines of the next creative batch."
    },
    {
      num: "10",
      title: "HEALTHIER BRAND, STRONGER DEMAND",
      highlight: "The brand builds future demand while performance captures demand today — improving acquisition, retention, expansion, loyalty, and lifetime value.",
      icon: <TrendingUp size={18} />,
      whatChanges: "Brand-building narratives and direct-response offers are run as a single coordinated system.",
      whyItMatters: "Maintains premium price pricing eligibility while meeting high-intent sales goals.",
      example: "Coordinating brand prestige videos alongside precise targeted product ads so customers trust the brand before we ask them to buy."
    }
  ];

  const handleToggle = (idx: number) => {
    setExpandedIdx(expandedIdx === idx ? null : idx);
  };

  return (
    <section id="benefits" className="bg-ivory section-padding border-t border-navy/5">
      <div className="max-w-screen-2xl mx-auto space-y-16">
        
        {/* Header Block */}
        <div className="text-center space-y-4 max-w-4xl mx-auto">
          <span className="caps-label text-gold">STRUCTURAL ADVANTAGE</span>
          <h2 className="text-3xl md:text-5xl font-serif text-navy tracking-tight uppercase">
            What changes when Luxbury stewards the system?
          </h2>
          <div className="h-0.5 w-12 bg-gold/30 mx-auto my-6" />
          
          <div className="text-left max-w-3xl mx-auto text-navy/80 font-sans leading-relaxed text-sm md:text-base pt-2">
            <p className="border-l-2 border-gold/40 pl-6 font-serif italic text-navy/90 text-base md:text-lg">
              Luxbury <strong className="font-bold text-navy">does not ask the business to rip out</strong> everything it already uses. Instead, it <strong className="text-[#a88a4c] font-semibold">connects the moving parts</strong>, <strong className="text-[#a88a4c] font-semibold">reduces coordination drag</strong>, and creates a <strong className="text-[#a88a4c] font-semibold">cleaner operating layer</strong> across brand, creative, media, customer data, and measurement.
              <span className="block mt-4 pt-4 border-t border-navy/5 not-italic font-sans text-xs md:text-sm text-navy/70">
                The strategic advantage is <strong className="font-semibold text-navy">not more marketing activity</strong>—it is <strong className="text-[#a88a4c] font-semibold">better orchestration</strong>, <strong className="text-[#a88a4c] font-semibold">faster learning</strong>, and <strong className="text-[#a88a4c] font-semibold">lower operational friction</strong> between strategy and execution.
              </span>
            </p>
          </div>
        </div>

        {/* Advantage Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 xl:gap-8 pt-4">
          {advantages.map((adv, idx) => {
            const isExpanded = expandedIdx === idx;
            const highlightedStyle = adv.isSpecial 
              ? "border-gold/60 bg-white shadow-lux-gold ring-1 ring-gold/10" 
              : "border-navy/5 bg-white shadow-lux-ivory hover:border-navy/20";

            return (
              <div
                key={idx}
                onClick={() => handleToggle(idx)}
                className={`p-6 md:p-8 rounded-xl border transition-all duration-300 relative cursor-pointer group ${highlightedStyle} ${
                  isExpanded ? "ring-1 ring-navy/10 border-navy/20" : ""
                }`}
                id={`advantage-card-${idx}`}
              >
                
                {/* Special Highlight Ribbon for Change Friction */}
                {adv.isSpecial && (
                  <span className="absolute -top-3 right-4 bg-gold text-white text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded shadow-sm">
                    Strategic Shield
                  </span>
                )}

                {/* Card Top - Static View */}
                <div className="flex items-start gap-4 justify-between">
                  <div className="space-y-2 flex-grow">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-gold font-bold tracking-widest">{adv.num}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-navy/20" />
                      <div className="text-navy/50 opacity-80 group-hover:text-gold transition-colors">{adv.icon}</div>
                    </div>
                    
                    <h3 className="text-md md:text-[17px] font-serif font-bold text-navy uppercase tracking-tight leading-snug group-hover:text-gold transition-colors">
                      {adv.title}
                    </h3>
                    
                    <p className="text-xs md:text-[13.5px] font-sans text-navy/70 leading-relaxed pt-1">
                      {adv.highlight}
                    </p>
                  </div>

                  <div className="shrink-0 pt-1 text-navy/30 group-hover:text-gold transition-colors">
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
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
                      <div className="pt-6 mt-6 border-t border-navy/10 space-y-4 text-xs md:text-[12.5px]">
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1 bg-ivory/50 p-3.5 rounded-lg border border-navy/5">
                            <span className="font-mono text-[10px] text-gold/95 font-bold uppercase tracking-widest block">What Changes</span>
                            <p className="text-navy/80 leading-relaxed font-sans">{adv.whatChanges}</p>
                          </div>
                          
                          <div className="space-y-1 bg-ivory/50 p-3.5 rounded-lg border border-navy/5">
                            <span className="font-mono text-[10px] text-gold/95 font-bold uppercase tracking-widest block">Why It Matters</span>
                            <p className="text-navy/80 leading-relaxed font-sans">{adv.whyItMatters}</p>
                          </div>
                        </div>

                        <div className="p-4 bg-navy text-white rounded-lg border border-gold/10 space-y-1">
                          <div className="flex items-center gap-1.5 mb-1">
                            <Briefcase size={12} className="text-gold" />
                            <span className="font-mono text-[9.5px] text-gold font-bold uppercase tracking-widest">Practical Application Example</span>
                          </div>
                          <p className="text-white/85 leading-relaxed font-sans italic text-[11.5px] md:text-xs">
                            {adv.example}
                          </p>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Prompt hint */}
                {!isExpanded && (
                  <div className="absolute bottom-2 right-4 text-[9px] font-mono text-navy/30 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
                    [ Click to Expand ]
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Final Emphasis Section */}
        <div className="max-w-4xl mx-auto bg-navy text-white p-8 md:p-10 rounded-2xl border border-gold/30 text-center space-y-4 shadow-xl">
          <p className="text-lg md:text-xl font-serif italic text-white/95 leading-relaxed">
            "Luxbury’s structural advantage is simple: <span className="text-gold not-italic font-sans font-bold">it connects the work without forcing unnecessary disruption.</span> The customer stays in control, the business keeps what works, and every cycle makes the system sharper."
          </p>
          <div className="flex justify-center items-center gap-2 pt-2 text-[10px] font-mono uppercase tracking-widest text-white/50">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span>Zero Rip-And-Replace Risk</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            <span>Full Customer Sovereignty</span>
          </div>
        </div>

      </div>
    </section>
  );
}

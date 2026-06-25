import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ShieldCheck, Plus, Check, HelpCircle, Wallet, Layers, Briefcase, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PricingPageProps {
  onContactClick: () => void;
}

export default function PricingPage({ onContactClick }: PricingPageProps) {
  const navigate = useNavigate();

  const stewardshipTiers = [
    {
      tier: "Tier 1",
      title: "Managed Portfolio",
      price: "$1,750",
      description: "per brand / month",
      additional: "Brands 3–10: $1,500 / month per brand. Brand extensions: +$250 / month each. Initial 6 month commitment, thereafter cancel anytime.",
      bestFor: "Owner-led businesses, growth-stage companies, and premium brands that need senior marketing stewardship.",
      features: [
        "Brand and demand stewardship",
        "Monthly strategic guidance",
        "Creative and campaign review",
        "Coordination of marketing priorities",
        "KTC-based clarity: Know / Think / Connect / Learn",
        "Measurement and learning cadence",
        "Approval-gated recommendations",
        "Access to Luxbury workflows"
      ],
      freeFeatures: ["One website refresh", "One brand refresh"],
      positioning: "A senior marketing stewardship layer for businesses that need better structure and better execution."
    },
    {
      tier: "Tier 2",
      title: "Enterprise Ecosystem",
      price: "Custom",
      description: "Tailored investment",
      bestFor: "Businesses with larger portfolios, multiple locations, complex channel structures, or multiple agencies.",
      recommended: "Recommended for 5+ brands or complex operating environments.",
      features: [
        "Multi-brand stewardship architecture",
        "Agency and vendor coordination",
        "Brand governance",
        "Demand and media oversight",
        "Executive reporting structure",
        "Advanced measurement cadence",
        "Cross-functional planning support",
        "Custom workflow integration"
      ],
      positioning: "For organizations that need a senior steward across brands, agencies, channels, and data.",
      cta: "DISCUSS ARCHITECTURE"
    },
    {
      tier: "Tier 3",
      title: "Strategic Projects",
      price: "Quoted",
      description: "per Statement of Work",
      bestFor: "Specialized initiatives that fall outside the standard monthly stewardship scope.",
      examples: [
        "Brand launch or relaunch",
        "Website or landing page build",
        "Film or photo production",
        "Live event or product launch",
        "Packaging system",
        "Campaign production",
        "PR campaign / Sponsorship activation",
        "Research sprint"
      ],
      features: [
        "Defined project scope",
        "Clear deliverables",
        "Timeline",
        "Budget approval",
        "Responsible parties",
        "Client approval gates",
        "Execution and review process"
      ],
      positioning: "Special projects are scoped clearly before work begins, so expectations and budget are agreed upfront."
    }
  ];

  return (
    <div className="bg-ivory pt-24 min-h-screen font-sans">
      {/* Hero */}
      <section className="section-padding bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-10 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_100%)] z-10" />
        <div className="max-w-screen-2xl mx-auto relative z-20">
          <div className="mb-12">
            <button onClick={() => navigate('/')} className="flex items-center gap-4 text-[10px] font-bold tracking-[0.2em] uppercase text-white/40 hover:text-gold transition-colors group">
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              <span>Return to Home</span>
            </button>
          </div>
          <div className="max-w-4xl space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <span className="text-gold text-[11px] tracking-[0.3em] font-bold uppercase italic block">Pricing</span>
              <h1 className="text-5xl md:text-7xl font-serif leading-[1.1]">
                Predictable Stewardship.<br />Controlled Activation.
              </h1>
            </motion.div>
            
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-light max-w-3xl">
              Luxbury gives businesses senior marketing stewardship, brand discipline, creative coordination, demand guidance, and measurement structure through a clear monthly investment — with third-party costs controlled by the client.
            </p>
            
            <p className="text-sm italic text-gold/60 font-serif border-l border-gold/30 pl-6">
              You stay in control of budgets, approvals, media spend, production costs, software, and specialist services.
            </p>

            <div className="flex flex-wrap gap-8 items-center pt-8">
              <button onClick={onContactClick} className="btn-primary bg-gold text-navy hover:bg-white hover:text-navy group">
                <span>Join the Stewardship</span>
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={() => {
                navigate('/faq');
              }} className="caps-label text-white/60 hover:text-gold transition-colors flex items-center gap-2">
                <HelpCircle size={14} />
                <span>VIEW FAQ</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding bg-white relative">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-24">
            <div className="lg:col-span-12 space-y-8 max-w-3xl">
              <span className="caps-label text-gold">Transparency</span>
              <h2 className="title-lg">A stewardship fee for the system. Approval gates for everything else.</h2>
              <p className="text-xl text-navy/60 font-sans leading-relaxed">
                Luxbury’s monthly stewardship fee covers the senior oversight, strategy direction, creative review, coordination, planning, and measurement discipline needed to manage brand and demand as one connected system.
              </p>
              <p className="text-sm text-navy/40 font-sans leading-relaxed italic">
                Third-party costs remain separate and controlled by the client. These may include media spend, production costs, software, and activated specialist services.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Stewardship Fee",
                copy: "Covers Luxbury’s ongoing strategic, creative, operational, and measurement oversight."
              },
              {
                title: "2. Client-Controlled Costs",
                copy: "Media, production, software, vendors, and specialist services are for the client’s account and require approval."
              },
              {
                title: "3. Special Projects by SOW",
                copy: "Large or specialized projects are quoted separately with a clear scope, deliverables, and timing."
              }
            ].map((item, idx) => (
              <div key={idx} className="p-10 bg-ivory/20 border border-gold/10 rounded-xl space-y-6">
                <h4 className="text-sm font-bold uppercase tracking-widest text-navy">{item.title}</h4>
                <p className="text-sm text-navy/60 leading-relaxed font-sans">{item.copy}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-navy text-white rounded-xl text-center">
             <p className="text-sm font-bold uppercase tracking-widest text-gold italic">
               "No material spend, major campaign, or special project moves forward without client approval."
             </p>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center space-y-6">
            <span className="caps-label text-gold">Investment Levels</span>
            <h2 className="title-lg">Choose the level of stewardship your brand system requires.</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {stewardshipTiers.map((tier, idx) => (
              <div key={idx} className="bg-white p-12 rounded-xl shadow-lux-ivory border border-gold/10 flex flex-col hover:border-gold transition-all group">
                <div className="mb-10 space-y-4">
                  <span className="text-[10px] font-bold text-gold uppercase tracking-[0.2em]">{tier.tier}</span>
                  <h3 className="text-3xl font-serif text-navy">{tier.title}</h3>
                  <div className="pt-4 border-t border-navy/5">
                    <p className="text-4xl font-serif text-navy">{tier.price}<span className="text-sm text-navy/40 font-sans ml-2 lowercase">{tier.description}</span></p>
                    {tier.additional && <p className="text-[10px] text-navy/40 font-bold uppercase tracking-widest mt-2">{tier.additional}</p>}
                  </div>
                </div>

                <div className="flex-grow space-y-8">
                  <div className="space-y-4">
                    <p className="text-[10px] font-bold text-gold uppercase tracking-[0.2em]">Best For:</p>
                    <p className="text-xs text-navy/70 leading-relaxed font-sans">{tier.bestFor}</p>
                    {tier.recommended && <p className="text-[10px] font-bold italic text-gold">{tier.recommended}</p>}
                  </div>

                  <div className="space-y-4">
                    <p className="text-[10px] font-bold text-gold uppercase tracking-[0.2em]">Includes:</p>
                    <ul className="space-y-3">
                      {tier.features.map((f, i) => (
                        <li key={i} className="flex gap-3 text-xs text-navy/60 font-sans">
                          <Check size={14} className="text-gold shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {tier.freeFeatures && (
                    <div className="mt-6 p-6 bg-gold/5 border border-gold/20 rounded-lg space-y-4 border-dashed">
                      <p className="text-[11px] font-bold text-gold uppercase tracking-[0.3em]">FREE</p>
                      <ul className="space-y-3">
                        {tier.freeFeatures.map((f, i) => (
                          <li key={i} className="flex gap-3 text-[11px] text-navy font-bold font-sans uppercase tracking-widest">
                            <Check size={14} className="text-gold shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {tier.examples && (
                    <div className="space-y-4">
                      <p className="text-[10px] font-bold text-gold uppercase tracking-[0.2em]">Examples:</p>
                      <div className="flex flex-wrap gap-2">
                        {tier.examples.map((ex, i) => (
                          <span key={i} className="text-[10px] px-2 py-1 bg-ivory text-navy/60 rounded">
                            {ex}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-12 pt-8 border-t border-navy/5 space-y-8">
                  <p className="text-sm italic font-serif text-navy/50 leading-relaxed">
                    "{tier.positioning}"
                  </p>
                  <button 
                    onClick={onContactClick} 
                    className={`w-full py-4 px-8 text-[10px] font-bold uppercase tracking-[0.2em] transition-all border-2 ${idx === 1 ? 'bg-navy text-white border-navy hover:bg-gold hover:text-navy hover:border-gold' : 'border-navy text-navy hover:bg-navy hover:text-white'}`}
                  >
                    {tier.cta || "BOOK REVIEW"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What the Retainer Secures */}
      <section className="section-padding bg-white border-y border-gold/10">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-8">
              <span className="caps-label text-gold">The Value Proposition</span>
              <h2 className="title-lg">What your monthly stewardship secures.</h2>
              <p className="text-lg text-navy/60 font-sans leading-relaxed">
                The retainer is not a blank check for activity. It is the management layer that keeps the marketing system aligned, accountable, and improving.
              </p>
            </div>
            <div className="lg:col-span-7 bg-ivory/30 p-12 rounded-xl border border-gold/10">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                  {[
                    "Senior human stewardship",
                    "Strategic oversight",
                    "Brand and demand guidance",
                    "Creative direction and review",
                    "Campaign and channel planning support",
                    "Marketing coordination",
                    "KTC-based decision clarity",
                    "Measurement and learning cadence",
                    "AI-enabled workflow support",
                    "Approval-gated recommendations"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 group">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span className="text-[11px] font-bold uppercase tracking-widest text-navy/80">{item}</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is not included */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-12 space-y-8 max-w-3xl mb-12">
              <span className="caps-label text-gold">Transparency Note</span>
              <h2 className="title-lg">Third-party costs stay separate and client-controlled.</h2>
              <p className="text-xl text-navy/60 font-sans leading-relaxed">
                Luxbury does not hide third-party costs inside vague retainers. When outside services or spend are needed, they are identified clearly and approved by the client before activation.
              </p>
            </div>
          </div>

          <div className="p-12 border-2 border-gold/30 rounded-xl bg-white space-y-12">
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-8 gap-x-12">
                {[
                  "Media spend", "Printing", "Photography", "Film production", 
                  "Event costs", "Paid PR placements", "Software licenses", 
                  "AI usage tokens", "Research tools", "Specialist vendors", 
                  "Sponsorship fees", "OOH placements", "TV / Radio media", 
                  "Packaging production", "Hosting fees", "Partner commissions"
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <span className="text-[10px] text-navy/40 font-bold uppercase tracking-widest">{item}</span>
                    <div className="h-px bg-navy/5 w-full" />
                  </div>
                ))}
             </div>
             <div className="pt-8 border-t border-navy/5 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-sm font-serif italic text-navy/60">"The client controls the account, budget, approval, and activation of third-party costs."</p>
                <div className="flex items-center gap-3 px-6 py-3 bg-navy text-white rounded-full">
                   <ShieldCheck size={16} className="text-gold" />
                   <span className="text-[10px] font-bold uppercase tracking-widest">Guaranteed Control</span>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Why this structure reduces risk */}
      <section className="section-padding bg-white">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center">
            <span className="caps-label text-gold mb-6 block">Risk Reduction</span>
            <h2 className="title-lg">Designed to avoid uncontrolled spend and unnecessary disruption.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { t: "1. Start with clarity", c: "Identify what is working and where the lowest-risk path exists." },
              { t: "2. Use approval gates", c: "No material spend or major change moves forward without approval." },
              { t: "3. Preserve what works", c: "Retain agencies and tools that are useful. No forced change." },
              { t: "4. Scale only what earns it", c: "Improve decision quality before spend increases." }
            ].map((card, idx) => (
              <div key={idx} className="p-10 border border-navy/5 rounded-xl bg-ivory/20 space-y-6">
                <h3 className="text-gold text-[10px] font-bold tracking-[0.2em] uppercase">{card.t}</h3>
                <p className="text-sm text-navy/70 leading-relaxed font-sans">{card.c}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-lg font-serif italic text-navy/60">
             "The purpose is not to add cost. The purpose is to make marketing investment work harder."
          </p>
        </div>
      </section>

      {/* FAQ Bridge */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto text-center space-y-8">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="title-lg">Questions are expected.</h2>
            <p className="text-xl text-navy/60 font-sans">
              If you are concerned about switching risk, existing agency relationships, implementation complexity, or trust, review our FAQ.
            </p>
          </div>
          <button 
           onClick={() => {
             navigate('/faq');
           }}
           className="btn-primary py-4 px-12 border-navy border-2 hover:bg-navy hover:text-white transition-all group"
          >
            <span>VIEW FAQ</span>
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-navy text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_100%)]" />
        <div className="max-w-3xl mx-auto relative z-10 space-y-12">
          <div className="space-y-6">
            <h2 className="title-lg text-white">Start with clarity before you commit to scale.</h2>
            <p className="text-lg text-white/70 font-sans">
              Book a Brand & Demand Review. Luxbury will show what is working, what is assumed, what is connected, and what level of stewardship makes sense for your business.
            </p>
          </div>
          <div className="flex flex-col items-center gap-8">
            <button onClick={onContactClick} className="btn-primary py-6 px-12 border-gold border-2 hover:bg-gold hover:text-navy transition-all group">
              <span>Join the Stewardship</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex flex-col gap-4">
              <button onClick={() => navigate('/')} className="caps-label text-white/40 hover:text-gold transition-colors">
                Return to Home
              </button>
              <p className="text-[10px] tracking-[0.2em] font-bold uppercase text-gold">Predictable stewardship. Client-controlled spend.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, UserCheck, ShieldCheck, TrendingUp, Target, Search, BarChart3, HelpCircle, Lightbulb, Link2, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface DifferentiationPageProps {
  onContactClick: () => void;
}

export default function DifferentiationPage({ onContactClick }: DifferentiationPageProps) {
  const navigate = useNavigate();

  const execCards = [
    {
      title: "For the CEO",
      icon: <Target className="w-5 h-5 text-gold" />,
      copy: "Differentiation clarifies where the business should win and why the market should choose it."
    },
    {
      title: "For the CFO",
      icon: <ShieldCheck className="w-5 h-5 text-gold" />,
      copy: "Differentiation reduces waste by aligning spend to a clearer customer, message, and commercial objective."
    },
    {
      title: "For the CMO",
      icon: <TrendingUp className="w-5 h-5 text-gold" />,
      copy: "Differentiation gives creative, media, PR, content, and measurement a shared strategic direction."
    },
    {
      title: "For the Owner/Operator",
      icon: <UserCheck className="w-5 h-5 text-gold" />,
      copy: "Differentiation protects what makes the business special while turning it into a clearer system for growth."
    }
  ];

  const capabilityItems = [
    { title: "Customer Research", copy: "Who buys, why they buy, what they value, what they resist, and what changes their behavior." },
    { title: "Market & Category Intelligence", copy: "Where the brand competes, what the market rewards, and where competitors are vulnerable." },
    { title: "Segmentation & Positioning", copy: "Which customers matter most, what role the brand should play, and how it should be positioned." },
    { title: "Brand Promise & Proof", copy: "What the brand claims, why it is credible, and how that promise should show up in experience." },
    { title: "Message Architecture", copy: "The hierarchy of what must be said clearly, consistently, and repeatedly across channels." },
    { title: "Equity & CLV Logic", copy: "How the brand builds preference, pricing power, loyalty, and long-term customer value." },
    { title: "Creative Guardrails", copy: "The rules that keep design, content, media, PR, and campaigns aligned with the brand." },
    { title: "Measurement Priorities", copy: "What must be measured to understand whether differentiation is strengthening demand." }
  ];

  const researchInputs = [
    "Customer interviews", "Search and social listening", "Competitive mapping", 
    "Website and conversion analysis", "Review and sentiment analysis", "Category and market research",
    "Sales and CRM data", "First-party data review", "Brand perception indicators",
    "Channel and campaign performance", "AI-assisted pattern detection"
  ];

  const useCases = [
    {
      type: "Small Business Below $2M",
      business: "Owner-led premium local market",
      quote: "“We thought we needed more posts and a better flyer. Luxbury helped us see that the real issue was clarity — who our highest-value customers were and how to turn that into repeat visits.”",
      clarified: ["Best customer types", "Local point of difference", "First-party data opportunity", "Brand experience gaps"]
    },
    {
      type: "Medium Business Up to $20M",
      business: "Scaling consumer goods brand",
      quote: "“We had activity everywhere. Luxbury helped us define what the brand should stand for, which customers mattered most, and which initiatives should actually guide growth.”",
      clarified: ["Target customer segments", "Product hierarchy", "Brand promise and proof", "Measurement questions"]
    },
    {
      type: "Large Business Over $20M",
      business: "Multi-location hospitality group",
      quote: "“What we lacked was one clear view of what made the brand different and which activities were actually building long-term preference versus short-term noise.”",
      clarified: ["Brand architecture", "Priority guest segments", "Loyalty drivers", "Agency alignment issues"]
    }
  ];

  return (
    <div className="bg-ivory pt-24 min-h-screen font-sans">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden bg-ivory">
        <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-5 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_100%)] z-10" />
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-12 mb-12">
            <button onClick={() => navigate('/')} className="flex items-center gap-4 text-[10px] font-bold tracking-[0.2em] uppercase text-navy/40 hover:text-gold transition-colors group mb-12">
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              <span>Back to How Luxbury Works</span>
            </button>
          </div>
          <div className="lg:col-span-7 space-y-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <span className="text-gold text-[11px] tracking-[0.3em] font-bold uppercase italic block">Layer One: Differentiation</span>
              <h1 className="title-xl">
                Where Strategy Starts,<br />
                Lives, and Grows.
              </h1>
            </motion.div>
            
            <div className="space-y-8 max-w-xl">
              <p className="text-xl md:text-2xl text-navy/80 leading-relaxed font-light">
                Differentiation defines why your brand should matter, who it should matter to, and how every decision should reinforce that value.
              </p>
              <p className="text-sm italic text-navy/40 font-serif border-l border-gold/30 pl-6">
                Customer centricity is the core. Business goals are the driver. Brand equity and customer lifetime value are the long-term measures of success.
              </p>
            </div>

            <div className="flex flex-wrap gap-8 items-center pt-4">
              <button onClick={onContactClick} className="btn-primary">
                Join the Stewardship
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
             <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-lux-navy border border-gold/10 relative">
                <img 
                  src="https://images.unsplash.com/photo-1434626881859-194d67b2b86f?q=80&w=2070&auto=format&fit=crop" 
                  alt="Strategic Brand Atelier"
                  className="w-full h-full object-cover grayscale brightness-75"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
             </div>
             <div className="absolute -bottom-10 -left-10 p-8 bg-white shadow-lux-ivory border border-gold/20 max-w-[280px] hidden md:block">
                <p className="text-[10px] font-bold tracking-widest text-gold uppercase mb-4">Strategic Intent</p>
                <p className="text-sm font-serif italic text-navy/70 uppercase">"Before you scale the spend, clarify what you are trying to make true in the mind of the customer."</p>
             </div>
          </div>
        </div>
      </section>

      {/* Why Differentiation First */}
      <section className="section-padding bg-white border-y border-gold/10">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-24">
            <div className="lg:col-span-6 space-y-8">
              <span className="caps-label text-gold">Commercial Foundation</span>
              <h2 className="title-lg">If the brand is unclear, everything after it becomes more expensive.</h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xl text-navy/60 leading-relaxed">
                Creative becomes subjective. Media becomes inefficient. Campaigns become disconnected. Differentiation defines the customer, category, and value proposition that must guide every downstream action.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {execCards.map((card, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 border border-navy/5 rounded-xl bg-ivory/20 hover:border-gold/30 transition-all group"
              >
                <div className="mb-6">{card.icon}</div>
                <h3 className="text-lg font-serif mb-4 text-navy">{card.title}</h3>
                <p className="text-sm text-navy/60 leading-relaxed font-sans">{card.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Centricity */}
      <section className="section-padding bg-ivory">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <div className="space-y-6">
            <span className="caps-label text-gold">THE OPERATING TRUTH</span>
            <h2 className="title-lg">The customer is not an audience segment.</h2>
          </div>
          <p className="text-lg md:text-xl text-navy/70 leading-relaxed max-w-4xl mx-auto space-y-4">
            <span className="block font-semibold text-gold text-xl md:text-2xl mb-4 font-sans">
              Segments help organize demand. They do not replace customer understanding.
            </span>
            <span className="block font-light text-navy/90 mb-4">
              Luxbury starts with the customer because brand value only matters when customers act on it — when they notice, choose, buy, stay, spend more, and recommend.
            </span>
            <span className="block font-sans text-xs md:text-sm text-navy/50 uppercase tracking-wider font-semibold">
              That means every decision is tested against the customer: what they want, what they need, what they desire, what they trust, and what will move them from attention to action.
            </span>
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left py-12">
             {[
              {
                num: "01",
                title: "UNDERSTAND",
                desc: "Know the customer’s needs, desires, context, barriers, triggers, and value potential.",
                icon: <Search className="w-5 h-5 text-gold" />
              },
              {
                num: "02",
                title: "POSITION",
                desc: "Define why the brand matters, who it matters to, and why the customer should choose it.",
                icon: <Target className="w-5 h-5 text-gold" />
              },
              {
                num: "03",
                title: "CREATE",
                desc: "Build the messages, assets, offers, and experiences that make the brand easier to notice, trust, and remember.",
                icon: <Lightbulb className="w-5 h-5 text-gold" />
              },
              {
                num: "04",
                title: "ACTIVATE",
                desc: "Reach customers through the right channels, at the right moments, with the right reason to act.",
                icon: <ArrowRight className="w-5 h-5 text-gold" />
              },
              {
                num: "05",
                title: "LEARN",
                desc: "Measure what customers actually do — not just what campaigns deliver — and identify what should change.",
                icon: <BarChart3 className="w-5 h-5 text-gold" />
              },
              {
                num: "06",
                title: "GROW",
                desc: "Improve acquisition, retention, loyalty, expansion, and lifetime value through each cycle.",
                icon: <TrendingUp className="w-5 h-5 text-gold" />
              }
            ].map((step, idx) => (
              <div 
                key={idx} 
                className="bg-white/40 border border-navy/5 hover:border-gold/30 rounded-xl p-8 hover:-translate-y-1 transition-all duration-300 shadow-sm relative group"
              >
                {/* Visual marker */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-navy/5 group-hover:bg-gold transition-colors duration-500 rounded-t-xl" />
                
                <div className="flex justify-between items-center mb-6">
                  <span className="font-mono text-3xl font-light italic text-gold">{step.num}</span>
                  <div className="opacity-60 group-hover:opacity-100 transition-opacity">
                    {step.icon}
                  </div>
                </div>

                <h3 className="text-md lg:text-lg font-serif font-bold tracking-tight text-navy uppercase mb-3 group-hover:text-gold transition-colors">
                  {step.title}
                </h3>
                
                <p className="text-xs lg:text-sm text-navy/70 leading-relaxed font-sans">
                  {step.desc}
                </p>
                
                {/* Custom subtitle tag highlighting Step 06 commercial goals */}
                {step.num === "06" && (
                  <div className="mt-4 pt-3 border-t border-navy/5 grid grid-cols-2 gap-1 text-[9px] font-mono uppercase tracking-wider text-navy/50">
                    <div>• Acquisition</div>
                    <div>• Retention</div>
                    <div>• Loyalty</div>
                    <div>• Expansion</div>
                  </div>
                )}
              </div>
             ))}
          </div>
          
          <p className="text-base md:text-lg font-serif italic text-navy/85 max-w-3xl mx-auto border-t border-navy/10 pt-8 leading-relaxed">
            "The goal is not just to reach customers. The goal is to understand why they choose, stay, spend more, and recommend — <span className="text-gold font-sans font-semibold not-italic">then build the system around that truth.</span>"
          </p>
        </div>
      </section>

      {/* Capability Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
            <div className="lg:col-span-5">
              <span className="caps-label text-gold mb-6 block">Capability Grid</span>
              <h2 className="title-lg">The strategic foundation before the work begins.</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
            {capabilityItems.map((item, idx) => (
              <div key={idx} className="space-y-4 group">
                <div className="h-[1px] w-8 bg-gold group-hover:w-full transition-all duration-700" />
                <h3 className="text-lg font-serif italic text-navy group-hover:text-gold transition-colors">{item.title}</h3>
                <p className="text-sm text-navy/60 leading-relaxed font-sans">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Research */}
      <section className="section-padding bg-navy text-white">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          <div className="lg:col-span-5 space-y-8">
            <span className="caps-label text-gold">Intelligence Console</span>
            <h2 className="title-lg text-white">Research is not a report. It is the basis for better decisions.</h2>
            <p className="text-lg text-white/60 leading-relaxed max-w-md">
              Luxbury uses research to reduce guesswork before dollars are committed. We identify pattern recognition and synthesis to guide experienced choice.
            </p>
            <div className="p-8 bg-white/5 border border-white/10 rounded-lg">
               <p className="text-sm italic font-serif text-gold/80">
                 Human judgment remains central. AI helps accelerate research synthesis, but strategic choices are guided by experienced marketers.
               </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="bg-ivory/5 p-10 rounded-xl border border-white/5 backdrop-blur-sm shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {researchInputs.map((input, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 border border-white/5 rounded bg-white/[0.02] hover:bg-white/[0.05] hover:border-gold/30 transition-all group">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold/40 group-hover:bg-gold transition-colors" />
                    <span className="text-[11px] font-bold uppercase tracking-widest text-white/60 group-hover:text-white transition-all">{input}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KTC Section */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center space-y-6">
            <span className="caps-label text-gold">Process Logic</span>
            <h2 className="title-lg">Before the brand moves forward, we separate evidence from assumption.</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Know", copy: "What do we already know about the customer, category, brand, and competition?", icon: <Search className="text-gold w-6 h-6" /> },
              { title: "Think", copy: "What do we believe but still need to validate before making major execution decisions?", icon: <Lightbulb className="text-gold w-6 h-6" /> },
              { title: "Connect", copy: "What must remain connected across brand identity, website, PR, and measurements?", icon: <Link2 className="text-gold w-6 h-6" /> }
            ].map((card, idx) => (
              <div key={idx} className="p-12 bg-white rounded-xl shadow-lux-ivory border border-gold/10 hover:border-gold transition-colors text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-ivory mb-8 group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <h3 className="title-md mb-6">{card.title}</h3>
                <p className="text-navy/60 leading-relaxed font-sans">{card.copy}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 p-6 bg-white/50 border border-navy/5 rounded-lg text-center max-w-sm mx-auto">
             <span className="text-[10px] font-bold uppercase tracking-widest text-gold mr-3">Learn:</span>
             <span className="text-sm font-sans text-navy/50 italic">What must we research or measure next?</span>
          </div>
        </div>
      </section>

      {/* Multiplier Logic */}
      <section className="section-padding bg-white overflow-hidden">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20 items-end">
            <div className="lg:col-span-7 space-y-6">
              <span className="caps-label text-gold">The Growth Flywheel</span>
              <h2 className="title-lg">The multiplier starts before the media spend.</h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-lg text-navy/60 font-sans leading-relaxed">
                The Multiplier is created when differentiation ensures every downstream layer is aligned. When differentiation is strong, every channel has more to work with.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 items-stretch">
             {[
               "Customer Truth", "Brand Position", "Creative System", "Demand Activation", "Learning Loop", "Brand Equity & CLV"
             ].map((text, idx) => (
               <div key={idx} className="flex-1 flex flex-col items-center justify-center p-8 bg-ivory/30 border border-gold/10 text-center relative group overflow-hidden">
                  <div className="absolute top-4 right-4 text-[10px] font-bold text-gold opacity-30">0{idx+1}</div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy lg:max-w-[120px] relative z-10 group-hover:scale-110 transition-transform">{text}</p>
                  {idx < 5 && (
                    <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-gold z-20" size={16} />
                  )}
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Trust & Risk */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-10">
            <span className="caps-label text-gold">Strategic Safety</span>
            <h2 className="title-lg">A safer way to make stronger marketing decisions.</h2>
            <p className="text-lg text-navy/60 font-sans leading-relaxed">
              Differentiation reduces risk because it clarifies the foundation before major spend. We do not ask to abandon what works — we identify what to keep and test.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { t: "Work with what exists", c: "We review existing assets, campaigns, and agencies before recommending change." },
              { t: "Earned Trust", c: "The first phase produces visible clarity: insight, positioning, and action paths." },
              { t: "Client Control", c: "No material spend or brand change moves forward without absolute approval." },
              { t: "Experienced Judgment", c: "Combined leadership with modern, AI-enabled production workflows." }
            ].map((p, i) => (
              <div key={i} className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-widest text-gold">{p.t}</h4>
                <p className="text-sm text-navy/60 font-sans leading-relaxed">{p.c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="section-padding bg-white border-y border-gold/10">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20">
            <span className="caps-label text-gold mb-4 block">Outputs</span>
            <h2 className="title-lg">What you leave with.</h2>
          </div>
          <div className="p-12 bg-ivory/30 border border-gold/10 rounded-xl">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-16">
                {[
                  "Customer insight summary", "Competitive & category map", "Segmentation & targeting",
                  "Positioning direction", "Brand promise & proof", "Message architecture",
                  "Brand & creative guardrails", "Channel implications", "Measurement priorities",
                  "90-day action path"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 group">
                    <Plus className="text-gold w-3 h-3 group-hover:rotate-90 transition-transform" />
                    <span className="text-sm font-bold uppercase tracking-widest text-navy/80">{item}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Illustrative Use Cases */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center space-y-4">
            <span className="caps-label text-gold">Illustrative Use Cases</span>
            <h2 className="title-lg">How differentiation changes the next decision.</h2>
            <p className="text-lg text-navy/50 max-w-2xl mx-auto font-sans">
              These examples show how the Differentiation layer creates clarity before creative, media, and campaign execution begin.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {useCases.map((useCase, idx) => (
               <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-12 rounded-xl shadow-lux-ivory border border-gold/10 flex flex-col h-full group hover:border-gold transition-colors"
               >
                  <p className="text-[10px] font-bold text-gold uppercase tracking-[0.2em] mb-2">{useCase.type}</p>
                  <h4 className="text-sm font-serif italic text-navy/40 mb-8">{useCase.business}</h4>
                  <div className="flex-grow">
                     <p className="text-lg font-serif mb-10 text-navy leading-relaxed">
                       {useCase.quote}
                     </p>
                     <div className="space-y-3 pt-6 border-t border-navy/5">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-gold mb-4">What differentiation clarified:</p>
                        {useCase.clarified.map((c, i) => (
                          <div key={i} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-navy/60 group-hover:text-navy transition-colors">
                            <div className="w-1 h-1 rounded-full bg-gold" />
                            {c}
                          </div>
                        ))}
                     </div>
                  </div>
               </motion.div>
            ))}
          </div>
          <p className="mt-12 text-center text-[10px] uppercase tracking-widest text-navy/30 font-bold italic">
            * TYPICAL SCENARIOS BASED ON RECURRING PATTERNS
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-navy text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_100%)]" />
        <div className="max-w-3xl mx-auto relative z-10 space-y-12">
          <div className="space-y-6">
            <h2 className="title-lg text-white">Clarify the brand before you scale the spend.</h2>
            <p className="text-xl text-white/70 font-sans">
              Start with a Brand & Demand Review. Luxbury will identify the strongest path to demand, loyalty, and long-term brand value.
            </p>
          </div>
          <div className="flex flex-col items-center gap-8">
            <button onClick={onContactClick} className="btn-primary py-6 px-12 border-gold border-2 hover:bg-gold hover:text-navy transition-all group">
              <span>Join the Stewardship</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => navigate('/')} className="caps-label text-white/40 hover:text-gold transition-colors">
              Return to Home
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

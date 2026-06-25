import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, TrendingUp, ShieldCheck, Target, UserCheck, Zap, Layers, BrainCircuit, Activity, BarChart3, LineChart, PieChart, Users, Heart, Wallet, Plus, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface MultiplierPageProps {
  onContactClick: () => void;
}

export default function MultiplierPage({ onContactClick }: MultiplierPageProps) {
  const navigate = useNavigate();

  const execCards = [
    {
      title: "CEO",
      copy: "Sees how brand, demand, customer value, and growth priorities connect.",
      decision: "Better strategic confidence and clearer growth direction."
    },
    {
      title: "CFO",
      copy: "Sees how spend is allocated, what is measurable, and where budget should shift.",
      decision: "Better investment discipline and lower risk of wasted spend."
    },
    {
      title: "CMO",
      copy: "Sees which creative, channels, and insights are improving the system.",
      decision: "Better planning, stronger briefs, and clearer accountability."
    },
    {
      title: "Owner/Operator",
      copy: "Sees what is working without having to manage every agency personally.",
      decision: "More confidence, less overwhelm, and a clear path to growth."
    }
  ];

  const measurementCategories = [
    {
      title: "1. Brand Health",
      icon: <Heart className="w-5 h-5" />,
      measures: "Awareness, recall, consideration, preference, sentiment, branded search, share of search, brand lift.",
      why: "Shows whether the business is building future demand and market memory."
    },
    {
      title: "2. Demand Performance",
      icon: <Target className="w-5 h-5" />,
      measures: "Traffic, leads, sales, conversion rate, CAC/CPA, channel contribution, campaign lift.",
      why: "Shows whether current demand is being captured efficiently."
    },
    {
      title: "3. Customer Value",
      icon: <Users className="w-5 h-5" />,
      measures: "Repeat purchase, retention, basket size, AOV, LTV, loyalty, reactivation, referral activity.",
      why: "Shows whether marketing is improving the quality of the customer base."
    },
    {
      title: "4. Creative Learning",
      icon: <Zap className="w-5 h-5" />,
      measures: "Message performance, asset-level performance, hook response, audience-creative fit.",
      why: "Shows which creative ideas are building attention, trust, and action."
    },
    {
      title: "5. Executive Control",
      icon: <Activity className="w-5 h-5" />,
      measures: "Budget pacing, spend efficiency, margin impact, revenue contribution, incrementality.",
      why: "Helps leadership understand where the next dollar should go."
    }
  ];

  const growthScenarios = [
    {
      type: "Small Business Below $2M",
      business: "Owner-led premium local food market",
      context: "Promotions were inconsistent and the owner couldn't tell which activity actually increased visits.",
      kpis: [
        { label: "STORE TRAFFIC", val: "+18%" },
        { label: "BASKET SIZE", val: "+12%" },
        { label: "REPEAT RATE", val: "+16%" },
        { label: "PROM REV", val: "+22%" }
      ],
      quote: "“We stopped guessing which promotions worked. We could see what brought people in, what increased basket size, and what should be repeated.”"
    },
    {
      type: "Medium Business Up to $20M",
      business: "Scaling consumer goods brand",
      context: "Performance was fragmented across ecommerce, Amazon, media, and wholesale outreach.",
      kpis: [
        { label: "ECOMM REV", val: "+28%" },
        { label: "AMAZON CV", val: "+11%" },
        { label: "CAC", val: "-16%" },
        { label: "B2B INQUIRIES", val: "+24%" }
      ],
      quote: "“The biggest change was not one campaign. It was finally seeing B2C and B2B demand together — and what was building the brand.”"
    },
    {
      type: "Large Business Over $20M",
      business: "Multi-location hospitality group",
      context: "Multiple agencies and high activity, but leadership lacked a single view of campaign influence.",
      kpis: [
        { label: "DIRECT REV", val: "+19%" },
        { label: "BRAND CONSID", val: "+9 pts" },
        { label: "CRM REACTIV", val: "+21%" },
        { label: "REPORT TIME", val: "-40%" }
      ],
      quote: "“We had plenty of activity before. The difference was control. We could finally see how brand, PR, and media were working together.”"
    }
  ];

  return (
    <div className="bg-ivory pt-24 min-h-screen font-sans">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-10 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_100%)] z-10" />
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-20">
          <div className="lg:col-span-12 mb-12">
            <button onClick={() => navigate('/')} className="flex items-center gap-4 text-[10px] font-bold tracking-[0.2em] uppercase text-white/40 hover:text-gold transition-colors group">
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              <span>Back to How Luxbury Works</span>
            </button>
          </div>
          <div className="lg:col-span-7 space-y-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <span className="text-gold text-[11px] tracking-[0.3em] font-bold uppercase italic block">Layer Four: Multiplier</span>
              <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] text-white">
                The Result: Brand x Performance,<br />
                Measured and Improved.
              </h1>
            </motion.div>
            
            <div className="space-y-8 max-w-xl">
              <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-light">
                The Multiplier is Luxbury’s outcome layer — where brand health, demand performance, and customer value are measured in one connected control view.
              </p>
              <p className="text-sm italic text-gold/60 font-serif border-l border-gold/30 pl-6">
                Not brand plus performance. Brand multiplied by performance — guided by experienced stewards and accelerated by AI-enabled learning.
              </p>
            </div>

            <div className="flex flex-wrap gap-8 items-center pt-4">
              <button onClick={onContactClick} className="btn-primary bg-gold text-navy hover:bg-white hover:text-navy">
                Join the Stewardship
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
             <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-white/5 relative">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2026&auto=format&fit=crop" 
                  alt="Executive Command Center"
                  className="w-full h-full object-cover grayscale brightness-50"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent opacity-60" />
                <div className="absolute inset-0 p-12 flex flex-col justify-end">
                   <div className="space-y-4">
                      <div className="w-12 h-0.5 bg-gold" />
                      <p className="text-2xl font-serif italic text-white">"One dashboard. One control view. One accountable steward."</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* What Multiplier Means */}
      <section className="section-padding bg-white border-y border-gold/10">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-24">
            <div className="lg:col-span-7 space-y-8">
              <span className="caps-label text-gold">The Compound Effect</span>
              <h2 className="title-lg">The Multiplier is what happens when marketing stops operating in silos.</h2>
              <p className="text-xl text-navy/60 leading-relaxed font-sans">
                When brand strategy, creative, media, and measurement are disconnected, marketing becomes hard to manage. Each partner reports on activity, but leadership struggles to see what drives growth.
              </p>
            </div>
            <div className="lg:col-span-5 pt-8">
              <div className="space-y-6 bg-ivory/50 p-10 border border-gold/10 rounded-xl">
                 <p className="text-sm font-bold uppercase tracking-widest text-navy mb-4">The Multiplier Cycle:</p>
                 <ul className="space-y-4">
                    {[
                      "Brand clarity improves creative",
                      "Better creative improves media response",
                      "Media response creates learning",
                      "Learning improves targeting & CX",
                      "Better CX increases LTV and loyalty"
                    ].map((step, i) => (
                      <li key={i} className="flex items-center gap-4 text-sm font-sans text-navy/70">
                         <ChevronRight className="text-gold w-4 h-4" />
                         {step}
                      </li>
                    ))}
                 </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Matters Now */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-10">
            <span className="caps-label text-gold">Market Shift</span>
            <h2 className="title-lg">Modern marketing has outgrown the old model.</h2>
            <p className="text-lg text-navy/70 leading-relaxed font-sans">
              The old world treated brand, creative, and media as separate workstreams. Today, performance depends on how quickly a business can connect customer insight, creative variation, and media response.
            </p>
            <div className="p-8 bg-white border border-gold/10 rounded-xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <BrainCircuit size={80} />
               </div>
               <p className="text-sm italic font-serif text-navy/60 leading-relaxed relative z-10">
                 "AI alone is not the advantage. Experienced stewardship plus AI-enabled learning is the advantage."
               </p>
            </div>
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-10 bg-navy text-white rounded-xl space-y-4">
                <h4 className="text-gold text-[10px] font-bold uppercase tracking-widest">The Competitive Advantage</h4>
                <p className="text-xl font-serif">A system that learns faster, spends smarter, and protects brand equity.</p>
             </div>
             <div className="p-10 bg-gold text-navy rounded-xl space-y-4">
                <h4 className="text-navy/60 text-[10px] font-bold uppercase tracking-widest">The Multiplier Logic</h4>
                <p className="text-xl font-serif">Brand multiplied by performance. Every cycle improved.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Comparison: Doom Loop vs Multiplier */}
      <section className="section-padding bg-white">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center space-y-6">
            <span className="caps-label text-gold">Comparative Logic</span>
            <h2 className="title-lg">From the performance plateau to compounding growth.</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-gold/20 rounded-xl overflow-hidden border border-gold/20">
            {/* Column 1: Doom Loop */}
            <div className="bg-white p-16 space-y-12">
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-navy/30">Traditional Model</span>
                <h3 className="text-3xl font-serif italic text-navy/40">The Doom Loop</h3>
              </div>
              <ul className="space-y-6">
                {[
                  "Overweights short-term performance only",
                  "Optimizes against narrow, misleading metrics",
                  "Cuts long-term brand investment",
                  "Weakens future demand pools",
                  "Makes paid media work harder for less reach",
                  "Rising acquisition costs and stagnant growth"
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 text-sm text-navy/40 font-sans line-through opacity-60">
                    <span className="text-gold">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Column 2: Multiplier */}
            <div className="bg-navy p-16 space-y-12 text-white relative">
              <div className="absolute top-0 right-0 p-8">
                 <TrendingUp className="text-gold/20 w-24 h-24" />
              </div>
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gold">The Luxbury Model</span>
                <h3 className="text-3xl font-serif text-white">The Multiplier</h3>
              </div>
              <ul className="space-y-6">
                {[
                  "Connects brand and performance as one system",
                  "Measures current and future demand pools",
                  "Improves creative and media together",
                  "Builds brand equity and customer LTV",
                  "Uses AI to test, update, and learn faster",
                  "Helps decide what to keep, cut, or scale"
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 text-sm text-white/80 font-sans">
                    <span className="text-gold">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 text-center p-8 bg-ivory/30 rounded-lg">
             <p className="text-lg font-serif italic text-navy/60">
                Performance works best when it has brand equity to convert. Brand works best when connected to demand.
             </p>
          </div>
        </div>
      </section>

      {/* Measurement Framework */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20 items-end">
            <div className="lg:col-span-8 space-y-6">
              <span className="caps-label text-gold">Accountability</span>
              <h2 className="title-lg">Measured through one control view.</h2>
              <p className="text-xl text-navy/60 font-sans max-w-2xl">
                The Multiplier is measured by connecting brand, demand, customer, creative, and financial indicators into one executive evaluation layer.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
             {measurementCategories.map((cat, idx) => (
               <div key={idx} className="p-8 bg-white border border-gold/10 rounded-xl hover:border-gold transition-all group flex flex-col justify-between">
                  <div>
                    <div className="text-gold mb-6 group-hover:scale-110 transition-transform">{cat.icon}</div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-navy mb-4">{cat.title}</h3>
                    <div className="space-y-4">
                       <p className="text-[11px] text-navy/40 font-bold uppercase tracking-widest">Measures:</p>
                       <p className="text-xs text-navy/70 leading-relaxed font-sans">{cat.measures}</p>
                    </div>
                  </div>
                  <div className="mt-8 pt-6 border-t border-navy/5">
                     <p className="text-[15px] italic text-gold/80 font-serif">{cat.why}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* KTC Section */}
      <section className="section-padding bg-white border-y border-gold/10">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center space-y-6 max-w-3xl mx-auto">
            <span className="caps-label text-gold">Learning Cycle</span>
            <h2 className="title-lg">The learning loop that makes marketing more investable.</h2>
            <p className="text-lg text-navy/50 font-sans">
              The goal is not perfect attribution. The goal is better decisions with enough evidence to act.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: "Know", copy: "What do we know from evidence about brand health, response, and spend efficiency?" },
              { title: "Think", copy: "What do we believe but still need to validate through better measurement?" },
              { title: "Connect", copy: "What activity is connected to what outcome — and where is the friction?" },
              { title: "Learn", copy: "What must we test, change, or stop before the next budget cycle?" }
            ].map((card, idx) => (
              <div key={idx} className="p-10 bg-ivory/20 border border-gold/10 rounded-xl relative group">
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gold group-hover:w-full transition-all duration-700" />
                <h3 className="title-md mb-6">{card.title}</h3>
                <p className="text-sm text-navy/60 leading-relaxed font-sans">{card.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI + Human stewardship */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 space-y-8">
            <span className="caps-label text-gold">Strategic Stewardship</span>
            <h2 className="title-lg">AI makes the learning faster. Stewardship makes it useful.</h2>
            <p className="text-lg text-navy/60 leading-relaxed font-sans">
              AI identifies patterns and generates variations. Stewardship interprets the data, protects the brand, and provides experienced trade-off guidance.
            </p>
            <div className="p-4 bg-navy/5 border border-navy/10 rounded-lg">
               <p className="text-xs italic text-navy/40 font-bold uppercase tracking-widest">
                 * NO MATERIAL SPEND OR BRAND DECISION MOVES FORWARD WITHOUT CLIENT APPROVAL.
               </p>
            </div>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-px bg-gold/10 border border-gold/10 rounded-xl overflow-hidden">
             <div className="bg-white p-12 space-y-8">
                <h4 className="text-xs font-bold tracking-widest uppercase text-gold">AI Supports</h4>
                <ul className="space-y-4">
                   {[
                     "Pattern recognition", "Creative variation", "Reporting synthesis", "Channel updates",
                     "Attribution review", "Audience signal analysis", "Scenario testing", "Learning cycles"
                   ].map((item, i) => (
                     <li key={i} className="flex gap-4 text-xs font-bold uppercase tracking-widest text-navy/40">
                        <Plus size={12} className="text-gold" />
                        {item}
                     </li>
                   ))}
                </ul>
             </div>
             <div className="bg-navy p-12 space-y-8 text-white">
                <h4 className="text-xs font-bold tracking-widest uppercase text-gold">Human Stewards Decide</h4>
                <ul className="space-y-4">
                   {[
                     "Brand direction", "Strategic trade-offs", "Creative judgment", "Budget recommendations",
                     "Customer priorities", "What to scale or stop", "Narrative meaning", "Asset protection"
                   ].map((item, i) => (
                     <li key={i} className="flex gap-4 text-xs font-bold uppercase tracking-widest text-white/50">
                        <ShieldCheck size={12} className="text-gold" />
                        {item}
                     </li>
                   ))}
                </ul>
             </div>
          </div>
        </div>
      </section>

      {/* Control Dashboard */}
      <section className="section-padding bg-navy relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_rgba(197,160,89,0.05)_0%,_transparent_50%)]" />
        <div className="max-w-screen-2xl mx-auto">
          <div className="max-w-2xl mb-24 space-y-8">
            <span className="caps-label text-gold">Executive Command</span>
            <h2 className="title-lg text-white">One dashboard. One control view. One accountable steward.</h2>
            <p className="text-lg text-white/60 font-sans">
              The Multiplier is managed through a single executive view that connects work across brand, creative, media, customer, and financial outcomes.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {[
               { t: "Brand Health", d: "Awareness, preference, sentiment, reviews, branded search." },
               { t: "Demand Performance", d: "Traffic, leads, sales, CAC, CPA, channel contribution." },
               { t: "Creative Learning", d: "Asset response, message testing, audience fit, video performance." },
               { t: "Customer Value", d: "Repeat purchase, retention, basket size, LTV, loyalty." },
               { t: "Financial Control", d: "Budget pacing, approved spend, media allocation, margin impact." },
               { t: "KTC Learning Map", d: "What is known, assumed, connected, and being tested next." },
               { t: "Stewardship Actions", d: "Recommended actions, approval gates, risks, and next cycle priorities." }
             ].map((mod, idx) => (
               <div key={idx} className="p-8 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors group">
                  <div className="flex items-center gap-4 mb-4">
                     <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                     <h4 className="text-[11px] font-bold uppercase tracking-widest text-white group-hover:text-gold transition-colors">{mod.t}</h4>
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed font-sans">{mod.d}</p>
               </div>
             ))}
             <div className="p-8 bg-gold rounded-xl flex items-center justify-center text-center">
                <p className="text-navy font-serif italic text-lg">"Built for execution control."</p>
             </div>
          </div>
        </div>
      </section>

      {/* Executive Benefits */}
      <section className="section-padding bg-white">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center">
            <span className="caps-label text-gold mb-6 block">Executive Resonance</span>
            <h2 className="title-lg">Different leaders. One clearer view.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {execCards.map((card, idx) => (
              <div key={idx} className="p-10 border border-navy/5 rounded-xl bg-ivory/20 space-y-6">
                <h3 className="text-gold text-[10px] font-bold tracking-[0.2em] uppercase">{card.title}</h3>
                <div className="space-y-4">
                  <p className="text-sm text-navy/70 leading-relaxed font-sans">{card.copy}</p>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-navy/30 pt-4 border-t border-navy/5">Value: <span className="text-navy">{card.decision}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="section-padding bg-ivory overflow-hidden">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-24 text-center space-y-6">
            <span className="caps-label text-gold">Multiplier Scenarios</span>
            <h2 className="title-lg">How connected learning turns into compounding growth.</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {growthScenarios.map((scenario, idx) => (
               <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-12 rounded-xl shadow-lux-ivory border border-gold/10 flex flex-col h-full group hover:border-gold transition-colors"
               >
                  <p className="text-[10px] font-bold text-gold uppercase tracking-[0.2em] mb-2">{scenario.type}</p>
                  <h4 className="text-sm font-serif italic text-navy/40 mb-8">{scenario.business}</h4>
                  <div className="flex-grow space-y-8">
                     <p className="text-lg font-serif mb-10 text-navy leading-relaxed italic">
                       {scenario.quote}
                     </p>
                     <div className="grid grid-cols-2 gap-4 py-8 border-y border-navy/5">
                        {scenario.kpis.map((kpi, k) => (
                          <div key={k}>
                            <p className="text-[9px] font-bold text-navy/40 uppercase mb-1">{kpi.label}</p>
                            <p className="text-xl font-serif text-navy">{kpi.val}</p>
                          </div>
                        ))}
                     </div>
                     <div className="space-y-4">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-gold">The Multiplier Effect:</p>
                        <p className="text-xs text-navy/60 font-sans leading-relaxed">{scenario.context}</p>
                     </div>
                  </div>
               </motion.div>
            ))}
          </div>
          <p className="mt-16 text-center text-[10px] uppercase tracking-widest text-navy/30 font-bold italic">
            * ILLUSTRATIVE SCENARIOS BASED ON RECURRING PATTERNS
          </p>
        </div>
      </section>

      {/* Deliverables */}
      <section className="section-padding bg-white border-y border-gold/10">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20">
            <span className="caps-label text-gold mb-4 block">The Deliverable</span>
            <h2 className="title-lg">What you leave with.</h2>
          </div>
          <div className="p-12 bg-ivory/30 border border-gold/10 rounded-xl">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-16">
                {[
                  "Executive control dashboard concept", "Brand health measurement structure", "Demand performance view",
                  "Creative learning map", "Customer value indicators", "Spend and budget visibility",
                  "KTC Learning Map", "Quarterly stewardship recommendations", "Test-and-learn roadmap",
                  "Budget reallocation guidance", "Campaign improvement priorities", "AI-supported reporting"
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

      {/* CTA */}
      <section className="section-padding bg-navy text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_100%)]" />
        <div className="max-w-3xl mx-auto relative z-10 space-y-12">
          <div className="space-y-6">
            <h2 className="title-lg text-white">Build the system that learns.</h2>
            <p className="text-xl text-white/70 font-sans">
              Start with a Brand & Demand Review. Luxbury will show you how to turn activity into a measurable learning system that compounds over time.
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

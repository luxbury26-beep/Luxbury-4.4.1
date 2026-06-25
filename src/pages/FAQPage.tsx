import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  Plus, 
  Minus, 
  HelpCircle, 
  ChevronRight, 
  Award, 
  ShieldCheck, 
  Activity, 
  FileCheck,
  Cpu
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface FAQPageProps {
  onContactClick: () => void;
}

interface QAItem {
  id: string;
  category: 'system' | 'capabilities' | 'costs' | 'results';
  question: string;
  answer: string;
  highlighted?: boolean;
}

export default function FAQPage({ onContactClick }: FAQPageProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'all' | 'system' | 'capabilities' | 'costs' | 'results'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>("disrupt");

  const categories = [
    { id: 'all', name: 'ALL INQUIRIES' },
    { id: 'system', name: 'SYSTEM INTEGRATION & RISK' },
    { id: 'capabilities', name: 'VALUE & PRACTICAL FIT' },
    { id: 'costs', name: 'COSTS, CONTRACTS & DATA' },
    { id: 'results', name: 'MEASUREMENT & SPECIFIC RESULTS' }
  ];

  // The comprehensive questions list, meticulously aligned with other sections of the Luxbury app
  const allFaqs: QAItem[] = [
    {
      id: "disrupt",
      category: "system",
      question: "We have spent time and money building our current systems. How do you avoid disrupting them?",
      answer: "Luxbury avoids disruptive rip-and-replace transformations. We work as a stewardship layer above your existing environment, coordinating and orchestrating your current media, creative pipelines, customer data infrastructure, and marketing channels. Change is executed in smooth, controlled phases tied strictly to visible commercial priorities.",
      highlighted: true
    },
    {
      id: "startover",
      category: "system",
      question: "We already have agencies or marketing structures in place. Do we have to start over?",
      answer: "No. Our methodology is built to protect and amplify your current equity. We begin with a Brand & Demand Review of what you already have — including agencies, freelance talent, media accounts, analytics, and internal workflows. The first step is not to discard, but to clarify: what works, what is duplicated, and what needs tighter creative and strategic integration.",
      highlighted: true
    },
    {
      id: "cdp",
      category: "capabilities",
      question: "How does Luxbury work with our existing customer data and CDP/CRM environment?",
      answer: "Luxbury is completely system-agnostic and built to play nice with your existing stack. Whether you use traditional CRM/CDP suites (HubSpot, Salesforce, Segment) or modern Composable CDPs (Snowflake, Hightouch, Census), we feed Luxbury with live customer insight so that customer data serves as practical creative and media direction rather than dry retrospective reports."
    },
    {
      id: "parallel",
      category: "system",
      question: "Can Luxbury run in parallel with our existing agencies or internal marketing team?",
      answer: "Yes, this is our standard operational model. Rather than forcing a costly vendor switch, we provide an orchestrating, unified strategic brief. This reduces coordination drag, solves fragmentation, and ensures that internal creatives, production units, and media buyers are all executing from a single, high-fidelity learning loop."
    },
    {
      id: "whatis",
      category: "capabilities",
      question: "Is Luxbury an agency, a consultancy, or software?",
      answer: "Luxbury is none of the above in isolation. We are a specialized marketing company centered on High-Performance Brand Stewardship. While consultants offer advice, agencies produce tactical pieces, and SaaS tools organize workflow, Luxbury represents an operating standard that bridges all three parts: strategic integration, creative deployment (our Creative layer), target media demand, and continuous learning."
    },
    {
      id: "trust",
      category: "capabilities",
      question: "How is Luxbury different from traditional marketing agencies?",
      answer: "Traditional legacy agencies are built to sell billable production hours and encourage volume-based advertising spend, which leads to disconnected creative outputs. Luxbury operates differently: we align the creative system with actual unit economics (CAC, LTV, margins) and work directly around your existing platform controls. Human strategic judgment is paired with modern creative operations to keep campaigns consistent.",
      highlighted: true
    },
    {
      id: "results",
      category: "results",
      question: "How quickly should we expect to see commercial value?",
      answer: "Immediate value is realized through tighter operational alignment, cleaner positioning, and the rapid elimination of obvious media spend waste. Incremental commercial results (such as improvements in customer acquisition, organic retention, brand loyalty, and customer expansion) depend on your brand's underlying purchase cycle, and typically compound over 30 to 90 days as we test and optimize."
    },
    {
      id: "deliver",
      category: "results",
      question: "What specific outputs do we receive at the very beginning of an engagement?",
      answer: "Our initial engagement produces actionable executive deliverables: a comprehensive Brand & Demand Review, a clean 'Know / Think / Connect' strategic map outlining positioning gaps, a list of immediate low-risk growth multipliers, and a practical operating plan across Differentiation, Creative, and Demand channels."
    },
    {
      id: "costcontrol",
      category: "costs",
      question: "How do we control costs and avoid open-ended project fees?",
      answer: "Every Luxbury stewardship layer is governed by clear quarterly scopes, explicit approval gates, and flat pricing tiers. Media spends, specialized production, and usage fees must be authorized by your leadership before activation. You maintain complete sovereignty over budgets and priorities at all times."
    },
    {
      id: "bestsuited",
      category: "capabilities",
      question: "Who is Luxbury best suited for?",
      answer: "We are built for premium brands, e-commerce leaders, and high-growth mid-market businesses that have outgrown informal marketing methods but reject the coordination drag and high cost of traditional agencies. This includes organizations managing complex agency rosters, diverse assets, or under-leveraged customer data."
    },
    {
      id: "notfit",
      category: "capabilities",
      question: "When is Luxbury NOT the right fit?",
      answer: "Luxbury is not right for businesses searching for cheap volume hacks, one-off isolated designs, or short-term transactional loops detached from brand health. It is also not a fit for leadership unwilling to clarify clear commercial goals, define target user economics, or participate in a structured performance rhythm."
    },
    {
      id: "control",
      category: "costs",
      question: "Will we lose control over our brand asset libraries or customer data?",
      answer: "No. You retain absolute ownership of all logins, media accounts, brand intellectual properties, customer datasets, and reporting dashboards. Luxbury operates purely as a secure custodian of these tools, aiming to organize, protect, and activate your data more useful for active decision-making."
    },
    {
      id: "manager",
      category: "capabilities",
      question: "What makes this lower-risk than hiring a full-time marketing manager?",
      answer: "A single manager adds execution capacity but rarely possesses senior-level proficiency across all disciplines — brand strategy, high-end creative direction, performance media engineering, agency governance, and data stack architecture. Luxbury provides complete access to an entire stewardship ecosystem at a flat, predictable cost."
    },
    {
      id: "anotheragency",
      category: "capabilities",
      question: "What makes this lower-risk than hiring another legacy agency?",
      answer: "Adding another agency to your roster often exacerbates fragmentation, introduces competing agendas, and increases communication complexity. Luxbury acts as a unifying layer to orchestrate the resources you already have, ensuring they execute consistently and learn from the same performance signals."
    },
    {
      id: "test",
      category: "results",
      question: "Can we run a trial or pilot before committing to full stewardship?",
      answer: "Yes. We offer a structured 30- to 90-day pilot focusing on the Brand & Demand Review and a single high-priority campaign pipeline. This provides a clear, low-risk playground to evaluate our operational fit, creative quality, and communication rhythm before making any long-term commitment."
    }
  ];

  const filteredFaqs = useMemo(() => {
    return allFaqs.filter(faq => {
      const matchTab = activeTab === 'all' || faq.category === activeTab;
      const matchSearch = searchQuery.trim() === '' || 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchTab && matchSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="bg-ivory pt-24 min-h-screen font-sans text-navy selection:bg-gold/25">
      
      {/* Page Header */}
      <section className="section-padding relative overflow-hidden bg-white border-b border-navy/5">
        <div className="absolute inset-0 bg-gradient-to-b from-navy/[0.01] to-transparent pointer-events-none" />
        
        <div className="max-w-screen-xl mx-auto space-y-8 relative z-10">
          
          <button 
            onClick={() => navigate('/')} 
            className="inline-flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-[0.2em] text-navy/65 hover:text-gold transition-colors group mb-4"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1.5 transition-transform text-gold" />
            <span>Return to Home</span>
          </button>

          <div className="space-y-4 max-w-4xl">
            <div className="flex items-center gap-2">
              <span className="caps-label text-gold">DECISION CLARITY HUB</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold/50" />
              <span className="font-mono text-[10px] text-navy/40 tracking-wider">KTC v4.4</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif text-navy uppercase tracking-tight leading-none">
              Rigorous answers for senior leadership.
            </h1>
            <p className="text-sm md:text-md text-navy/70 max-w-3xl leading-relaxed pt-2">
              Marketing change shouldn't be governed by excitement or vendor pressure. Review our comprehensive FAQs to learn how Luxbury connects brand strategy, creative operations, and media performance without disrupting your current team or systems.
            </p>
          </div>

          {/* Interactive Controls (Search & Tabs) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-center border-t border-navy/5">
            
            {/* Search Input */}
            <div className="lg:col-span-4 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-navy/40" />
              <input 
                type="text" 
                placeholder="Search queries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-ivory border border-navy/10 rounded-lg py-3 pl-11 pr-4 text-xs font-mono focus:border-gold outline-none transition-colors placeholder:text-navy/30"
              />
            </div>

            {/* TAB Navigation */}
            <div className="lg:col-span-8 flex flex-wrap gap-2 overflow-x-auto pb-1 lg:pb-0 justify-start lg:justify-end">
              {categories.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    setExpandedId(null); // Reset expands when changing tabs
                  }}
                  className={`px-4 py-2.5 rounded-md text-[10px] font-mono tracking-wider transition-all duration-200 ${
                    activeTab === tab.id 
                      ? 'bg-navy text-white font-bold border border-navy' 
                      : 'bg-white hover:bg-ivory text-navy/60 border border-navy/5 hover:border-navy/10'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* FAQs Body Section */}
      <section className="section-padding">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Sticky Summary Card on the Left */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="bg-navy text-white p-8 rounded-xl border border-gold/30 shadow-xl space-y-6">
                <blockquote className="space-y-4">
                  <span className="font-mono text-xs text-gold font-bold uppercase tracking-widest block">Core Steward Doctrine</span>
                  <p className="font-serif italic text-sm md:text-base text-white/95 leading-relaxed">
                    "We do not ask you to change your systems, fires, or tools. Real stewardship is about reducing friction and establishing true accountability over what you already possess."
                  </p>
                </blockquote>
                
                <div className="pt-4 border-t border-white/10 space-y-3 font-sans text-xs text-white/70">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck size={14} className="text-gold shrink-0 mt-0.5" />
                    <span>Zero rip-and-replace risk</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Award size={14} className="text-gold shrink-0 mt-0.5" />
                    <span>Works with traditional & composable CDPs</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Activity size={14} className="text-gold shrink-0 mt-0.5" />
                    <span>Compounding learn loop cadence</span>
                  </div>
                </div>

                <button 
                  onClick={onContactClick} 
                  className="w-full btn-primary bg-gold text-navy hover:bg-white hover:text-navy group font-mono py-3.5 tracking-wider text-[10px]"
                >
                  <span>REQUEST SAFE INTRODUCTION</span>
                </button>
              </div>

              {/* Pilot Alert Box */}
              <div className="bg-white p-6 rounded-xl border border-navy/5 space-y-2">
                <div className="flex items-center gap-2">
                  <FileCheck size={14} className="text-gold" />
                  <span className="font-mono text-[10px] text-navy font-bold tracking-widest uppercase">The 30-Day Pilot</span>
                </div>
                <p className="text-xs text-navy/70 leading-relaxed font-sans">
                  The recommended low-commitment starting entry point is our Brand & Demand Review or a specific 30-day pilot. It runs entirely in parallel with your current systems to prove measurable output with zero disruption.
                </p>
              </div>
            </div>

            {/* Questions Grid on the Right */}
            <div className="lg:col-span-8 bg-white border border-navy/5 rounded-2xl p-6 md:p-10 shadow-sm space-y-0">
              
              <div className="flex items-center justify-between pb-6 border-b border-navy/5 mb-2">
                <span className="font-sans text-xs text-navy/60">
                  Showing <strong className="text-navy">{filteredFaqs.length}</strong> of {allFaqs.length} inquiries
                </span>
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="text-[10px] font-mono text-gold hover:underline uppercase"
                  >
                    Clear Filter
                  </button>
                )}
              </div>

              {filteredFaqs.length > 0 ? (
                <div className="divide-y divide-navy/5">
                  {filteredFaqs.map((faq) => {
                    const isOpen = expandedId === faq.id;
                    return (
                      <div 
                        key={faq.id} 
                        className={`transition-colors duration-200 ${isOpen ? 'bg-ivory/20' : ''}`}
                      >
                        <button
                          onClick={() => setExpandedId(isOpen ? null : faq.id)}
                          className="w-full py-6 text-left flex items-start gap-4 justify-between group"
                          aria-expanded={isOpen}
                        >
                          <div className="space-y-1.5 flex-grow pr-4">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[9px] uppercase tracking-wider text-gold font-bold">
                                {faq.category}
                              </span>
                              {faq.highlighted && (
                                <span className="bg-gold/10 text-gold text-[8px] font-mono px-1.5 py-0.5 rounded tracking-widest uppercase font-semibold">
                                  CRITICAL INFO
                                </span>
                              )}
                            </div>
                            <h3 className="text-xs md:text-sm font-sans font-bold uppercase tracking-[0.12em] text-navy group-hover:text-gold transition-colors leading-snug">
                              {faq.question}
                            </h3>
                          </div>
                          
                          <div className="shrink-0 text-gold pt-1">
                            {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="pb-6 pr-4 lg:pr-16">
                                <p className="text-xs md:text-[13.5px] text-navy/85 font-sans leading-relaxed">
                                  {faq.answer}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-20 text-center space-y-4">
                  <HelpCircle className="w-8 h-8 text-navy/20 mx-auto" />
                  <div className="space-y-1">
                    <p className="text-sm font-sans font-bold text-navy uppercase">No exact matches found</p>
                    <p className="text-xs text-navy/50 font-sans max-w-sm mx-auto">
                      Try searching another term (e.g., "team", "cdp", "risk", "cost", "pilot") or switch categories above.
                    </p>
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section-padding bg-navy text-white text-center border-t border-gold/20">
        <div className="max-w-4xl mx-auto space-y-8">
          <span className="caps-label text-gold">ACTIVE PARTNERSHIP</span>
          <h2 className="text-2xl md:text-4xl font-serif text-white uppercase tracking-tight max-w-2xl mx-auto">
            Ready to test the operating system?
          </h2>
          <p className="text-xs md:text-sm text-white/70 max-w-xl mx-auto leading-relaxed">
            Begin with a strategic compatibility dialogue or secure a tailored Brand & Demand Review to discover where hidden friction is undercutting your campaign efficiency today.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={onContactClick}
              className="btn-primary bg-gold text-navy hover:bg-white hover:text-navy group px-8 tracking-widest font-mono text-xs"
            >
              <span>Join the Stewardship</span>
            </button>
            <button 
              onClick={() => navigate('/')}
              className="text-white/60 hover:text-white font-mono text-[10px] uppercase tracking-widest flex items-center gap-1 p-2"
            >
              <span>VIEW REVENUE MULTIPLIERS</span>
              <ChevronRight size={12} className="text-gold" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Database, Layers, Sparkles, Shield, Cpu, RefreshCw, ZoomIn, HelpCircle } from 'lucide-react';

import comparisonImg from '../assets/images/traditional_vs_composable_cdp_comparison_1779372673976.png';
import architectureImg from '../assets/images/cdp_architecture_diagram_1779372696558.png';

interface CdpComparisonPageProps {
  onContactClick: () => void;
}

export default function CdpComparisonPage({ onContactClick }: CdpComparisonPageProps) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Set default view based on URL query parameter
  const initialView = searchParams.get('view') || 'all';
  const [activeTab, setActiveTab] = useState<'all' | 'traditional' | 'composable'>(
    initialView === 'traditional' || initialView === 'composable' ? initialView : 'all'
  );
  
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  // Smooth scroll to top on first render
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const comparisonData = {
    traditional: {
      title: "Traditional CDP",
      subtitle: "Packaged & Tightly Coupled Solutions",
      desc: "An all-in-one platform where data is copied from your systems, hosted by a third-party vendor, and processed within their restricted environment. High convenience but builds a proprietary silo.",
      pros: [
        "Faster initial system setup if using out-of-the-box templates",
        "Includes vendor-hosted segment builders and pre-built workflows",
        "Less reliance on internal business data engineers for starting phases"
      ],
      cons: [
        "Data duplication increases sync latency and compliance exposure",
        "Inevitably creates vendor lock-in with bundled, restrictive pricing",
        "Cannot easily support complex custom business models or offline databases"
      ],
      metrics: {
        latency: "Syncs in batches (minutes to hours)",
        control: "Limited vendor-defined access parameters",
        flexibility: "Rigid predefined schema structures"
      }
    },
    composable: {
      title: "Composable CDP",
      subtitle: "Modern Warehouse-First Architecture",
      desc: "An unbundled solution where customer data remains 100% inside your owned cloud data warehouse (Snowflake, BigQuery). Specialized, modular tools are added only for target message activation.",
      pros: [
        "Absolute control: zero data duplication outside your cloud boundaries",
        "Highly customizable: easily map advanced metrics, custom tables, or ML scores",
        "Enables extremely flexible, modular pricing and avoids contract lock-ins"
      ],
      cons: [
        "Requires access to a cloud data warehouse structure",
        "Initial configuration demands basic data engineering cooperation"
      ],
      metrics: {
        latency: "Runs near-real-time via continuous streams",
        control: "Absolute customer ownership at all times",
        flexibility: "Infinite schema freedom and custom layouts"
      }
    }
  };

  return (
    <div className="bg-ivory pt-24 min-h-screen font-sans text-navy selection:bg-gold/25 overflow-x-hidden">
      
      {/* Page Header */}
      <section className="section-padding relative overflow-hidden bg-white border-b border-navy/5">
        <div className="absolute inset-0 bg-gradient-to-b from-navy/[0.01] to-transparent pointer-events-none" />
        
        <div className="max-w-screen-xl mx-auto space-y-6 relative z-10">
          <button 
            onClick={() => navigate('/operations')} 
            className="inline-flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-[0.2em] text-navy/65 hover:text-gold transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1.5 transition-transform text-gold" />
            <span>Return to Operations</span>
          </button>

          <div className="space-y-4 max-w-4xl">
            <div className="flex items-center gap-2">
              <span className="caps-label text-gold">ARCHITECTURAL SELECTION</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold/50" />
              <span className="font-mono text-[10px] text-navy/40 tracking-wider">VERSION 4.4</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif text-navy uppercase tracking-tight leading-none">
              CDP Architecture & Comparison
            </h1>
            <p className="text-sm md:text-md text-navy/70 max-w-3xl leading-relaxed pt-1">
              Luxbury is entirely architecture-agnostic. We help brands coordinate, safeguard, and orchestrate their operations whether utilizing traditional suites (Salesforce, HubSpot) or composable cloud data warehouses (Snowflake, BigQuery).
            </p>
          </div>

          {/* Interactive view toggles */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-navy/5">
            {[
              { id: 'all', name: 'ALL SYSTEM MODELS' },
              { id: 'traditional', name: 'TRADITIONAL PACKAGED' },
              { id: 'composable', name: 'COMPOSABLE WAREHOUSE' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 text-[10px] font-mono tracking-wider transition-all duration-200 rounded ${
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
      </section>

      {/* Main Comparative View and Images */}
      <section className="section-padding">
        <div className="max-w-screen-xl mx-auto space-y-16">
          
          {/* PRIMARY GRAPHICS SYSTEM */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Image 1 Column: comparison */}
            <div className="bg-white p-6 rounded-2xl border border-navy/5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gold font-bold">EXECUTIVE DEEP-DIVE</span>
                  <h3 className="text-sm font-sans font-bold uppercase tracking-wider text-navy">
                    1. Traditional vs Composable CDP Matrix
                  </h3>
                </div>
                <button 
                  onClick={() => setZoomImage(comparisonImg)}
                  className="p-2 bg-ivory text-gold hover:text-navy hover:bg-gold/10 rounded transition-colors"
                  title="Zoom Image"
                >
                  <ZoomIn size={14} />
                </button>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-navy/10 bg-navy/5 group cursor-pointer"
                   onClick={() => setZoomImage(comparisonImg)}
              >
                <img 
                  src={comparisonImg} 
                  alt="Traditional vs Composable CDP Comparison Chart"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-102"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <span className="text-white font-mono text-[11px] bg-navy px-4 py-2 rounded-lg tracking-widest border border-gold/40 flex items-center gap-1.5 shadow-md">
                    <ZoomIn size={14} className="text-gold" />
                    <span>EXPAND SCHEMATIC</span>
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-navy/50 font-sans leading-relaxed">
                Highlights 6 key parameters including where data is stored, integration setups, speed of execution, data compliance, and the total cost of ownership.
              </p>
            </div>

            {/* Image 2 Column: architecture */}
            <div className="bg-white p-6 rounded-2xl border border-navy/5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#a88a4c] font-bold">SYSTEM TOPOLOGY</span>
                  <h3 className="text-sm font-sans font-bold uppercase tracking-wider text-navy">
                    2. Customer Data Architecture Diagram
                  </h3>
                </div>
                <button 
                  onClick={() => setZoomImage(architectureImg)}
                  className="p-2 bg-ivory text-gold hover:text-navy hover:bg-gold/10 rounded transition-colors"
                  title="Zoom Image"
                >
                  <ZoomIn size={14} />
                </button>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-navy/10 bg-navy/5 group cursor-pointer"
                   onClick={() => setZoomImage(architectureImg)}
              >
                <img 
                  src={architectureImg} 
                  alt="Customer Data Architecture Diagram"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-102"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <span className="text-white font-mono text-[11px] bg-navy px-4 py-2 rounded-lg tracking-widest border border-gold/40 flex items-center gap-1.5 shadow-md">
                    <ZoomIn size={14} className="text-gold" />
                    <span>EXPAND SCHEMATIC</span>
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-navy/50 font-sans leading-relaxed">
                Illustrates the data path from user tracking events, down to database warehouses, and back out through modern automation activation vectors.
              </p>
            </div>

          </div>

          {/* DETAILED DRILLDOWN MATRICES */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left side analysis */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* TRADITIONAL DETAIL PANEL */}
              {(activeTab === 'all' || activeTab === 'traditional') && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-8 rounded-2xl border border-navy/5 shadow-sm space-y-6"
                >
                  <div className="border-b border-navy/5 pb-4 flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[10px] text-gold font-bold tracking-widest block mb-1">OPTION 01</span>
                      <h2 className="text-lg md:text-xl font-serif text-black uppercase tracking-tight font-bold">
                        {comparisonData.traditional.title}
                      </h2>
                    </div>
                    <span className="bg-navy/[0.04] text-navy/60 font-mono text-[9px] px-2.5 py-1 rounded tracking-wider uppercase">
                      Packaged CDP Env
                    </span>
                  </div>

                  <p className="text-xs md:text-sm text-navy/75 leading-relaxed font-sans">
                    {comparisonData.traditional.desc}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono tracking-widest text-[#2f9e44] uppercase font-bold block">✓ System Advantages</span>
                      <ul className="space-y-2 text-xs text-navy/70 font-sans">
                        {comparisonData.traditional.pros.map((pro, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#2f9e44] font-bold mt-0.5">•</span>
                            <span>{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <span className="text-[10px] font-mono tracking-widest text-gold uppercase font-bold block">⚠️ Operating Constraints</span>
                      <ul className="space-y-2 text-xs text-navy/70 font-sans">
                        {comparisonData.traditional.cons.map((con, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-gold font-bold mt-0.5">•</span>
                            <span>{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-navy/5 text-center">
                    <div className="space-y-1">
                      <span className="font-mono text-[8px] text-navy/40 uppercase block tracking-wider">Sync Latency</span>
                      <span className="text-xs font-mono text-navy/80 font-bold">{comparisonData.traditional.metrics.latency}</span>
                    </div>
                    <div className="space-y-1 border-x border-navy/5">
                      <span className="font-mono text-[8px] text-navy/40 uppercase block tracking-wider">Data Control</span>
                      <span className="text-xs font-mono text-navy/80 font-bold">{comparisonData.traditional.metrics.control}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="font-mono text-[8px] text-navy/40 uppercase block tracking-wider">Flexibility</span>
                      <span className="text-xs font-mono text-navy/80 font-bold">{comparisonData.traditional.metrics.flexibility}</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* COMPOSABLE DETAIL PANEL */}
              {(activeTab === 'all' || activeTab === 'composable') && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-8 rounded-2xl border border-navy/5 shadow-sm space-y-6"
                >
                  <div className="border-b border-navy/5 pb-4 flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[10px] text-gold font-bold tracking-widest block mb-1">OPTION 02</span>
                      <h2 className="text-lg md:text-xl font-serif text-black uppercase tracking-tight font-bold">
                        {comparisonData.composable.title}
                      </h2>
                    </div>
                    <span className="bg-gold/10 text-gold font-mono text-[9px] px-2.5 py-1 rounded tracking-wider uppercase font-semibold">
                      Warehouse First
                    </span>
                  </div>

                  <p className="text-xs md:text-sm text-navy/75 leading-relaxed font-sans">
                    {comparisonData.composable.desc}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono tracking-widest text-[#2f9e44] uppercase font-bold block">✓ System Advantages</span>
                      <ul className="space-y-2 text-xs text-navy/70 font-sans">
                        {comparisonData.composable.pros.map((pro, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#2f9e44] font-bold mt-0.5">•</span>
                            <span>{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <span className="text-[10px] font-mono tracking-widest text-gold uppercase font-bold block">⚠️ Operating Constraints</span>
                      <ul className="space-y-2 text-xs text-navy/70 font-sans">
                        {comparisonData.composable.cons.map((con, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-gold font-bold mt-0.5">•</span>
                            <span>{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-navy/5 text-center">
                    <div className="space-y-1">
                      <span className="font-mono text-[8px] text-navy/40 uppercase block tracking-wider">Sync Latency</span>
                      <span className="text-xs font-mono text-navy/80 font-bold">{comparisonData.composable.metrics.latency}</span>
                    </div>
                    <div className="space-y-1 border-x border-navy/5">
                      <span className="font-mono text-[8px] text-navy/40 uppercase block tracking-wider">Data Control</span>
                      <span className="text-xs font-mono text-navy/80 font-bold">{comparisonData.composable.metrics.control}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="font-mono text-[8px] text-navy/40 uppercase block tracking-wider">Flexibility</span>
                      <span className="text-xs font-mono text-navy/80 font-bold">{comparisonData.composable.metrics.flexibility}</span>
                    </div>
                  </div>
                </motion.div>
              )}

            </div>

            {/* Right side static overview */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              
              <div className="bg-navy text-white p-8 rounded-xl border border-gold/30 shadow-xl space-y-6">
                <div>
                  <span className="font-mono text-xs text-gold font-bold uppercase tracking-widest block mb-2">Core Doctrine</span>
                  <p className="font-serif italic text-sm md:text-base text-white/95 leading-relaxed">
                    "Data is not there for retrospective scorecards. True connection turns user events directly into strategic media and creative direction."
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-4 font-sans text-xs text-white/75">
                  <p>
                    Regardless of your underlying stack details, Luxbury layers secure tracking, compliance loops, and event-based triggers onto your channels.
                  </p>
                  <p>
                    We act as direct stewards of your system interfaces, reducing duplicate billing overhead.
                  </p>
                </div>

                <button 
                  onClick={onContactClick} 
                  className="w-full btn-primary bg-gold text-navy hover:bg-white hover:text-navy font-mono py-3 rounded text-[10px] uppercase tracking-wide flex items-center justify-center gap-2"
                >
                  <Cpu size={12} />
                  <span>REQUEST STACK REVIEW</span>
                </button>
              </div>

              <div className="bg-white p-6 rounded-xl border border-navy/5 space-y-3">
                <div className="flex items-center gap-2 text-navy">
                  <Database size={15} className="text-gold" />
                  <span className="font-sans font-bold text-xs uppercase tracking-wider">Security First</span>
                </div>
                <p className="text-[11px] text-navy/65 leading-relaxed font-sans">
                  Luxbury handles zero customer PI databases direct-to-vendor. We utilize secure programmatic gateways and access tokens to keep client platforms isolated and protected against switching risks or data leakages.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER CALL-TO-ACTION */}
      <section className="section-padding bg-navy text-white text-center border-t border-gold/20">
        <div className="max-w-4xl mx-auto space-y-8">
          <span className="caps-label text-gold">ACTIVE COOPERATIVE STEWARDSHIP</span>
          <h2 className="text-2xl md:text-4xl font-serif text-white uppercase tracking-tight max-w-2xl mx-auto">
            Ready to integrate client data properly?
          </h2>
          <p className="text-xs md:text-sm text-white/70 max-w-xl mx-auto leading-relaxed">
            Discuss your actual technology architecture with senior engineering stewards. Expose performance leakages, custom sync latencies, or redundant agency overhead in under 45 minutes with absolute trust.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={onContactClick}
              className="btn-primary bg-gold text-navy hover:bg-white hover:text-navy px-8 tracking-widest font-mono text-[10px] uppercase py-3.5"
            >
              <span>REQUEST TECHNICAL INTRO</span>
            </button>
            <button 
              onClick={() => navigate('/operations')}
              className="text-white/60 hover:text-white font-mono text-[10px] uppercase tracking-widest p-2"
            >
              <span>RETURN TO WORKFLOWS</span>
            </button>
          </div>
        </div>
      </section>

      {/* FULL EXPANDABLE STATIC ZOOM MODAL */}
      {zoomImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 md:p-8 cursor-zoom-out"
          onClick={() => setZoomImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-w-5xl max-h-[90vh] flex flex-col justify-center items-center space-y-4">
            <img 
              src={zoomImage} 
              alt="Expanded CDP architectural schematic"
              className="max-w-full max-h-[80vh] object-contain border border-gold/20 rounded shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <button 
              onClick={() => setZoomImage(null)}
              className="text-white hover:text-gold font-mono text-xs uppercase tracking-widest bg-navy/80 px-6 py-2 border border-white/20 rounded"
            >
              Close View
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

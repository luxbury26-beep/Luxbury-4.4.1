import { motion } from 'motion/react';
import { ArrowLeft, Target, ShieldCheck, UserCheck, Sparkles, Gem, Landmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface BrandPromisePageProps {
  onContactClick: () => void;
}

export default function BrandPromisePage({ onContactClick }: BrandPromisePageProps) {
  const navigate = useNavigate();

  const handleReturnToProblem = () => {
    navigate('/', { replace: true });
    // Allow the router to transition first, then scroll straight to the scenarios section smoothly
    setTimeout(() => {
      const el = document.getElementById('problem-scenarios-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const promisePillars = [
    {
      id: "high_performance",
      title: "High-Performance",
      formula: "Measurable, Disciplined, Commercially Accountable",
      icon: <Target className="w-8 h-8 text-gold" />,
      tag: "THE ENGINE",
      details: [
        {
          name: "Measurable",
          desc: "Every creative execution, campaign cycle, and media allocation is driven by rigorous, uncorrupted conversion data. No fuzzy metrics, just clean attribution."
        },
        {
          name: "Disciplined",
          desc: "Operational budget is preserved for tested, high-yield pathways. We cut tactical bloat and focus only on compounding marketing equity."
        },
        {
          name: "Commercially Accountable",
          desc: "Our strategic outputs connect directly to your bottom-line commercial metrics—driving target Customer Acquisition Cost (CAC) down and Customer Lifetime Value (LTV) up."
        }
      ]
    },
    {
      id: "brand",
      title: "Brand",
      formula: "Distinctive Customer Value, Market Memory",
      icon: <Gem className="w-8 h-8 text-gold" />,
      tag: "THE IDENTITY",
      details: [
        {
          name: "Distinctive Customer Value",
          desc: "We define a radical point of difference that secures emotional premium, rendering adjacent competitors completely irrelevant to your high-value audience."
        },
        {
          name: "Market Memory",
          desc: "We build long-term brand equity that establishes extreme mental availability across organic search indexes, human memories, and generative model networks."
        }
      ]
    },
    {
      id: "stewards",
      title: "Stewards",
      formula: "Consistent, Governance, Care & Accountability",
      icon: <Landmark className="w-8 h-8 text-gold" />,
      tag: "THE GUARDIANSHIP",
      details: [
        {
          name: "Consistent",
          desc: "A reliable, beautifully governed drumbeat of coherent design, media channels, and narrative pillars that builds compound awareness year after year."
        },
        {
          name: "Governance",
          desc: "Absolute creative and brand asset protection. We act as the elite gatekeepers to guarantee your visual and intellectual brand equity is never diluted."
        },
        {
          name: "Care & Accountability",
          desc: "We manage client budgets, customer trusts, and strategic direction with the deep financial custody and integrity of a long-term commercial partner."
        }
      ]
    }
  ];

  return (
    <div className="bg-navy pt-24 min-h-screen text-white font-sans overflow-hidden relative">
      {/* Absolute high-impact luxury decor background */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_100%)] z-0" />
      <div className="absolute top-0 left-0 w-1/2 h-full bg-white/[0.01] -z-10" />

      <div className="max-w-screen-2xl mx-auto px-8 md:px-16 py-12 relative z-10">
        
        {/* Back navigation link to Modern Marketing Problem */}
        <div className="mb-12">
          <button 
            onClick={handleReturnToProblem} 
            className="flex items-center gap-4 text-[10px] font-bold tracking-[0.2em] uppercase text-white/50 hover:text-gold transition-colors group cursor-pointer"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span>Return to Modern Marketing Problem</span>
          </button>
        </div>

        {/* Brand Promise Opening Section */}
        <div className="mb-16 max-w-4xl">
          <span className="text-gold text-[11px] tracking-[0.3em] font-bold uppercase italic block mb-3">THE FOUNDATION PLATFORM</span>
          <h1 className="text-4xl md:text-6xl font-serif text-white font-light tracking-tight leading-tight">
            The Luxbury <span className="italic text-gold">Brand Promise</span>
          </h1>
        </div>

        {/* Three Colossal Pillars Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 items-stretch">
          {promisePillars.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white/[0.03] border border-white/5 hover:border-gold/20 rounded-2xl p-8 md:p-10 flex flex-col justify-between transition-all duration-300 shadow-xl group relative overflow-hidden"
            >
              {/* Highlight ribbon */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-white/5 group-hover:bg-gold transition-colors duration-500" />
              
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-mono tracking-widest font-bold text-gold uppercase">
                    {pillar.tag}
                  </span>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 group-hover:scale-110 transition-transform duration-300">
                    {pillar.icon}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl md:text-3xl font-serif text-white font-bold group-hover:text-gold transition-colors duration-300">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-gold/80 font-mono tracking-wider italic leading-normal">
                    {pillar.formula}
                  </p>
                </div>

                {/* Sublist mapping the definitions */}
                <div className="space-y-6 pt-6 border-t border-white/5">
                  {pillar.details.map((detail, dIdx) => (
                    <div key={dIdx} className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                        <h4 className="text-sm font-sans font-extrabold uppercase tracking-widest text-[#C5A059] opacity-95">
                          {detail.name}
                        </h4>
                      </div>
                      <p className="text-xs leading-relaxed text-white/70 font-light pl-3.5">
                        {detail.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action and metrics reference */}
              <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-[9px] font-mono text-white/40">
                <span className="tracking-widest uppercase">STEWARDSHIP_DRILLED</span>
                <span className="text-gold tracking-widest font-semibold">[ PILLAR.0{index+1} ]</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer actions inside page */}
        <div className="pt-12 border-t border-white/10 flex flex-col items-center gap-8 text-center pb-12">
          <div className="space-y-3">
            <h3 className="text-xl font-serif font-light text-white">Ready to govern your brand equity?</h3>
            <p className="text-sm text-white/50 font-sans max-w-xl leading-relaxed">
              Contact Luxbury today. We construct the strategy, deploy the creative systems, activate highly targeted media, and measure raw compound results.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            <button 
              onClick={onContactClick} 
              className="btn-primary border-gold border-2 hover:bg-gold hover:text-navy transition-all duration-300 cursor-pointer"
            >
              Join the Stewardship
            </button>
            <button 
              onClick={handleReturnToProblem} 
              className="px-8 py-4 bg-transparent text-white border border-white/20 font-sans uppercase tracking-[0.18em] text-[10px] font-semibold hover:border-gold hover:bg-white/5 transition-all duration-300 cursor-pointer"
            >
              Return to Modern Marketing Problem
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ArrowRight, CornerDownRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface FAQItemProps {
  key?: number | string;
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

function FAQItem({ question, answer, isOpen, onClick }: FAQItemProps) {
  return (
    <div className="border-t border-gold/30">
      <button
        onClick={onClick}
        className="w-full py-6 md:py-8 flex items-center justify-between text-left group transition-all"
        aria-expanded={isOpen}
      >
        <span className="text-navy font-sans font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs leading-snug group-hover:text-gold transition-colors pr-8">
          {question}
        </span>
        <div className="flex-shrink-0 text-gold transition-transform duration-300">
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="pb-6 md:pb-8 pr-4 lg:pr-16">
              <p className="text-navy/80 font-sans leading-relaxed text-xs md:text-sm max-w-4xl">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FAQProps {
  onContactClick: () => void;
}

export default function FAQ({ onContactClick }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const navigate = useNavigate();

  // Condensed high-impact home questions focused on immediate trust and operational fit
  const condensedFaqs = [
    {
      question: "We already have marketing structures in place. Do we have to start over?",
      answer: "No. Luxbury is not designed to disrupt or replace existing structures. We work as a stewardship layer above your current system, reviewing what already performs and connecting the moving parts across brand, creative campaigns, media, data, and workflows. The goal is to improve decision-making and performance without operational shock."
    },
    {
      question: "How does Luxbury avoid disrupting our ongoing business activity?",
      answer: "We avoid disruptive rip-and-replace transformations by operating around your existing technology stack, including customer CRMs, traditional CDPs, and modern composable CDPs. By acting as a quiet orchestrator of your agencies, freelancers, and platforms, we reduce coordination drag while preserving full customer control."
    },
    {
      question: "How do we know if Luxbury is the right fit for our brand?",
      answer: "Luxbury is designed for premium brands and fast-growing businesses that have outgrown fragmented, siloed marketing but don't want more administrative vendor overhead. It is ideal for leadership seeking cohesive creative consistency, robust customer loyalty, and accountable media spend tied directly to acquisition and retention."
    }
  ];

  return (
    <section id="faq" className="bg-ivory section-padding border-b border-gold/20">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Header Area */}
          <div className="lg:col-span-5 space-y-8 h-fit lg:pr-8">
            <div className="space-y-4">
              <span className="caps-label text-gold">DECISION CLARITY</span>
              <h2 className="text-2xl md:text-4xl font-serif text-black uppercase tracking-tight leading-tight">
                Questions that protect your marketing equity.
              </h2>
            </div>
            
            <div className="space-y-6 text-navy/70 font-sans text-xs md:text-sm leading-relaxed">
              <p>
                Luxbury is designed to reduce marketing execution risk. High-performance brands don't need random activity; they need rigorous coordination, complete strategic alignment, and faster market learning cycles.
              </p>
              <p className="border-l border-gold/40 pl-4 font-serif italic text-navy/80">
                "Before we spend, we clarify. The brand builds future demand while media performance captures demand today."
              </p>
            </div>

            {/* Link to Full dedicated FAQ page */}
            <div className="pt-4">
              <button
                onClick={() => navigate('/faq')}
                className="inline-flex items-center gap-3.5 px-6 py-3.5 bg-navy text-white text-[10px] font-mono font-bold tracking-[0.2em] uppercase rounded-lg border border-gold/25 hover:border-gold shadow-md hover:bg-navy/90 transition-all duration-300 group"
              >
                <span>EXPLORE ALL 15+ GENERAL FAQs</span>
                <ArrowRight size={13} className="text-gold group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* FAQ Area */}
          <div className="lg:col-span-7">
            <div className="border-b border-gold/30">
              {condensedFaqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index}
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                />
              ))}
            </div>

            {/* Section Closing CTA */}
            <motion.div 
               initial={{ opacity: 0, y: 15 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="mt-12 p-8 md:p-10 bg-white rounded-xl shadow-lux-ivory border border-gold/15 flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="space-y-3 max-w-xl">
                <h3 className="text-md md:text-lg font-serif font-bold text-navy uppercase tracking-tight">
                  Start with complete safe clarity.
                </h3>
                <p className="text-xs text-navy/70 leading-relaxed font-sans">
                  Begin with a structured Brand & Demand Review. We clarify your positioning, outline your growth multipliers, and expose inefficiencies with zero immediate risk.
                </p>
              </div>

              <div className="shrink-0">
                <button 
                  onClick={onContactClick} 
                  className="btn-primary group text-[9px] font-mono tracking-widest uppercase flex items-center gap-2"
                >
                  <span>Join the Stewardship</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

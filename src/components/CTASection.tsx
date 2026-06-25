import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  onContactClick: () => void;
}

export default function CTASection({ onContactClick }: CTASectionProps) {
  return (
    <section className="bg-navy section-padding text-white relative overflow-hidden">
      {/* Background seal/flair */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] border border-white/5 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] border border-white/5 rounded-full pointer-events-none animate-pulse-slow" />

      <div className="max-w-screen-2xl mx-auto text-center relative z-10 space-y-12">
        <div className="space-y-6">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="caps-label text-gold"
          >
            Ready to Begin
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="title-lg text-white max-w-4xl mx-auto"
          >
            Build a healthier brand and a stronger demand system.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/70 font-sans max-w-2xl mx-auto"
          >
            Sign up free, stay in full control, pay only for what you use, and a Luxbury Stewards will personally onboard you, and always be there to guide and support you.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col items-center gap-6"
        >
          <button onClick={onContactClick} className="btn-primary py-6 px-12 border-gold border-2 hover:bg-gold hover:text-navy transition-all group">
            <span className="text-sm">Join the Stewardship</span>
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-gold font-serif font-bold text-2xl md:text-3xl tracking-tight mt-2">
            Stewards of the Brand
          </p>
        </motion.div>
      </div>
    </section>
  );
}

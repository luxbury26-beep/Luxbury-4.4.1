import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { useState, FormEvent } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/40 backdrop-blur-md px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.95 }}
            className="w-full max-w-2xl bg-ivory rounded-xl shadow-lux-navy overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-navy/40 hover:text-navy transition-colors"
            >
              <X size={24} />
            </button>

            {!isSubmitted ? (
              <div className="p-8 md:p-12">
                <div className="mb-10">
                  <span className="caps-label text-gold mb-2 block">Tell us where to begin</span>
                  <h2 className="title-md mb-4 text-navy">Book a Brand & Demand Review.</h2>
                  <p className="text-navy/60 font-sans text-sm">
                    We will review your brand, demand activity, and current marketing structure.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="caps-label text-[9px] text-gold">First Name</label>
                      <input 
                        required 
                        type="text" 
                        className="w-full bg-transparent border-b border-navy/20 py-2 focus:border-gold outline-none transition-colors text-navy"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="caps-label text-[9px] text-gold">Last Name</label>
                      <input 
                        required 
                        type="text" 
                        className="w-full bg-transparent border-b border-navy/20 py-2 focus:border-gold outline-none transition-colors text-navy"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="caps-label text-[9px] text-gold">Company</label>
                    <input 
                      required 
                      type="text" 
                      className="w-full bg-transparent border-b border-navy/20 py-2 focus:border-gold outline-none transition-colors text-navy"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="caps-label text-[9px] text-gold">Email Address</label>
                      <input 
                        required 
                        type="email" 
                        className="w-full bg-transparent border-b border-navy/20 py-2 focus:border-gold outline-none transition-colors text-navy"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="caps-label text-[9px] text-gold">Phone Number</label>
                      <input 
                        required 
                        type="tel" 
                        className="w-full bg-transparent border-b border-navy/20 py-2 focus:border-gold outline-none transition-colors text-navy"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="caps-label text-[9px] text-gold">Annual Revenue Range</label>
                      <select className="w-full bg-transparent border-b border-navy/20 py-2 focus:border-gold outline-none transition-colors text-navy appearance-none cursor-pointer">
                        <option value="">Select range...</option>
                        <option value="below-2m">Below $2M</option>
                        <option value="2m-20m">$2M–$20M</option>
                        <option value="over-20m">Over $20M</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="caps-label text-[9px] text-gold">Main Challenge</label>
                      <select className="w-full bg-transparent border-b border-navy/20 py-2 focus:border-gold outline-none transition-colors text-navy appearance-none cursor-pointer">
                        <option value="">Select challenge...</option>
                        <option value="unclear-brand">Unclear brand</option>
                        <option value="inconsistent-creative">Inconsistent creative</option>
                        <option value="weak-demand">Weak demand</option>
                        <option value="fragmented">Fragmented agencies/vendors</option>
                        <option value="poor-measurement">Poor measurement</option>
                        <option value="leadership">Need senior marketing leadership</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary w-full group mt-4">
                    <span>REQUEST REVIEW</span>
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="w-8 h-8 rounded-full border-2 border-gold border-t-transparent animate-spin-slow flex items-center justify-center">
                    <div className="w-4 h-4 bg-gold rounded-full" />
                  </div>
                </div>
                <h2 className="title-md mb-4 text-navy">Thank you.</h2>
                <p className="text-navy/60 font-sans">
                  We will be in touch to schedule your Brand & Demand Review.
                </p>
                <button 
                  onClick={onClose}
                  className="mt-8 btn-secondary"
                >
                  CLOSE
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

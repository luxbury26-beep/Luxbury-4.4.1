import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface HeroProps {
  onContactClick: () => void;
}

export default function Hero({ onContactClick }: HeroProps) {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 px-8 md:px-16 overflow-hidden bg-ivory">
      {/* Cinematic Overlay Texture */}
      <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-10 bg-[radial-gradient(circle_at_center,_#ffffff_0%,_transparent_100%)] z-10"></div>
      <div className="absolute top-0 right-0 w-1/3 h-full bg-navy/[0.02] -z-10"></div>

      <div className="max-w-screen-2xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left: Vision & Hero Message */}
        <div className="lg:col-span-7 flex flex-col items-start gap-10 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <h1 
              onClick={() => navigate('/brand-promise')}
              className="title-xl cursor-pointer hover:text-gold transition-colors duration-500 group select-none"
              title="Click to view our Brand Promise"
            >
              High-Performance<br />
              Brand Stewards.
              <span className="block text-[11px] font-sans font-extrabold uppercase tracking-[0.3em] text-gold mt-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-1 group-hover:translate-y-0 pl-1">
                [ Click to view our brand promise ↗ ]
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="space-y-8"
          >
            <p className="text-xl md:text-2xl text-navy/80 leading-relaxed max-w-lg font-light">
              Connecting strategy, creative execution, media, and measurement into one accountable marketing engine.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="flex flex-wrap gap-10 items-center"
          >
            <button onClick={onContactClick} className="btn-primary">
              Join the Stewardship
            </button>
            <button className="flex items-center gap-4 text-[11px] font-bold tracking-[0.15em] uppercase group">
              <span>See How Luxbury Works</span>
              <div className="w-12 h-[1px] bg-gold group-hover:w-16 transition-all duration-300"></div>
            </button>
          </motion.div>
        </div>

        {/* Right: Operational Engine (Grid System) excerpt */}
        <div className="lg:col-span-5 h-full hidden lg:grid grid-rows-4 gap-4">
            <div 
              onClick={() => navigate('/differentiation')}
              className="bg-navy p-8 text-white border-l-2 border-gold shadow-lux-navy flex flex-col justify-center relative overflow-hidden cursor-pointer group transition-all duration-500"
              aria-label="Explore Luxbury Differentiation"
            >
                <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute right-[-20px] top-[-20px] text-white/5 text-8xl font-serif group-hover:scale-110 transition-transform duration-500">01</div>
                <p className="text-gold text-[9px] tracking-widest font-bold uppercase mb-1 group-hover:translate-x-1 transition-transform">Layer One</p>
                
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-serif text-white group-hover:text-gold transition-colors">Differentiation</h3>
                  <span className="caps-label text-[8px] text-gold opacity-0 group-hover:opacity-100 transition-opacity">Explore Differentiation</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-white/70 leading-snug">Clarify the brand value, market positioning, and core customer message.</p>
                  <ArrowRight size={16} className="text-gold opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                </div>
            </div>
            <div 
              onClick={() => navigate('/operations')}
              className="bg-white p-8 border border-gold/20 shadow-lux-ivory flex flex-col justify-center cursor-pointer group hover:border-gold transition-all duration-500 relative overflow-hidden"
              aria-label="Explore Luxbury Creative"
            >
                <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <p className="text-gold text-[9px] tracking-widest font-bold uppercase mb-1 group-hover:translate-x-1 transition-transform">Layer Two</p>
                
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-serif group-hover:text-gold transition-colors">Creative</h3>
                  <span className="caps-label text-[8px] text-gold opacity-0 group-hover:opacity-100 transition-opacity">Explore Creative</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-navy/60 leading-snug">Turn strategy into usable creative, campaigns, and content.</p>
                  <ArrowRight size={16} className="text-gold opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                </div>
            </div>
            <div 
              onClick={() => navigate('/demand')}
              className="bg-white p-8 border border-gold/20 shadow-lux-ivory flex flex-col justify-center cursor-pointer group hover:border-gold transition-all duration-500 relative overflow-hidden"
              aria-label="Explore Luxbury Demand"
            >
                <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <p className="text-gold text-[9px] tracking-widest font-bold uppercase mb-1 group-hover:translate-x-1 transition-transform">Layer Three</p>
                
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-serif group-hover:text-gold transition-colors">Demand</h3>
                  <span className="caps-label text-[8px] text-gold opacity-0 group-hover:opacity-100 transition-opacity">Explore Demand</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-navy/60 leading-snug">Activate the market through media, advertising, search, and social.</p>
                  <ArrowRight size={16} className="text-gold opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                </div>
            </div>
            <div 
              onClick={() => navigate('/multiplier')}
              className="bg-gold p-8 text-navy flex flex-col justify-center shadow-lux-ivory relative group cursor-pointer hover:-translate-y-1 transition-all duration-500 overflow-hidden"
              aria-label="Explore Luxbury Multiplier"
            >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute right-4 bottom-4 w-12 h-12 bg-black/5 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                   <div className="w-6 h-6 border-2 border-navy rounded-full"></div>
                </div>
                <p className="text-navy text-[9px] tracking-widest font-bold uppercase mb-1 group-hover:translate-x-1 transition-transform">The Result</p>
                
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-serif tracking-tight italic group-hover:text-white transition-colors">Multiplier</h3>
                  <span className="caps-label text-[8px] text-navy/40 opacity-0 group-hover:opacity-100 transition-opacity">Explore The Multiplier</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-navy/80 leading-snug">Measure, learn, and make every marketing dollar work harder.</p>
                  <ArrowRight size={16} className="text-navy opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}


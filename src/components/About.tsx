import { motion } from 'motion/react';
import { AlertCircle, Target, Sparkles } from 'lucide-react';

export default function About() {
  const frames = [
    {
      id: "closing-problem",
      tag: "THE PROBLEM",
      title: "Fragmented Ecosystems",
      icon: AlertCircle,
      iconColor: "text-red-600/80",
      accentBorder: "border-red-500/10",
      bgStyle: "bg-[#fbf9f6] border border-red-500/10",
      copy: "Marketing has become fragmented. Businesses are spending across agencies, tools, platforms, content, media, and data systems without enough control over how it all works together. The result is inconsistent brand expression, inefficient media spend, underused customer intelligence, and weak accountability for business outcomes."
    },
    {
      id: "closing-promise",
      tag: "THE PROMISE",
      title: "Active Steward System",
      icon: Sparkles,
      iconColor: "text-gold",
      accentBorder: "border-gold/30",
      bgStyle: "bg-white border-2 border-gold/30 shadow-lux-gold",
      isPremium: true,
      copy: "Luxbury is your High-Performance Brand Steward — protecting what makes your brand valuable, connecting creative and media to customer demand, and making the entire marketing system accountable to performance, equity, and growth."
    },
    {
      id: "closing-outcome",
      tag: "THE OUTCOME",
      title: "Compounding Growth",
      icon: Target,
      iconColor: "text-navy",
      accentBorder: "border-navy/10",
      bgStyle: "bg-navy text-white border border-navy shadow-lux-dark",
      isDark: true,
      copy: "A clearer brand. Smarter execution. Less waste. Stronger customer demand. Better marketing decisions over time — so you stop leaking value through fragmented marketing and start compounding customer trust, brand preference, media efficiency, and commercial growth."
    }
  ];

  return (
    <section className="bg-ivory section-padding border-y border-navy/5 relative overflow-hidden" id="system-closing-mandate">
      {/* Editorial Decorative Coordinates */}
      <div className="absolute top-4 left-6 pointer-events-none text-[8px] font-mono text-navy/20 uppercase tracking-[0.25em] hidden md:block">
        LUXBURY SYSTEMIC STATEMENT // REFLEX_MODEL v2.8
      </div>

      <div className="max-w-screen-2xl mx-auto space-y-16">
        
        {/* Short Executive Narrative Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-navy tracking-tight leading-tight" id="closing-framework-heading">
            Unifying Your Marketing Architecture
          </h2>
          <div className="h-[1px] w-12 bg-gold/40 mx-auto mt-2"></div>
        </div>

        {/* 3-Column Premium Framework Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-12 items-stretch" id="closing-framework-grid">
          {frames.map((frame, idx) => {
            const IconComponent = frame.icon;
            return (
              <motion.div
                key={frame.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.15 }}
                className={`rounded-2xl p-8 md:p-10 flex flex-col justify-between transition-all duration-300 hover:scale-[1.015] relative group outline-none ${frame.bgStyle}`}
                id={frame.id}
              >
                <div className="space-y-6">
                  {/* Metric-style Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-navy/5">
                    <span className={`text-[20px] font-mono tracking-[0.2em] uppercase font-bold ${
                      frame.isDark ? "text-gold" : "text-[#a88a4c]"
                    }`}>
                      {frame.tag}
                    </span>
                    <IconComponent size={18} className={frame.iconColor} />
                  </div>

                  {/* Title */}
                  <h3 className={`text-2xl font-serif tracking-tight leading-snug ${
                    frame.isDark ? "text-white" : "text-navy"
                  }`}>
                    {frame.title}
                  </h3>

                  {/* Copy content requested exactly */}
                  <p className={`font-sans text-[14px] md:text-[15px] leading-relaxed font-light ${
                    frame.isDark ? "text-white/80" : "text-navy/80"
                  }`}>
                    {frame.copy}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

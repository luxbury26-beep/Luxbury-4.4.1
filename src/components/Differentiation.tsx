import { motion } from 'motion/react';

export default function Differentiation() {
  const comparisons = [
    {
      type: "Consultants",
      action: "Advise",
      luxbury: "Stewards and executes."
    },
    {
      type: "Agencies",
      action: "Deliver pieces",
      luxbury: "Connects the whole system."
    },
    {
      type: "Software",
      action: "Organizes work",
      luxbury: "Decides what should be done, why it matters, and how it improves."
    }
  ];

  return (
    <section id="differentiation" className="bg-navy section-padding text-white">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20 items-end">
          <div className="lg:col-span-12 space-y-6">
            <span className="caps-label text-gold">Market Distinction</span>
            <h2 className="title-lg text-white">
              Not a consultant. Not another agency. Not software alone.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1px bg-white/10 border border-white/10 rounded-xl overflow-hidden">
          {comparisons.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="p-12 bg-navy flex flex-col justify-between group"
            >
              <div className="space-y-8">
                <div>
                  <h3 className="title-md text-white mb-2">{item.type}</h3>
                  <p className="text-white/40 font-serif italic text-xl">{item.action}.</p>
                </div>
                
                <div className="w-12 h-[1px] bg-gold group-hover:w-full transition-all duration-700" />
                
                <div>
                  <span className="caps-label text-gold block mb-2">Luxbury</span>
                  <p className="text-xl text-white font-sans leading-relaxed">
                    {item.luxbury}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="title-md !leading-relaxed max-w-4xl mx-auto uppercase tracking-wider font-serif text-white/90">
            RESHAPING MARKETING FOR A MODERN WORLD
            <span className="block text-gold font-mono text-xs md:text-sm tracking-[0.25em] mt-3 not-italic">
              DISCIPLINED, DIFFERENTIATED, DEMAND STEWARDS.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

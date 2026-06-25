import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Zap, Layers, PlayCircle, Globe, Layout, Video, Camera, Box, Share2, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import designImg from '../assets/images/regenerated_image_1779366661215.jpg';
import packagingImg from '../assets/images/regenerated_image_1779367141305.jpg';
import oohImg from '../assets/images/regenerated_image_1779367581598.jpg';
import podcastImg from '../assets/images/regenerated_image_1779367416676.jpg';

interface OperationsPageProps {
  onContactClick: () => void;
}

export default function OperationsPage({ onContactClick }: OperationsPageProps) {
  const navigate = useNavigate();

  const meansCards = [
    {
      title: "Creative Direction",
      icon: <Globe className="w-5 h-5" />,
      copy: "Brand-aligned concepts, campaign ideas, art direction, design systems, and message frameworks."
    },
    {
      title: "Production",
      icon: <Camera className="w-5 h-5" />,
      copy: "Photo shoots, film production, event capture, launch assets, product visuals, and high-quality content creation."
    },
    {
      title: "Campaign Build",
      icon: <Layout className="w-5 h-5" />,
      copy: "Landing pages, digital ads, email assets, social content, OOH, print, PR materials, and channel-specific creative."
    },
    {
      title: "Workflow & Governance",
      icon: <Layers className="w-5 h-5" />,
      copy: "Briefs, approvals, asset management, version control, brand consistency, and coordination across teams and vendors."
    }
  ];

  const createsGrid = [
    {
      title: "Digital Design",
      items: ["Websites", "Landing pages", "Mobile app interfaces", "E-commerce experiences", "Campaign pages", "Digital brand systems"]
    },
    {
      title: "Content & Video",
      items: ["Short-form video", "Long-form brand films", "Social video", "Paid media video", "Website hero films", "Product storytelling"]
    },
    {
      title: "Production Studio",
      items: ["Live photo shoots", "Film shoots", "Product photography", "Lifestyle photography", "Event capture", "Launch content"]
    },
    {
      title: "Brand & Physical Creative",
      items: ["Packaging", "Print", "OOH", "Signage", "Campaign collateral", "Brand environments"]
    },
    {
      title: "Campaign & Media Assets",
      items: ["Paid social", "Paid search creative", "CTV / TV / Radio", "Email", "PR", "Podcasts", "Sponsorship activations"]
    },
    {
      title: "Experiential",
      items: ["Physical events", "Promotions", "Product launches", "Pop-ups", "Tastings", "Live activations", "Partner experiences"]
    }
  ];

  const aiBenefits = [
    "Faster creative variations",
    "Lower-cost asset development",
    "Rapid channel updates",
    "Better testing and attribution visibility",
    "Stronger connection between creative and performance"
  ];

  const flowSteps = [
    { title: "Strategic brief", copy: "Clarify the business goal, audience, message, and channel need." },
    { title: "Creative direction", copy: "Define the idea, visual system, content approach, and execution standard." },
    { title: "Production", copy: "Create the assets through design, film, photography, copy, or specialist production." },
    { title: "Deployment", copy: "Prepare the work for media, PR, digital, events, retail, and owned channels." },
    { title: "Optimization", copy: "Measure results, update assets, and make the next cycle stronger." }
  ];

  return (
    <div className="bg-ivory pt-24 min-h-screen">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden flex items-center min-h-[70vh] bg-ivory">
        <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-10 bg-[radial-gradient(circle_at_center,_#ffffff_0%,_transparent_100%)] z-10" />
        <div className="absolute top-0 right-0 w-1/3 h-full bg-navy/[0.02] -z-10" />
        
        <div className="max-w-screen-2xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-10 z-20">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <span className="text-gold text-[11px] tracking-[0.3em] font-bold uppercase italic block">Luxbury Operations</span>
              <h1 className="title-xl">
                Where Strategy Becomes<br />
                Market-Ready Work.
              </h1>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-8">
              <p className="text-xl md:text-2xl text-navy/80 leading-relaxed max-w-lg font-light">
                Luxbury turns brand strategy into premium creative, production, campaigns, and customer-facing experiences — built for the channels where perception and demand are created.
              </p>
              <p className="text-sm italic text-navy/40 font-serif max-w-md">
                Digital design. Film. Photography. Packaging. Events. Campaigns. PR. Media assets. AI-enabled versioning and optimization.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-wrap gap-8 items-center">
              <button onClick={onContactClick} className="btn-primary">
                Join the Stewardship
              </button>
              <button onClick={() => navigate('/')} className="flex items-center gap-4 text-[11px] font-bold tracking-[0.15em] uppercase group">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                <span>Back to Home</span>
              </button>
            </motion.div>
          </div>

          <div className="lg:col-span-5 h-full hidden lg:block overflow-hidden rounded-xl shadow-lux-navy border border-gold/20">
             <div className="relative aspect-[4/5] bg-navy/5 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                  alt="Production Studio"
                  className="w-full h-full object-cover grayscale brightness-75 hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
             </div>
          </div>
        </div>
      </section>

      {/* What Operations Means */}
      <section className="section-padding bg-white border-y border-gold/10">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-20">
            <div className="lg:col-span-6 space-y-8">
                <span className="caps-label text-gold">The Operational Interface</span>
                <h2 className="title-lg">The operating layer between strategy and demand.</h2>
            </div>
            <div className="lg:col-span-6">
                <p className="text-xl text-navy/60 font-sans leading-relaxed">
                   Most marketing fails between the idea and the market. Strategy is approved, but the work becomes fragmented across designers, agencies, and production teams. Luxbury’s Operations layer connects the work — so the brand is translated consistently into assets and campaigns.
                </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {meansCards.map((card, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 border border-navy/5 rounded-xl bg-ivory/30 shadow-lux-ivory hover:border-gold/30 transition-all group"
              >
                <div className="w-12 h-12 bg-navy text-gold rounded-full flex items-center justify-center mb-8 shadow-lux-navy group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <h3 className="text-xl font-serif mb-4">{card.title}</h3>
                <p className="text-sm text-navy/60 font-sans leading-relaxed">{card.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Luxbury Creates */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center">
            <span className="caps-label text-gold block mb-4">Output Capabilities</span>
            <h2 className="title-lg">Premium work across digital, physical, and media channels.</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {createsGrid.map((cat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-10 bg-white border border-gold/10 rounded-xl shadow-lux-ivory hover:shadow-lux-navy/5 transition-all"
              >
                <h3 className="title-md mb-8 text-gold italic">{cat.title}</h3>
                <ul className="space-y-4">
                  {cat.items.map((item, i) => (
                    <li key={i} className="text-sm text-navy/70 font-sans flex items-center gap-3">
                      <div className="w-1 h-1 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cinematic Proof */}
      <section className="section-padding bg-navy text-white overflow-hidden">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 space-y-6">
            <span className="caps-label text-gold">Execution Visibility</span>
            <h2 className="title-lg text-white">Built to be seen, felt, launched, and measured.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Digital Design / UX",
                img: designImg
              },
              {
                title: "Film / Photo Production",
                img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop"
              },
              {
                title: "Packaging / Print",
                img: packagingImg
              },
              {
                title: "Event / Launch",
                img: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=1962&auto=format&fit=crop"
              },
              {
                title: "OOH / Media Deployment",
                img: oohImg
              },
              {
                title: "Podcast / PR",
                img: podcastImg
              }
            ].map((shot, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-white/5"
              >
                <img 
                  src={shot.img} 
                  alt={shot.title}
                  className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-6 left-6 z-10">
                   <p className="caps-label text-gold mb-2">{shot.title}</p>
                   <div className="h-[1px] w-0 bg-gold group-hover:w-full transition-all duration-700" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Execution */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 items-center">
           <div className="lg:col-span-12 mb-12 text-center">
              <span className="caps-label text-gold block mb-4">Workflow Logic</span>
              <h2 className="title-lg">AI that improves production speed, cost, and learning.</h2>
           </div>
           
           <div className="lg:col-span-6 space-y-8">
              <p className="text-xl text-navy/70 leading-relaxed font-sans">
                Luxbury uses AI generation and workflow support to accelerate creative variation, reduce production cost, update assets quickly, and improve versioning across channels.
              </p>
              <p className="text-navy/50 italic font-serif text-lg">
                Human judgment remains central. AI should be positioned as a force multiplier for experienced human judgment.
              </p>
           </div>

           <div className="lg:col-span-6 grid grid-cols-1 gap-4">
              {aiBenefits.map((benefit, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 bg-white border border-gold/10 rounded-lg flex items-center justify-between shadow-lux-ivory group hover:border-gold transition-colors"
                >
                  <span className="text-navy font-sans group-hover:text-gold transition-colors">{benefit}</span>
                  <Zap className="text-gold w-4 h-4 opacity-30 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* From Brief to Market */}
      <section className="section-padding bg-white border-y border-gold/10">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center">
            <span className="caps-label text-gold block mb-4">The Deployment Loop</span>
            <h2 className="title-lg">From idea to channel.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {flowSteps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="space-y-6 text-center lg:text-left group"
              >
                <div className="flex items-center justify-center lg:justify-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-gold text-gold flex items-center justify-center font-serif italic text-xl group-hover:bg-gold group-hover:text-navy transition-all">
                    {idx + 1}
                  </div>
                  <div className="h-[1px] flex-grow bg-gold/20 hidden lg:block" />
                </div>
                <h3 className="title-md text-navy group-hover:text-gold transition-colors">{step.title}</h3>
                <p className="text-sm text-navy/60 font-sans leading-relaxed">{step.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-navy text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_100%)]" />
        <div className="max-w-3xl mx-auto relative z-10 space-y-12">
          <div className="space-y-6">
            <h2 className="title-lg">Make the strategy visible in market.</h2>
            <p className="text-xl text-white/70 font-sans">
              Start with a Brand & Demand Review. Luxbury will identify what must be clarified, produced, launched, and improved to make your marketing system work harder.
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

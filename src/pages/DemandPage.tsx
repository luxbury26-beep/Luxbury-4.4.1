import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, TrendingUp, ShieldCheck, Target, UserCheck, Search, Share2, MousePointer2, Tv, Mail, Globe, Users, Megaphone, ShoppingCart, BarChart2, Radio, Printer, Calendar, Handshake, Store, MessageSquare, Plus, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

interface DemandPageProps {
  onContactClick: () => void;
}

export default function DemandPage({ onContactClick }: DemandPageProps) {
  const navigate = useNavigate();
  const [openDigital, setOpenDigital] = useState<number | null>(0);
  const [openTraditional, setOpenTraditional] = useState<number | null>(0);

  const execCards = [
    {
      title: "For the CEO",
      icon: <Target className="w-5 h-5 text-gold" />,
      copy: "Demand turns brand strategy into visible market traction and growth."
    },
    {
      title: "For the CFO",
      icon: <ShieldCheck className="w-5 h-5 text-gold" />,
      copy: "Demand makes marketing spend more accountable by connecting channels, budgets, outcomes, and learning."
    },
    {
      title: "For the CMO",
      icon: <TrendingUp className="w-5 h-5 text-gold" />,
      copy: "Demand aligns creative, media, PR, campaigns, and measurement into one performance system."
    },
    {
      title: "For the Owner/Operator",
      icon: <UserCheck className="w-5 h-5 text-gold" />,
      copy: "Demand creates a clearer path to more customers, repeat business, and better use of budget."
    }
  ];

  const digitalChannels = [
    {
      title: "1. Search & Intent Capture",
      icon: <Search className="w-5 h-5" />,
      purpose: "Capture demand when customers are actively looking.",
      items: ["Google Search campaigns", "Microsoft/Bing search", "Shopping campaigns", "Local search", "SEO coordination", "Landing page alignment", "Keyword and intent mapping", "Conversion tracking"]
    },
    {
      title: "2. Paid Social",
      icon: <Users className="w-5 h-5" />,
      purpose: "Create and capture demand through targeted creative, social proof, and behavior signals.",
      items: ["Meta & Instagram", "TikTok", "LinkedIn", "Pinterest", "Prospecting and retargeting", "Creative testing", "Audience segmentation"]
    },
    {
      title: "3. Programmatic Display & Native",
      icon: <Share2 className="w-5 h-5" />,
      purpose: "Expand reach, reinforce memory, and support mid-funnel demand at scale.",
      items: ["Display advertising", "Native placements", "Contextual targeting", "Behavioral targeting", "Retargeting", "Private marketplace placements"]
    },
    {
      title: "4. CTV, OTT & Digital Video",
      icon: <Tv className="w-5 h-5" />,
      purpose: "Build salience and preference with sight, sound, and motion while improving signals.",
      items: ["Connected TV", "Streaming video", "YouTube", "Online video", "Pre-roll / Mid-roll", "Brand lift studies"]
    },
    {
      title: "5. Email, CRM & Lifecycle",
      icon: <Mail className="w-5 h-5" />,
      purpose: "Improve retention, repeat purchase, customer lifetime value, and direct demand.",
      items: ["Email campaigns", "SMS marketing", "Customer segmentation", "Welcome & abandoned cart flows", "Loyalty messaging", "Personalized offers"]
    },
    {
      title: "6. Website, Landing Pages & Conversion",
      icon: <MousePointer2 className="w-5 h-5" />,
      purpose: "Turn attention into measurable action.",
      items: ["Campaign landing pages", "Website conversion paths", "Booking / Inquiry funnels", "Ecommerce optimization", "A/B testing", "Analytics tagging"]
    },
    {
      title: "7. Influencer, Creator & Social Proof",
      icon: <Users className="w-5 h-5" />,
      purpose: "Build trust, relevance, and scalable content that supports organic and paid demand.",
      items: ["Creator partnerships", "Influencer campaigns", "UGC content", "Affiliate coordination", "Social proof assets", "Creator whitelisting"]
    },
    {
      title: "8. Digital PR, Podcasts & Earned Media",
      icon: <Megaphone className="w-5 h-5" />,
      purpose: "Build credibility, category authority, search value, and brand trust.",
      items: ["Digital PR narratives", "Podcast outreach", "Founder interviews", "Thought leadership", "Media placements", "Authority-building content"]
    },
    {
      title: "9. Marketplaces & Retail Media",
      icon: <ShoppingCart className="w-5 h-5" />,
      purpose: "Capture demand close to the point of purchase.",
      items: ["Amazon ads", "Walmart Connect", "Instacart / Grocery retail media", "Sponsored product placements", "Marketplace content alignment"]
    },
    {
      title: "10. Data, Attribution & Analytics",
      icon: <BarChart2 className="w-5 h-5" />,
      purpose: "Understand what is working, what is assumed, and where to improve.",
      items: ["Pixel and tag setup", "First-party data review", "Campaign dashboards", "Multi-touch attribution", "Incrementality questions", "Channel contribution analysis"]
    }
  ];

  const traditionalChannels = [
    {
      title: "1. OOH & Place-Based Media",
      icon: <Megaphone className="w-5 h-5" />,
      purpose: "Build salience, local dominance, and broad-market visibility.",
      items: ["Billboards", "Transit", "Digital OOH", "Retail and mall media", "Airport media", "Local market signage"]
    },
    {
      title: "2. Print & Direct Mail",
      icon: <Printer className="w-5 h-5" />,
      purpose: "Create tactile brand presence, targeted reach, and retention support.",
      items: ["Premium print ads", "Catalogs", "Lookbooks", "Direct mail", "Postcards", "Retail flyers", "Event invitations"]
    },
    {
      title: "3. Radio & Audio",
      icon: <Radio className="w-5 h-5" />,
      purpose: "Build frequency, memory, and local or audience-specific demand.",
      items: ["Terrestrial radio", "Streaming audio", "Podcast advertising", "Host-read ads", "Branded audio segments", "Local sponsorships"]
    },
    {
      title: "4. TV, Linear Video & CTV Coordination",
      icon: <Tv className="w-5 h-5" />,
      purpose: "Use sight, sound, and motion to build trust, reach, and brand fame.",
      items: ["Local TV", "Regional TV", "National TV", "Video campaign planning", "Creative adaptation", "Audience planning"]
    },
    {
      title: "5. Events, Launches & Promotions",
      icon: <Calendar className="w-5 h-5" />,
      purpose: "Create direct customer interaction, trial, content, and local market energy.",
      items: ["Product launches", "Store events", "Tastings", "Pop-ups", "Community events", "Brand activations", "Field marketing"]
    },
    {
      title: "6. Sponsorships & Partnerships",
      icon: <Handshake className="w-5 h-5" />,
      purpose: "Borrow and build relevance through aligned audiences, contexts, and credibility.",
      items: ["Event sponsorships", "Local partnerships", "Cultural partnerships", "Sports sponsorships", "Hospitality partnerships", "Co-branded campaigns"]
    },
    {
      title: "7. Retail, Trade & In-Store Activation",
      icon: <Store className="w-5 h-5" />,
      purpose: "Convert interest at the moment of decision and support channel partners.",
      items: ["Point-of-sale materials", "Shelf talkers", "Displays", "Sampling", "Sales collateral", "Retailer campaigns", "Staff education"]
    },
    {
      title: "8. PR, Media Relations & Reputation",
      icon: <MessageSquare className="w-5 h-5" />,
      purpose: "Build credibility, authority, trust, and third-party validation.",
      items: ["Press outreach", "Launch announcements", "Founder stories", "Local media", "Trade media", "Reviews & awards strategy"]
    }
  ];

  const growthScenarios = [
    {
      type: "Small Business Below $2M",
      business: "Owner-led premium local food market",
      context: "Loyal customers but inconsistent promotions, weak email capture, and limited local search discipline.",
      kpis: [
        { label: "TRAFFIC", val: "+35%" },
        { label: "EMAIL LIST", val: "300%" },
        { label: "BASKET SIZE", val: "+12%" },
        { label: "REPEAT VISITS", val: "+18%" }
      ],
      quote: "“We did not need more random marketing. We needed a simple demand system that brought more people in, gave them a reason to return, and helped us understand what actually moved sales.”"
    },
    {
      type: "Medium Business Up to $20M",
      business: "Scaling consumer goods brand",
      context: "Stretched internal team, inconsistent creative, and weak coordination between media and retail activity.",
      kpis: [
        { label: "REVENUE", val: "+28%" },
        { label: "CAC", val: "-16%" },
        { label: "AMAZON CV", val: "+11%" },
        { label: "EMAIL REV", val: "+31%" }
      ],
      quote: "“We had activity everywhere, but Demand gave the activity a system. B2C campaigns became sharper, wholesale conversations improved, and we finally had a clearer view of what to scale.”"
    },
    {
      type: "Large Business Over $20M",
      business: "Multi-location hospitality group",
      context: "Multiple agencies, active PR and seasonal campaigns, but brand messaging and reporting were fragmented.",
      kpis: [
        { label: "DIRECT TRAFFIC", val: "+26%" },
        { label: "DIRECT REV", val: "+19%" },
        { label: "BRAND LIFT", val: "+9 pts" },
        { label: "CRM REV", val: "+21%" }
      ],
      quote: "“What changed was the connection. Demand stopped being a collection of channel reports and became a system for brand preference, direct revenue, and better executive decisions.”"
    }
  ];

  return (
    <div className="bg-ivory pt-24 min-h-screen font-sans">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden bg-ivory">
        <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-5 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_100%)] z-10" />
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-12 mb-12">
            <button onClick={() => navigate('/')} className="flex items-center gap-4 text-[10px] font-bold tracking-[0.2em] uppercase text-navy/40 hover:text-gold transition-colors group mb-12">
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              <span>Back to How Luxbury Works</span>
            </button>
          </div>
          <div className="lg:col-span-7 space-y-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <span className="text-gold text-[11px] tracking-[0.3em] font-bold uppercase italic block">Layer Three: Demand</span>
              <h1 className="title-xl">
                Where Brand Becomes<br />
                Market Demand.
              </h1>
            </motion.div>
            
            <div className="space-y-8 max-w-xl">
              <p className="text-xl md:text-2xl text-navy/80 leading-relaxed font-light">
                Luxbury activates the market through digital and traditional channels — connecting audience intelligence, creative assets, and media into one accountable performance layer.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] font-bold tracking-widest text-navy/40 uppercase">
                <span>Search</span> • <span>Social</span> • <span>Programmatic</span> • <span>CTV</span> • <span>Email</span> • <span>PR</span> • <span>OOH</span> • <span>Events</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-8 items-center pt-4">
              <button onClick={onContactClick} className="btn-primary">
                Join the Stewardship
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
             <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-lux-navy border border-gold/10 relative">
                <img 
                  src="https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=2070&auto=format&fit=crop" 
                  alt="Market Activation"
                  className="w-full h-full object-cover grayscale brightness-75"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
             </div>
             <div className="absolute -bottom-10 -left-10 p-8 bg-white shadow-lux-ivory border border-gold/20 max-w-[280px] hidden md:block">
                <p className="text-[10px] font-bold tracking-widest text-gold uppercase mb-4">Market Activation</p>
                <p className="text-sm font-serif italic text-navy/70 uppercase">"Demand is where brand clarity and creative execution are put into the market to create measurable learning."</p>
             </div>
          </div>
        </div>
      </section>

      {/* What Demand Means */}
      <section className="section-padding bg-white border-y border-gold/10">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-24">
            <div className="lg:col-span-6 space-y-8">
              <span className="caps-label text-gold">The Performance Layer</span>
              <h2 className="title-lg">Demand is the performance engine of the Luxbury system.</h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xl text-navy/60 leading-relaxed font-sans">
                Demand takes the clarity from Differentiation and the work from Operations, then activates it across channels to create attention, capture intent, and drive customer action.
              </p>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-navy/5">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-navy mb-2">1. Demand Creation</h4>
                  <p className="text-sm text-navy/60 leading-relaxed">Building awareness, preference, credibility, and brand memory.</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-navy mb-2">2. Demand Capture</h4>
                  <p className="text-sm text-navy/60 leading-relaxed">Converting active intent into leads, sales, visits, or actions.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {execCards.map((card, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 border border-navy/5 rounded-xl bg-ivory/20 hover:border-gold/30 transition-all group"
              >
                <div className="mb-6">{card.icon}</div>
                <h3 className="text-lg font-serif mb-4 text-navy">{card.title}</h3>
                <p className="text-sm text-navy/60 leading-relaxed font-sans">{card.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interaction with Layers */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center space-y-6">
            <span className="caps-label text-gold">Connected Intelligence</span>
            <h2 className="title-lg">Demand works because it is connected.</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
             {[
               { t: "Differentiation gives direction", c: "Who to reach, what they value, and which goal must be advanced." },
               { t: "Operations gives assets", c: "The creative, production, and content needed to launch properly." },
               { t: "Demand creates response", c: "Channel activation and media pressure that create action." },
               { t: "Multiplier gives learning", c: "The learning from response improves the next strategic cycle." }
             ].map((box, i) => (
               <div key={i} className="p-10 bg-white border border-gold/10 rounded-xl relative group">
                  <div className="absolute top-0 right-10 w-px h-10 bg-gold group-hover:h-full transition-all duration-700" />
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-navy mb-4">{box.t}</h3>
                  <p className="text-sm text-navy/60 font-sans leading-relaxed">{box.c}</p>
               </div>
             ))}
          </div>
          
          <p className="mt-12 text-center text-sm font-serif italic text-navy/40">
            When Demand is connected to Differentiation and Operations, media spend improves the entire marketing system.
          </p>
        </div>
      </section>

      {/* Digital Channels */}
      <section className="section-padding bg-white">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20 items-end">
            <div className="lg:col-span-7 space-y-8">
              <span className="caps-label text-gold">Digital Activation</span>
              <h2 className="title-lg">Digital demand channels.</h2>
              <p className="text-lg text-navy/60 leading-relaxed font-sans max-w-xl">
                Digital channels allow Luxbury to reach, target, test, and personalize quickly. The objective is qualified demand and efficient acquisition.
              </p>
            </div>
          </div>
          
          <div className="space-y-4">
            {digitalChannels.map((chan, idx) => (
              <div key={idx} className="border border-navy/5 rounded-xl overflow-hidden bg-ivory/10 hover:bg-ivory/30 transition-colors">
                <button 
                  onClick={() => setOpenDigital(openDigital === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-8 text-left group"
                >
                  <div className="flex items-center gap-6">
                    <div className="text-gold group-hover:scale-110 transition-transform">{chan.icon}</div>
                    <div>
                      <h3 className="text-lg font-serif text-navy group-hover:text-gold transition-colors">{chan.title}</h3>
                      <p className="text-xs font-bold uppercase tracking-widest text-navy/30 mt-1">{chan.purpose}</p>
                    </div>
                  </div>
                  <ChevronDown className={`text-gold transition-transform duration-300 ${openDigital === idx ? 'rotate-180' : ''}`} />
                </button>
                {openDigital === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: "auto", opacity: 1 }} 
                    className="overflow-hidden"
                  >
                    <div className="p-8 pt-0 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {chan.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-navy/60">
                          <div className="w-1 h-1 rounded-full bg-gold/50" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Traditional Channels */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20 items-end">
            <div className="lg:col-span-7 space-y-8">
              <span className="caps-label text-gold">Real-World Presence</span>
              <h2 className="title-lg">Traditional Demand Channels.</h2>
              <p className="text-lg text-navy/60 leading-relaxed font-sans max-w-xl">
                Traditional channels still matter when used with the right strategy. Luxbury connects physical visibility to digital learning wherever possible.
              </p>
            </div>
          </div>
          
          <div className="space-y-4">
            {traditionalChannels.map((chan, idx) => (
              <div key={idx} className="border border-gold/10 rounded-xl overflow-hidden bg-white hover:bg-white/80 transition-colors">
                <button 
                  onClick={() => setOpenTraditional(openTraditional === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-8 text-left group"
                >
                  <div className="flex items-center gap-6">
                    <div className="text-gold group-hover:scale-110 transition-transform">{chan.icon}</div>
                    <div>
                      <h3 className="text-lg font-serif text-navy group-hover:text-gold transition-colors">{chan.title}</h3>
                      <p className="text-xs font-bold uppercase tracking-widest text-navy/30 mt-1">{chan.purpose}</p>
                    </div>
                  </div>
                  <ChevronDown className={`text-gold transition-transform duration-300 ${openTraditional === idx ? 'rotate-180' : ''}`} />
                </button>
                {openTraditional === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: "auto", opacity: 1 }} 
                    className="overflow-hidden"
                  >
                    <div className="p-8 pt-0 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {chan.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-navy/60">
                          <div className="w-1 h-1 rounded-full bg-gold/50" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Growth Fundamentals */}
      <section className="section-padding bg-white">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center">
            <span className="caps-label text-gold mb-6 block">Our Principles</span>
            <h2 className="title-lg">High-performance demand fundamentals.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { t: "Audience Precision", c: "Use customer insight and data to target more intelligently across every channel." },
              { t: "Creative-Media Integration", c: "Treat creative as a performance lever. Match message and asset to intent." },
              { t: "Omnichannel Planning", c: "Coordinate digital, traditional, owned, and earned into one coherent plan." },
              { t: "Transparent Workflow", c: "Clarify briefs, budgets, and pacing before any material spend scales." },
              { t: "Attribution & Measurement", c: "Track performance and contribution with practical reporting that supports choice." },
              { t: "Continuous Optimization", c: "Use performance data and AI-assisted versioning to improve each cycle." }
            ].map((p, idx) => (
              <div key={idx} className="space-y-4">
                <div className="h-0.5 w-12 bg-gold" />
                <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-navy">{p.t}</h4>
                <p className="text-sm text-navy/60 font-sans leading-relaxed">{p.c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Enabled */}
      <section className="section-padding bg-navy text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/2 -z-10" />
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-8">
            <span className="caps-label text-gold">Intelligent Acceleration</span>
            <h2 className="title-lg text-white">AI makes demand faster, sharper, and easier to improve.</h2>
            <p className="text-lg text-white/60 leading-relaxed font-sans">
              Luxbury uses AI-enabled workflows to support research, variation, adaptation, and attribution review. Human judgment remains central, but AI accelerates disciplined execution.
            </p>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              "Faster versioning", "Lower production friction", "Better adaptation", "More rapid testing",
              "Clearer patterns", "Faster attribution", "Improved learning", "Stronger connection"
            ].map((item, idx) => (
              <div key={idx} className="p-6 bg-white/5 border border-white/10 rounded-lg hover:border-gold/40 transition-all text-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KTC Section */}
      <section className="section-padding bg-ivory">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20 text-center space-y-6">
            <span className="caps-label text-gold">Budget Stewardship</span>
            <h2 className="title-lg">Before demand scales, we clarify what the spend is really doing.</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: "Know", copy: "What do we know about channel contribution, creative effectiveness, and cost?" },
              { title: "Think", copy: "What do we believe is happening but still need to validate through testing?" },
              { title: "Connect", copy: "What is this channel connected to — landing pages, PR, or inventory?" },
              { title: "Learn", copy: "What must we test next to make better budget decisions and improve confidence?" }
            ].map((card, idx) => (
              <div key={idx} className="p-8 bg-white rounded-xl shadow-lux-ivory border border-gold/10 flex flex-col justify-between group">
                <div>
                  <h3 className="text-lg font-serif mb-4 text-navy group-hover:text-gold transition-colors">{card.title}</h3>
                  <p className="text-sm text-navy/60 leading-relaxed font-sans">{card.copy}</p>
                </div>
                <div className="mt-8 overflow-hidden h-px bg-gold/20">
                  <div className="h-full bg-gold w-0 group-hover:w-full transition-all duration-700" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Outcomes */}
      <section className="section-padding bg-white">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20">
            <span className="caps-label text-gold mb-6 block">Strategic Value</span>
            <h2 className="title-lg">Demand should connect to business outcomes.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
             {[
               "Customer Acquisition", "Demand Capture", "Demand Creation", "Lifetime Value", "Channel Efficiency", "Executive Visibility"
             ].map((outcome, idx) => (
               <div key={idx} className="p-8 bg-ivory/30 border border-navy/5 flex flex-col items-center text-center group">
                 <div className="w-12 h-12 rounded-full border border-gold text-gold flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-white transition-all">
                    <ArrowRight size={16} />
                 </div>
                 <h4 className="text-[10px] font-bold uppercase tracking-widest text-navy">{outcome}</h4>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Growth Use Cases */}
      <section className="section-padding bg-ivory overflow-hidden">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-24 text-center space-y-6">
            <span className="caps-label text-gold">Growth Scenarios</span>
            <h2 className="title-lg">How connected Demand turns into scale.</h2>
          </div>

          <div className="space-y-16">
            {growthScenarios.map((scenario, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-12 lg:p-16 rounded-xl shadow-lux-ivory border border-gold/10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-4 space-y-8">
                  <div>
                    <span className="caps-label text-gold text-[10px] block mb-2">{scenario.type}</span>
                    <h3 className="text-xl font-serif text-navy italic">{scenario.business}</h3>
                  </div>
                  <p className="text-navy/60 font-sans leading-relaxed border-l border-gold/20 pl-6 italic">
                    {scenario.context}
                  </p>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-4 pt-4">
                     {scenario.kpis.map((kpi, kidx) => (
                       <div key={kidx}>
                         <p className="text-[9px] font-bold tracking-widest text-navy/40 mb-1">{kpi.label}</p>
                         <p className="text-2xl font-serif text-gold">{kpi.val}</p>
                       </div>
                     ))}
                  </div>
                </div>
                <div className="lg:col-span-8 space-y-10">
                   <p className="text-2xl lg:text-3xl font-serif leading-relaxed text-navy italic">
                     {scenario.quote}
                   </p>
                   <div className="flex items-center gap-4 pt-6 border-t border-navy/5">
                      <div className="w-12 h-px bg-gold" />
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-navy">Illustrative Growth Scenario</span>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="mt-16 text-center text-[10px] uppercase tracking-widest text-navy/30 font-bold italic">
            * ACTUAL RESULTS DEPEND ON CATEGORY, BUDGET, AND MEASUREMENT QUALITY.
          </p>
        </div>
      </section>

      {/* Deliverables */}
      <section className="section-padding bg-white border-y border-gold/10">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20">
            <span className="caps-label text-gold mb-4 block">Deliverables</span>
            <h2 className="title-lg">What you leave with.</h2>
          </div>
          <div className="p-12 bg-ivory/30 border border-gold/10 rounded-xl">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-16">
                {[
                  "Demand channel audit", "Audience and intent map", "Digital & traditional channel plan",
                  "Paid media recommendations", "PR and earned media opportunities", "Creative asset requirements",
                  "Landing page optimizations", "Measurement & attribution plan", "Budget pacing logic",
                  "Test-and-learn roadmap", "90-day activation plan"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 group">
                    <Plus className="text-gold w-3 h-3 group-hover:rotate-90 transition-transform" />
                    <span className="text-sm font-bold uppercase tracking-widest text-navy/80">{item}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-navy text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_100%)]" />
        <div className="max-w-3xl mx-auto relative z-10 space-y-12">
          <div className="space-y-6">
            <h2 className="title-lg text-white">Turn brand clarity into measurable demand.</h2>
            <p className="text-xl text-white/70 font-sans">
              Start with a Brand & Demand Review. Luxbury will identify the strongest path to demand and acquisition for your business.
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

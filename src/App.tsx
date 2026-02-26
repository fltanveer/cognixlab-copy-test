import { motion } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight, 
  Download, 
  Layers, 
  LineChart, 
  Cpu, 
  LayoutTemplate, 
  Users, 
  Briefcase, 
  Target, 
  Zap,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

// --- Reusable Components ---

const Button = ({ children, variant = 'primary', className = '', ...props }: any) => {
  const base = "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300";
  const variants: Record<string, string> = {
    primary: "bg-[var(--color-primary)] text-black hover:bg-[var(--color-primary-dark)] hover:scale-105 px-8 py-4 text-lg shadow-[0_0_20px_rgba(201,243,29,0.3)] hover:shadow-[0_0_30px_rgba(201,243,29,0.5)]",
    secondary: "bg-transparent border border-white/20 text-white hover:bg-white/5 hover:border-white/40 px-8 py-4 text-lg",
    outline: "bg-transparent border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 px-6 py-3",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const FadeIn = ({ children, delay = 0, className = '' }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

// --- Sections ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[var(--color-primary)] rounded-sm flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-full" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">COGNIXLAB</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#process" className="hover:text-white transition-colors">Process</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <Button variant="outline" className="!py-2 !px-5 text-sm">Get Started</Button>
        </div>
        
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-black border-b border-white/10 p-6 flex flex-col gap-4">
          <a href="#services" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#process" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Process</a>
          <a href="#about" className="text-lg font-medium" onClick={() => setIsOpen(false)}>About</a>
          <Button variant="primary" className="mt-4 w-full">Get Started</Button>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--color-primary)]/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse" />
              <span className="text-sm font-medium text-gray-300 uppercase tracking-wider">Cognixlab Agency</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-8 tracking-tight">
              AI Transformation That <br className="hidden md:block" />
              <span className="text-gradient-primary">Actually Improves</span> How <br className="hidden md:block" />
              Your Business Operates
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Most companies talk about AI. We assess your systems, redesign your workflows, and build scalable solutions that reduce friction, automate decisions, and unlock operational clarity.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
          >
            <Button className="w-full sm:w-auto group">
              Start with an AI Assessment
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="secondary" className="w-full sm:w-auto">
              See How We Work
            </Button>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-sm text-gray-500 font-medium"
          >
            Built for founders, executives, and operators who are tired of disconnected tools and unclear systems.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

const Relatability = () => {
  return (
    <section className="py-32 bg-[var(--color-surface)] border-y border-white/5 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-[var(--color-primary)]/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              If you feel your business is moving… but not efficiently — <span className="text-gray-500">you're not alone.</span>
            </h2>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="space-y-8 text-lg text-gray-400">
              <p>You've invested in tools. You've hired talent. You've experimented with automation.</p>
              
              <div className="space-y-4">
                <p className="text-white font-medium">Yet:</p>
                <ul className="space-y-3">
                  {['Teams still rely on manual processes', 'Data lives in disconnected platforms', 'Decisions take longer than they should', 'AI feels like hype instead of leverage'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="p-6 border border-white/10 rounded-2xl bg-black/50 backdrop-blur-sm">
                <p className="text-xl font-display text-white">
                  It's not a tools problem.<br />
                  <span className="text-[var(--color-primary)]">It's a systems problem.</span>
                </p>
                <p className="mt-2 text-sm uppercase tracking-widest text-gray-500 font-bold">That's where we come in.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Cpu className="w-8 h-8 text-[var(--color-primary)]" />,
      title: "AI Transformation",
      desc: "We evaluate your current workflows, identify inefficiencies, and implement intelligent systems that automate, optimize, and scale.",
      includes: ["AI Readiness Assessment", "Process Automation", "Internal AI Tools", "Decision Intelligence Systems"],
      outcome: "Faster decisions. Less manual dependency. Clear operational visibility."
    },
    {
      icon: <LayoutTemplate className="w-8 h-8 text-[var(--color-primary)]" />,
      title: "Product & UX Strategy",
      desc: "When internal systems or customer platforms create friction, we redesign them from the ground up.",
      includes: ["Product Strategy", "UX/UI Design", "Design Systems"],
      outcome: "Simpler workflows. Better adoption. Higher operational confidence."
    },
    {
      icon: <Layers className="w-8 h-8 text-[var(--color-primary)]" />,
      title: "Software & Platform Development",
      desc: "We build the infrastructure that supports transformation.",
      includes: ["Web & Application Development", "Internal Business Tools", "System Integrations"],
      outcome: "Tools that work together — not against each other."
    },
    {
      icon: <LineChart className="w-8 h-8 text-[var(--color-primary)]" />,
      title: "Growth & Executive Visibility",
      desc: "Operational clarity should translate into external authority.",
      includes: ["SEO & Strategic Content", "Executive Digital Positioning", "Thought Leadership Systems"],
      outcome: "From back-office operator to industry voice."
    }
  ];

  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">We Modernize Operations Through Structured AI & Digital Systems</h2>
          <p className="text-xl text-gray-400">We don't sell "digital solutions." We design transformation in layers.</p>
        </FadeIn>
        
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <FadeIn key={i} delay={i * 0.1} className="group p-8 md:p-10 rounded-3xl border border-white/10 bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] transition-colors">
              <div className="mb-6 p-4 rounded-2xl bg-black inline-block border border-white/5 group-hover:border-[var(--color-primary)]/30 transition-colors">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-sm font-mono text-gray-500">0{i + 1}</span>
                {s.title}
              </h3>
              <p className="text-gray-400 mb-8 leading-relaxed">{s.desc}</p>
              
              <div className="space-y-6">
                <div>
                  <p className="text-sm uppercase tracking-wider text-gray-500 font-bold mb-3">Includes</p>
                  <ul className="space-y-2">
                    {s.includes.map((item, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)]/70" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-6 border-t border-white/10">
                  <p className="text-sm uppercase tracking-wider text-gray-500 font-bold mb-2">Outcome</p>
                  <p className="text-[var(--color-primary)] font-medium">{s.outcome}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    {
      title: "Diagnose",
      desc: "We audit your operations, data flow, team workflows, and AI readiness.",
      prevents: ["Investing in the wrong tools", "Automating broken processes", "Guessing where inefficiencies exist"]
    },
    {
      title: "Design",
      desc: "We architect the right system — before building anything.",
      prevents: ["Feature overload", "Platform confusion", "Costly rework"]
    },
    {
      title: "Build",
      desc: "We implement, integrate, and test your transformation layer by layer.",
      prevents: ["Disconnected solutions", "Adoption resistance", "Scalability bottlenecks"]
    },
    {
      title: "Scale",
      desc: "We refine, optimize, and support continuous growth.",
      prevents: ["Stagnation", "Tool fatigue", "Falling behind industry shifts"]
    }
  ];

  return (
    <section id="process" className="py-32 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 max-w-2xl">Transformation Should Feel Structured — Not Experimental</h2>
        </FadeIn>
        
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <FadeIn key={i} delay={i * 0.1} className="relative">
              {/* Connector Line */}
              {i !== steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(100%-24px)] w-[calc(100%+24px)] h-[1px] bg-gradient-to-r from-[var(--color-primary)]/50 to-transparent z-0" />
              )}
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-full bg-[var(--color-surface)] border border-[var(--color-primary)]/30 flex items-center justify-center text-xl font-bold text-[var(--color-primary)] mb-6 shadow-[0_0_15px_rgba(201,243,29,0.1)]">
                  {i + 1}
                </div>
                <h3 className="text-2xl font-bold mb-3">Step {i + 1}: {step.title}</h3>
                <p className="text-gray-400 mb-6 min-h-[60px]">{step.desc}</p>
                
                <div className="bg-[var(--color-surface)] p-5 rounded-2xl border border-white/5">
                  <p className="text-xs uppercase tracking-wider text-red-400/80 font-bold mb-3">This prevents:</p>
                  <ul className="space-y-2">
                    {step.prevents.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-gray-400">
                        <X className="w-4 h-4 text-red-400/50 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const TargetAudience = () => {
  const audiences = [
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "For Founders",
      desc: "You want systems that scale without micromanagement."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "For CEOs / COOs",
      desc: "You want operational visibility, not dashboard clutter."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "For Strategy & Ops",
      desc: "You want automation that actually reduces workload."
    }
  ];

  return (
    <section className="py-32 bg-[var(--color-surface)] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Built for Leaders Who Think Long-Term</h2>
        </FadeIn>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {audiences.map((aud, i) => (
            <FadeIn key={i} delay={i * 0.1} className="p-8 rounded-3xl bg-black border border-white/10 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center mb-6">
                {aud.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{aud.title}</h3>
              <p className="text-gray-400">{aud.desc}</p>
            </FadeIn>
          ))}
        </div>
        
        <FadeIn delay={0.3} className="max-w-2xl mx-auto text-center p-8 rounded-2xl border border-white/10 bg-black/50 backdrop-blur-sm">
          <p className="text-lg text-gray-400 mb-2">If you're looking for quick hacks — <span className="text-white">we're not the right fit.</span></p>
          <p className="text-xl font-bold text-[var(--color-primary)]">If you want structured transformation — we are.</p>
        </FadeIn>
      </div>
    </section>
  );
};

const LeadGen = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[var(--color-primary)]/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-[var(--color-primary)]/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <FadeIn className="p-10 md:p-16 rounded-[2.5rem] bg-black border border-[var(--color-primary)]/20 shadow-[0_0_50px_rgba(201,243,29,0.05)] text-center">
          <div className="w-16 h-16 mx-auto bg-[var(--color-primary)]/10 rounded-2xl flex items-center justify-center mb-8">
            <Download className="w-8 h-8 text-[var(--color-primary)]" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Not Sure Where to Start?</h2>
          <p className="text-xl text-[var(--color-primary)] mb-10 font-medium">Download our AI Readiness & Operational Efficiency Checklist</p>
          
          <div className="text-left max-w-md mx-auto mb-10 bg-[var(--color-surface)] p-6 rounded-2xl border border-white/5">
            <p className="text-sm uppercase tracking-wider text-gray-500 font-bold mb-4">Inside you'll discover:</p>
            <ul className="space-y-3">
              {[
                "Whether your workflows are AI-ready",
                "Where automation will create the biggest impact",
                "What to fix before investing in new tools"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-primary)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <Button className="w-full sm:w-auto px-10">Get the Free Guide</Button>
          <p className="mt-4 text-sm text-gray-500 font-medium">No spam. No generic content. Just clarity.</p>
        </FadeIn>
      </div>
    </section>
  );
};

const Authority = () => {
  return (
    <section className="py-32 bg-[var(--color-surface)] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              We Don't Chase Trends.<br />
              <span className="text-gradient-primary">We Build Infrastructure.</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              AI is not a marketing buzzword.<br />
              It's a structural shift in how businesses operate.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="p-8 rounded-3xl border border-white/10 bg-black">
              <p className="text-sm uppercase tracking-wider text-gray-500 font-bold mb-6">We work at the intersection of:</p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {['AI implementation', 'Product strategy', 'System architecture', 'Executive positioning'].map((item, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[var(--color-surface)] border border-white/5 flex items-center gap-3">
                    <Zap className="w-4 h-4 text-[var(--color-primary)]" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-xl font-display font-bold text-center text-[var(--color-primary)] pt-6 border-t border-white/10">
                Everything we build connects.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[300px] bg-[var(--color-primary)]/20 blur-[150px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <FadeIn>
          <h2 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-8">
            The Companies That Modernize Now<br />
            <span className="text-gradient-primary">Will Lead Tomorrow.</span>
          </h2>
          
          <p className="text-2xl text-gray-400 mb-12">
            If your systems feel heavier than your ambition —<br />
            <span className="text-white font-medium">it's time to restructure.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button className="w-full sm:w-auto group px-10">
              Start with an AI Assessment
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="secondary" className="w-full sm:w-auto px-10">
              Book a Strategy Call
            </Button>
          </div>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Limited transformation engagements per quarter to ensure execution quality.
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10 bg-black text-center text-gray-500 text-sm">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[var(--color-primary)] rounded-sm flex items-center justify-center">
            <div className="w-3 h-3 bg-black rounded-full" />
          </div>
          <span className="font-display font-bold text-white tracking-tight">COGNIXLAB</span>
        </div>
        <p>© {new Date().getFullYear()} Cognixlab. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-white selection:bg-[var(--color-primary)] selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Relatability />
        <Services />
        <Process />
        <TargetAudience />
        <LeadGen />
        <Authority />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}


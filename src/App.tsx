import { motion } from 'motion/react';
import { 
  Shield, 
  Server, 
  Smartphone, 
  Headphones, 
  ArrowRight, 
  CheckCircle2, 
  BarChart3, 
  Lock, 
  Zap,
  ChevronRight,
  Menu
} from 'lucide-react';

export default function App() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.1 }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-50 font-sans selection:bg-cyan-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-bold text-white">
              M
            </div>
            <span className="text-xl font-bold tracking-tight">Mr_tech</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#process" className="hover:text-white transition-colors">Process</a>
            <a href="#case-studies" className="hover:text-white transition-colors">Case Studies</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
              Client Login
            </button>
            <button className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-200 transition-colors flex items-center gap-2">
              Get Free Audit <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button className="md:hidden text-zinc-400 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-medium text-cyan-400 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Voted #1 Enterprise IT Partner 2026
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
            >
              Stop Managing IT. <br />
              <span className="text-gradient-brand">Start Scaling Your Business.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Enterprise-grade networking, impenetrable cybersecurity, and custom software solutions designed for high-growth companies.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-4 rounded-full text-base font-semibold transition-all shadow-[0_0_30px_rgba(0,240,255,0.3)] flex items-center justify-center gap-2">
                Claim Your Free IT Audit <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto glass-panel hover:bg-white/10 text-white px-8 py-4 rounded-full text-base font-medium transition-all flex items-center justify-center gap-2">
                View Our Services
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-10 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-zinc-500 font-medium mb-8 uppercase tracking-widest">Trusted by innovative teams worldwide</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-50 grayscale">
            {/* Abstract Logos */}
            {['Acme Corp', 'GlobalTech', 'Nexus', 'Stark Ind', 'CyberDyne'].map((name, i) => (
              <div key={i} className="text-xl font-bold font-serif italic">{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeIn} className="mb-16 md:mb-24">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
              Everything you need to <br className="hidden md:block" />
              <span className="text-zinc-500">dominate your industry.</span>
            </h2>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Service 1 */}
            <motion.div variants={fadeIn} className="glow-effect glass-panel p-8 md:p-10 rounded-2xl group hover:bg-white/[0.04] transition-colors cursor-pointer">
              <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-8 text-cyan-400 group-hover:scale-110 transition-transform">
                <Server className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Cloud & Networking</h3>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                Zero-downtime infrastructure. We design, deploy, and manage scalable enterprise networks that never sleep.
              </p>
              <div className="flex items-center text-sm font-medium text-cyan-400 group-hover:gap-2 transition-all">
                Explore Networking <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div variants={fadeIn} className="glow-effect glass-panel p-8 md:p-10 rounded-2xl group hover:bg-white/[0.04] transition-colors cursor-pointer">
              <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center mb-8 text-purple-400 group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Cybersecurity</h3>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                Military-grade protection. 24/7 threat monitoring, penetration testing, and compliance management (SOC2, HIPAA).
              </p>
              <div className="flex items-center text-sm font-medium text-purple-400 group-hover:gap-2 transition-all">
                Secure Your Data <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>

            {/* Service 3 */}
            <motion.div variants={fadeIn} className="glow-effect glass-panel p-8 md:p-10 rounded-2xl group hover:bg-white/[0.04] transition-colors cursor-pointer">
              <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-8 text-blue-400 group-hover:scale-110 transition-transform">
                <Smartphone className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Custom Software Dev</h3>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                From internal tools to customer-facing mobile apps. We build fast, scalable software that solves real business problems.
              </p>
              <div className="flex items-center text-sm font-medium text-blue-400 group-hover:gap-2 transition-all">
                Start Building <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>

            {/* Service 4 */}
            <motion.div variants={fadeIn} className="glow-effect glass-panel p-8 md:p-10 rounded-2xl group hover:bg-white/[0.04] transition-colors cursor-pointer">
              <div className="w-14 h-14 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-8 text-emerald-400 group-hover:scale-110 transition-transform">
                <Headphones className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Managed IT Support</h3>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                Your dedicated tech department. Lightning-fast helpdesk, proactive maintenance, and strategic IT consulting.
              </p>
              <div className="flex items-center text-sm font-medium text-emerald-400 group-hover:gap-2 transition-all">
                Get Support <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Metrics / ROI Section */}
      <section className="py-20 bg-cyan-950/20 border-y border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { label: 'Uptime Guaranteed', value: '99.99%' },
              { label: 'Average Response', value: '< 5 min' },
              { label: 'Threats Blocked', value: '2.4M+' },
              { label: 'Client Retention', value: '98%' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-cyan-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                We don't just fix computers. <br />
                <span className="text-gradient-brand">We engineer growth.</span>
              </h2>
              <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                Most IT companies are reactive—they wait for things to break. At Mr_tech, we proactively monitor, optimize, and secure your infrastructure so you never experience downtime in the first place.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: 'Proactive Monitoring', desc: 'We fix issues before you even know they exist.' },
                  { title: 'Transparent Pricing', desc: 'Flat-rate monthly fees. No surprise bills. Ever.' },
                  { title: 'Executive-Level Strategy', desc: 'We act as your virtual CIO to align tech with business goals.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-400">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">{item.title}</h4>
                      <p className="text-zinc-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Abstract Dashboard Visual */}
              <div className="glow-effect glass-panel rounded-2xl p-6 aspect-square md:aspect-[4/3] flex flex-col relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
                
                <div className="flex items-center justify-between mb-8">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <div className="text-xs text-zinc-500 font-mono">SYSTEM_STATUS: SECURE</div>
                </div>

                <div className="flex-1 flex flex-col gap-4">
                  <div className="h-24 rounded-lg bg-white/5 border border-white/10 flex items-end p-4 gap-2">
                    {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
                      <div key={i} className="flex-1 bg-cyan-500/50 rounded-t-sm" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-4 flex-1">
                    <div className="rounded-lg bg-white/5 border border-white/10 p-4 flex flex-col justify-center">
                      <Lock className="w-6 h-6 text-emerald-400 mb-2" />
                      <div className="text-2xl font-bold">0</div>
                      <div className="text-xs text-zinc-500">Active Threats</div>
                    </div>
                    <div className="rounded-lg bg-white/5 border border-white/10 p-4 flex flex-col justify-center">
                      <Zap className="w-6 h-6 text-cyan-400 mb-2" />
                      <div className="text-2xl font-bold">12ms</div>
                      <div className="text-xs text-zinc-500">Network Latency</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cyan-950/20" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Ready to upgrade your tech?
            </h2>
            <p className="text-xl text-zinc-400 mb-10">
              Book a free 30-minute discovery call. We'll audit your current setup and show you exactly where you're losing money and risking security.
            </p>
            <button className="bg-white text-black px-10 py-5 rounded-full text-lg font-bold hover:bg-zinc-200 transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2 mx-auto">
              Schedule Free Consultation <ArrowRight className="w-5 h-5" />
            </button>
            <p className="mt-6 text-sm text-zinc-500">No commitment required. 100% confidential.</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#020202] py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-bold text-white text-xs">
                M
              </div>
              <span className="text-lg font-bold tracking-tight">Mr_tech</span>
            </div>
            <p className="text-sm text-zinc-500">Premium IT solutions for companies that refuse to compromise on performance.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-cyan-400">Managed IT</a></li>
              <li><a href="#" className="hover:text-cyan-400">Cybersecurity</a></li>
              <li><a href="#" className="hover:text-cyan-400">Cloud Hosting</a></li>
              <li><a href="#" className="hover:text-cyan-400">Custom Software</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-cyan-400">About Us</a></li>
              <li><a href="#" className="hover:text-cyan-400">Case Studies</a></li>
              <li><a href="#" className="hover:text-cyan-400">Careers</a></li>
              <li><a href="#" className="hover:text-cyan-400">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-cyan-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-cyan-400">Terms of Service</a></li>
              <li><a href="#" className="hover:text-cyan-400">SOC2 Compliance</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 text-center text-sm text-zinc-600">
          © {new Date().getFullYear()} Mr_tech. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

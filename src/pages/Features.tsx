import { motion } from 'motion/react';
import { Cpu, Shield, Cloud, Zap, Lock, Database } from 'lucide-react';

export default function Features() {
  const features = [
    {
      id: 'ai',
      icon: Cpu,
      title: 'Sentient AI Automation',
      desc: 'Our neural networks do not just process data; they understand context, predict outcomes, and execute complex workflows with terrifying efficiency.',
      details: ['Predictive Analytics', 'Autonomous Workflow Execution', 'Natural Language Processing']
    },
    {
      id: 'security',
      icon: Shield,
      title: 'Cryptographic Fortress',
      desc: 'Military-grade encryption combined with zero-trust architecture. We build digital walls that even the most sophisticated threats cannot breach.',
      details: ['Quantum-Resistant Encryption', 'Zero-Trust Architecture', 'Real-time Threat Neutralization']
    },
    {
      id: 'cloud',
      icon: Cloud,
      title: 'Void Cloud Infrastructure',
      desc: 'Decentralized server architecture that exists everywhere and nowhere. Infinite scalability with zero single points of failure.',
      details: ['Global Edge Network', 'Automated Resource Scaling', 'Self-Healing Nodes']
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-gothic mb-6">SISTEM <span className="text-zhes-red-light">KEMAMPUAN</span></h1>
        <p className="text-gray-400 font-tech tracking-widest uppercase max-w-2xl mx-auto">
          EJelajahi seni gelap teknik modern.
        </p>
      </motion.div>

      <div className="space-y-32">
        {features.map((feature, idx) => (
          <div key={feature.id} className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-16 items-center`}>
            <motion.div 
              initial={{ opacity: 0, x: idx % 2 === 1 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 glass-panel rounded-xl">
                  <feature.icon className="w-8 h-8 text-zhes-red-light" />
                </div>
                <h2 className="text-3xl md:text-4xl font-gothic">{feature.title}</h2>
              </div>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                {feature.desc}
              </p>
              <ul className="space-y-4">
                {feature.details.map((detail, i) => (
                  <li key={i} className="flex items-center gap-3 font-tech tracking-wider text-gray-300">
                    <Zap className="w-4 h-4 text-zhes-red-light" />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-1 w-full"
            >
              <div className="glass-panel p-2 rounded-2xl relative group overflow-hidden">
                <div className="absolute inset-0 bg-zhes-red/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay z-10" />
                <img 
                  src={`https://images.unsplash.com/photo-${idx === 0 ? '1620712943543-bcc4688e7485' : idx === 1 ? '1550751827-4bd374c3f58b' : '1451187580459-43490279c0fa'}?q=80&w=2000&auto=format&fit=crop`}
                  alt={feature.title}
                  className="rounded-xl w-full h-[400px] object-cover mix-blend-luminosity group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* UI Showcase */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-32 pt-20 border-t border-white/10"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl font-gothic mb-4">ANTARMUKA <span className="text-zhes-red-light">MEMAMERKAN</span></h2>
          <p className="text-gray-400 font-tech tracking-widest uppercase">Pratinjau Sistem Interaktif</p>
        </div>
        
        <div className="glass-panel rounded-2xl p-1 border border-zhes-red/30 shadow-[0_0_50px_rgba(139,0,0,0.15)]">
          <div className="bg-[#050505] rounded-xl overflow-hidden flex flex-col md:flex-row h-[500px]">
            {/* Sidebar */}
            <div className="w-full md:w-64 border-r border-white/5 p-6 flex flex-col gap-6">
              <div className="text-xl font-gothic text-white">ZHES_OS</div>
              <div className="space-y-2">
                {['Dashboard', 'Analytics', 'Security', 'Settings'].map((item, i) => (
                  <div key={i} className={`p-3 rounded-lg font-tech tracking-wider text-sm cursor-pointer transition-colors ${i === 0 ? 'bg-zhes-red/20 text-zhes-red-light border border-zhes-red/30' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            {/* Main Content */}
            <div className="flex-1 p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-zhes-red/5 rounded-full blur-3xl" />
              <h3 className="text-2xl font-tech text-white mb-8">Status Sistem</h3>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="glass-panel p-6 rounded-xl border border-white/5">
                  <div className="text-gray-500 font-tech text-sm mb-2">Beban Jaringan</div>
                  <div className="text-3xl font-gothic text-white">42.8%</div>
                  <div className="w-full bg-white/5 h-1 mt-4 rounded-full overflow-hidden">
                    <div className="bg-zhes-red-light h-full w-[42.8%]" />
                  </div>
                </div>
                <div className="glass-panel p-6 rounded-xl border border-white/5">
                  <div className="text-gray-500 font-tech text-sm mb-2">Ancaman Aktif</div>
                  <div className="text-3xl font-gothic text-zhes-red-light">0</div>
                  <div className="text-xs text-green-500 font-tech mt-4 tracking-wider">SISTEM AMAN</div>
                </div>
              </div>
              <div className="glass-panel p-6 rounded-xl border border-white/5 h-48 flex items-center justify-center">
                <p className="text-gray-600 font-tech tracking-widest">[ Modul Visualisasi Data Offline ]</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

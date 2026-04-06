import { motion } from 'motion/react';
import { Instagram, Twitter, Linkedin, Globe } from 'lucide-react';

export default function Founder() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Column: Image & Socials */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5 sticky top-32"
        >
          <div className="relative group">
            {/* Aura Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-zhes-red to-zhes-purple opacity-30 blur-2xl group-hover:opacity-50 transition-opacity duration-700 animate-pulse" />
            
            <div className="glass-panel p-2 rounded-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop" 
                alt="Founder" 
                className="rounded-xl w-full aspect-[4/5] object-cover mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-700 filter contrast-125"
              />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -bottom-6 -right-6 bg-zhes-black border border-zhes-red/30 p-4 rounded-xl shadow-[0_0_30px_rgba(139,0,0,0.3)] z-20">
              <div className="font-tech text-zhes-red-light text-sm tracking-widest uppercase mb-1">Status</div>
              <div className="font-gothic text-white">Founder</div>
            </div>
          </div>

          <div className="mt-12 flex justify-center gap-6">
            <a href="#" className="p-3 glass-panel rounded-full text-gray-400 hover:text-zhes-red-light hover:border-zhes-red-light transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,26,26,0.5)]">
              <Instagram size={20} />
            </a>
            <a href="#" className="p-3 glass-panel rounded-full text-gray-400 hover:text-zhes-red-light hover:border-zhes-red-light transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,26,26,0.5)]">
              <Twitter size={20} />
            </a>
            <a href="#" className="p-3 glass-panel rounded-full text-gray-400 hover:text-zhes-red-light hover:border-zhes-red-light transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,26,26,0.5)]">
              <Linkedin size={20} />
            </a>
            <a href="#" className="p-3 glass-panel rounded-full text-gray-400 hover:text-zhes-red-light hover:border-zhes-red-light transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,26,26,0.5)]">
              <Globe size={20} />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-7"
        >
          <div className="mb-12">
            <h1 className="text-5xl md:text-7xl font-gothic mb-2 text-white">ZHIO <span className="text-zhes-red-light">SINAGA</span></h1>
            <p className="text-xl font-tech tracking-widest text-gray-500 uppercase">Founder & Kepala Arsitek</p>
          </div>

          <div className="glass-panel p-8 rounded-2xl mb-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-zhes-red-light" />
            <p className="text-2xl font-serif italic text-gray-300 leading-relaxed">
              "Kita tidak beradaptasi dengan masa depan. Kita membentuknya dalam kegelapan, dan memaksa realitas untuk tunduk pada kehendak kita."
            </p>
          </div>

          <div className="space-y-12">
            <section>
              <h3 className="text-2xl font-gothic mb-6 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-zhes-red-light" />
                Kejadian
              </h3>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Sebelum Zhes, Zhio beroperasi di lapisan web yang tak terlihat, membangun sistem untuk entitas yang lebih suka tetap anonim. Merasa kecewa dengan arah teknologi modern yang steril dan korporat, ia berupaya menciptakan sesuatu yang memiliki jiwa—meskipun jiwa yang gelap.
                </p>
                <p>
                  Zhes lahir dari keinginan untuk menggabungkan rekayasa elit dan tanpa kompromi dengan estetika yang patut dihormati dan menanamkan rasa kagum.
                </p>
              </div>
            </section>

            <section>
              <h3 className="text-2xl font-gothic mb-6 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-zhes-red-light" />
                Matriks Keahlian
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { skill: 'Arsitektur Sistem', level: 98 },
                  { skill: 'Keamanan Kriptografi', level: 95 },
                  { skill: 'Integrasi AI', level: 92 },
                  { skill: 'Seni Gelap UI/UX', level: 99 }
                ].map((item, idx) => (
                  <div key={idx} className="glass-panel p-4 rounded-xl">
                    <div className="flex justify-between font-tech text-sm tracking-wider mb-2">
                      <span className="text-gray-300">{item.skill}</span>
                      <span className="text-zhes-red-light">{item.level}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="bg-zhes-red-light h-full shadow-[0_0_10px_rgba(255,26,26,0.8)]" 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

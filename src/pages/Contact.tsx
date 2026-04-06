import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-gothic mb-6">MEMULAI <span className="text-zhes-red-light">KONTAK</span></h1>
        <p className="text-gray-400 font-tech tracking-widest uppercase max-w-2xl mx-auto">
          Masuklah ke dalam kehampaan. Kami mendengarkan.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-3xl font-gothic mb-8">Saluran Komunikasi</h2>
          <div className="space-y-8">
            <div className="flex items-start gap-6 group">
              <div className="p-4 glass-panel rounded-xl group-hover:border-zhes-red-light transition-colors duration-300">
                <Mail className="w-6 h-6 text-zhes-red-light" />
              </div>
              <div>
                <h4 className="font-tech tracking-widest text-white uppercase mb-1">Secure Transmission</h4>
                <p className="text-gray-400">zephyrnyxtheprince@gmail.com</p>
              </div>
            </div>
            
            <div className="flex items-start gap-6 group">
              <div className="p-4 glass-panel rounded-xl group-hover:border-zhes-red-light transition-colors duration-300">
                <MapPin className="w-6 h-6 text-zhes-red-light" />
              </div>
              <div>
                <h4 className="font-tech tracking-widest text-white uppercase mb-1">Koordinat Fisik</h4>
                <p className="text-gray-400">Keizo bord<br/>Nebula Nyx7, 2084</p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="p-4 glass-panel rounded-xl group-hover:border-zhes-red-light transition-colors duration-300">
                <Phone className="w-6 h-6 text-zhes-red-light" />
              </div>
              <div>
                <h4 className="font-tech tracking-widest text-white uppercase mb-1">Jalur Terenkripsi</h4>
                <p className="text-gray-400">+62 (Indo) 823-7251-4618</p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="mt-12 glass-panel p-2 rounded-2xl relative overflow-hidden h-64 group">
            <div className="absolute inset-0 bg-zhes-red/10 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500" />
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
              alt="Map" 
              className="w-full h-full object-cover filter grayscale contrast-150"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-4 h-4 bg-zhes-red-light rounded-full shadow-[0_0_20px_rgba(255,26,26,1)] animate-ping" />
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <form className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-zhes-red/10 rounded-full blur-3xl pointer-events-none" />
            
            <h3 className="text-2xl font-gothic mb-8 text-white">Mengirimkan Data</h3>
            
            <div className="space-y-6 relative z-10">
              <div>
                <label className="block font-tech tracking-widest text-sm text-gray-400 uppercase mb-2">Nama Entitas</label>
                <input 
                  type="text" 
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-zhes-red-light focus:shadow-[0_0_15px_rgba(255,26,26,0.2)] transition-all duration-300"
                  placeholder="Enter your designation"
                />
              </div>
              
              <div>
                <label className="block font-tech tracking-widest text-sm text-gray-400 uppercase mb-2">Alamat pengirim</label>
                <input 
                  type="email" 
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-zhes-red-light focus:shadow-[0_0_15px_rgba(255,26,26,0.2)] transition-all duration-300"
                  placeholder="Email coordinate"
                />
              </div>
              
              <div>
                <label className="block font-tech tracking-widest text-sm text-gray-400 uppercase mb-2">Muatan</label>
                <textarea 
                  rows={5}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-zhes-red-light focus:shadow-[0_0_15px_rgba(255,26,26,0.2)] transition-all duration-300 resize-none"
                  placeholder="State your purpose..."
                ></textarea>
              </div>
              
              <button 
                type="button"
                className="w-full py-4 bg-zhes-red/20 border border-zhes-red text-white font-tech uppercase tracking-widest hover:bg-zhes-red hover:shadow-[0_0_30px_rgba(255,26,26,0.5)] transition-all duration-300 rounded-xl flex items-center justify-center gap-2 group"
              >
                Jalankan Transmisi
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

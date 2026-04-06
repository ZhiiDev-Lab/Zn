import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-gothic mb-6">THE <span className="text-zhes-red-light">ASAL</span></h1>
        <p className="text-gray-400 font-tech tracking-widest uppercase max-w-2xl mx-auto">
          Terlahir dalam bayang-bayang, ditempa untuk masa depan.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-gothic mb-6">About Zhes</h2>
          <div className="space-y-6 text-gray-400 leading-relaxed">
            <p>
              Zhes muncul dari sebuah kesadaran sederhana: dunia digital menjadi terlalu terang, terlalu steril, dan terlalu mudah ditebak. Kami melihat kebutuhan akan sistem yang patut dihormati, antarmuka yang membangkitkan kekaguman, dan arsitektur yang beroperasi dengan kekuatan yang senyap namun luar biasa.

            </p>
            <p>
              Kami adalah sebuah kelompok yang terdiri dari para insinyur pemberontak, penggemar fantasi gelap, dan desainer elit. Kami tidak hanya membangun situs web atau aplikasi; kami menempa artefak digital. Setiap baris kode adalah mantra, setiap server adalah benteng.
            </p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute inset-0 bg-zhes-red/20 blur-3xl rounded-full" />
          <img 
            src="https://images.unsplash.com/photo-1504333638930-c8787321efa0?q=80&w=2070&auto=format&fit=crop" 
            alt="Dark Server Room" 
            className="rounded-2xl relative z-10 mix-blend-luminosity border border-white/10"
          />
        </motion.div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-32"
      >
        <div className="glass-panel p-12 md:p-20 rounded-3xl text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zhes-red/20 via-transparent to-transparent pointer-events-none" />
          <h2 className="text-4xl font-gothic mb-8 relative z-10">Filosofi Merek</h2>
          <p className="text-xl text-gray-300 italic font-serif max-w-3xl mx-auto relative z-10">
            "Kami percaya bahwa kekuatan sejati terletak pada hal yang tak terlihat. Seperti bayangan, teknologi kami hadir di mana-mana namun tak berwujud. Kami merangkul estetika gelap bukan karena niat jahat, tetapi karena itu mewakili kekosongan dari mana semua ciptaan muncul."
          </p>
        </div>
      </motion.section>

      <section>
        <h2 className="text-4xl font-gothic mb-12 text-center">INTI<span className="text-zhes-red-light">NILAI-NILAI</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Penguasaan Mutlak', desc: 'Kami tidak menerima hal yang biasa-biasa saja. Setiap sistem yang kami bangun adalah bukti dari upaya tanpa henti kami untuk mencapai kesempurnaan.' },
            { title: 'Kekuatan Diam', desc: 'Solusi kami berbicara sendiri melalui kinerja dan keandalannya, bukan melalui pemasaran yang bombastis.' },
            { title: 'Dominasi Estetika', desc: 'Fungsionalitas tanpa bentuk adalah tidak lengkap. Kami memastikan kreasi kami semenarik secara visual sekaligus mumpuni secara teknis.' }
          ].map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass-panel p-8 rounded-xl border-t-2 border-t-zhes-red/50 hover:border-t-zhes-red-light transition-colors duration-300"
            >
              <h3 className="text-xl font-gothic mb-4 text-white">{value.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

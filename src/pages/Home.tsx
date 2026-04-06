import { motion } from 'motion/react';
import { ArrowRight, Shield, Cpu, Cloud, ChevronRight, CheckCircle2, Users, Globe, Zap, MessageSquare, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-32 pb-32">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zhes-black/80 to-zhes-black" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <h1 className="text-6xl md:text-8xl font-gothic mb-6 tracking-wider">
              MASUK KE DALAM <span className="text-transparent bg-clip-text bg-gradient-to-r from-zhes-red to-zhes-red-light neon-text">JURANG</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 font-tech tracking-widest uppercase mb-12 max-w-3xl mx-auto">
              Sistem Teknologi Elit yang Ditempa dalam Kegelapan. Kami membangun masa depan kerajaan digital.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/features" className="px-8 py-4 bg-zhes-red/10 border border-zhes-red text-white font-tech uppercase tracking-widest hover:bg-zhes-red hover:shadow-[0_0_30px_rgba(255,26,26,0.5)] transition-all duration-300 flex items-center gap-2 group">
                Jelajahi Sistem
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
              <Link to="/contact" className="px-8 py-4 border border-white/20 text-white font-tech uppercase tracking-widest hover:border-white hover:bg-white/5 transition-all duration-300">
                Mulailah Kontak
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Intro Zhes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-gothic mb-6 text-white">
              DILUAR <span className="text-zhes-red-light">REALITA</span>
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Zhes bukan sekadar perusahaan teknologi. Kami adalah arsitek dunia bawah digital, merancang sistem yang beroperasi dengan presisi senyap dan kekuatan luar biasa. Solusi kami memadukan estetika fantasi gelap dengan rekayasa mutakhir.
            </p>
            <ul className="space-y-4 font-tech tracking-wider text-gray-300">
              <li className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-zhes-red-light rounded-full shadow-[0_0_10px_rgba(255,26,26,0.8)]" />
                Keamanan Tanpa Kompromi
              </li>
              <li className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-zhes-red-light rounded-full shadow-[0_0_10px_rgba(255,26,26,0.8)]" />
                Pengalaman Pengguna yang Imersif
              </li>
              <li className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-zhes-red-light rounded-full shadow-[0_0_10px_rgba(255,26,26,0.8)]" />
                Arsitektur Kinerja Elit
              </li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-zhes-red/20 to-transparent blur-2xl rounded-full" />
            <div className="glass-panel p-2 rounded-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
                alt="Abstract Dark Technology" 
                className="rounded-xl w-full h-auto object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Highlight Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-gothic mb-4">SISTEM  <span className="text-zhes-red-light">INTI</span></h2>
          <p className="text-gray-400 font-tech tracking-widest uppercase">Pilar-pilar kerajaan digital kita</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Cpu, title: 'Otomatisasi AI', desc: 'Algoritma cerdas yang belajar, beradaptasi, dan mendominasi alur kerja Anda.' },
            { icon: Shield, title: 'Keamanan Elit', desc: 'Benteng kriptografi yang tak tertembus untuk melindungi aset Anda yang paling vital.' },
            { icon: Cloud, title: 'Awan Kosong', desc: 'Skalabilitas tak terbatas bersemayam di sudut-sudut gelap web terdesentralisasi.' }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="glass-panel p-8 rounded-2xl hover-neon group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-zhes-red/10 rounded-full blur-3xl group-hover:bg-zhes-red/20 transition-colors" />
              <feature.icon className="text-zhes-red-light mb-6 w-12 h-12 group-hover:scale-110 transition-transform duration-500" />
              <h3 className="text-2xl font-gothic mb-4 text-white">{feature.title}</h3>
              <p className="text-gray-400 mb-6">{feature.desc}</p>
              <div className="flex items-center text-sm font-tech tracking-widest text-zhes-red-light uppercase group-hover:text-white transition-colors">
                Initialize <ChevronRight size={16} className="ml-1 group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Services Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="grid grid-cols-2 gap-4">
              {[
                'Web & App Development', 'Audit Keamanan Siber', 'Migrasi Awan', 'AI Integration'
              ].map((service, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-xl border-l-2 border-l-zhes-red/50 hover:border-l-zhes-red-light transition-colors duration-300">
                  <h4 className="font-tech text-white tracking-wider mb-2">{service}</h4>
                  <p className="text-gray-500 text-sm">Solusi tingkat perusahaan.</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-gothic mb-6 text-white">
              LAYANAN <span className="text-zhes-red-light">KAMI</span>
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
             Kami menyediakan solusi teknologi ujung-ke-ujung untuk organisasi yang menolak kompromi. Dari pengalaman web yang imersif hingga arsitektur backend yang tak tertembus, layanan kami dirancang untuk mendominasi.
            </p>
            <Link to="/features" className="inline-flex items-center gap-2 text-zhes-red-light font-tech tracking-widest uppercase hover:text-white transition-colors">
              Lihat Semua Layanan <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 5. Why Choose Zhes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-gothic mb-4">KENAPA HARUS <span className="text-zhes-red-light">ZHES?</span></h2>
          <p className="text-gray-400 font-tech tracking-widest uppercase">Keuntungan yang tidak adil</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'Kebijakan Mutlak', desc: 'Data dan operasional Anda tetap sepenuhnya tersembunyi.' },
            { title: 'Arsitektur Pesanan Khusus', desc: 'Tidak ada templat. Setiap sistem dirancang khusus untuk kebutuhan Anda.' },
            { title: 'Performa Tanpa Henti', desc: 'Dioptimalkan untuk kecepatan, skala, dan efisiensi yang luar biasa.' },
            { title: 'Estetika Gelap', desc: 'Antarmuka yang mampu membangkitkan rasa hormat dan memikat pengguna.' }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto bg-zhes-red/10 rounded-full flex items-center justify-center mb-6 border border-zhes-red/30">
                <CheckCircle2 className="text-zhes-red-light" size={24} />
              </div>
              <h3 className="text-xl font-gothic text-white mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. Statistics */}
      <section className="border-y border-white/5 py-20 bg-black/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-5 mix-blend-luminosity" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Globe, value: '99.99%', label: 'Waktu aktif' },
              { icon: Shield, value: '0', label: 'Pelanggaran' },
              { icon: Zap, value: '<10ms', label: 'Latensi' },
              { icon: Users, value: '5+', label: 'Klien Elit' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <stat.icon className="w-8 h-8 text-zhes-red-light mx-auto mb-4 opacity-50" />
                <div className="text-4xl md:text-5xl font-gothic text-white mb-2">{stat.value}</div>
                <div className="font-tech tracking-widest text-gray-500 uppercase text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Timeline / Roadmap */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-gothic mb-4">PETA <span className="text-zhes-red-light">JALAN</span></h2>
          <p className="text-gray-400 font-tech tracking-widest uppercase">Jalan kita menuju dominasi digital</p>
        </div>
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zhes-red/50 before:to-transparent">
          {[
            { phase: 'Phase I', title: 'Foundation', desc: 'Membangun infrastruktur kriptografi inti dan jaringan cloud void.', status: 'Completed' },
            { phase: 'Phase II', title: 'Sentience', desc: 'Menerapkan agen AI otonom di seluruh sistem klien.', status: 'Active' },
            { phase: 'Phase III', title: 'Ascension', desc: 'Integrasi penuh protokol tahan kuantum dan antarmuka saraf.', status: 'Pending' }
          ].map((item, idx) => (
            <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/50 bg-zhes-black text-zhes-red-light shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(255,26,26,0.5)]">
                <div className="w-3 h-3 bg-zhes-red-light rounded-full" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-6 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-tech text-zhes-red-light tracking-widest uppercase text-sm">{item.phase}</span>
                  <span className={`text-xs font-tech px-2 py-1 rounded border ${item.status === 'Completed' ? 'border-green-500/30 text-green-500' : item.status === 'Active' ? 'border-zhes-red/30 text-zhes-red-light' : 'border-gray-500/30 text-gray-500'}`}>{item.status}</span>
                </div>
                <h3 className="text-xl font-gothic text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-gothic mb-4">SISTEM <span className="text-zhes-red-light">PERTANYAAN</span></h2>
          <p className="text-gray-400 font-tech tracking-widest uppercase">Pertanyaan yang Sering Diajukan</p>
        </div>
        <div className="space-y-4">
          {[
            { q: 'Apakah Zhes cocok untuk situs web perusahaan standar?', a: 'Meskipun kami dapat membangun situs web standar, keahlian kami terletak pada menciptakan pengalaman digital yang sangat disesuaikan, aman, dan menarik secara visual. Jika Anda ingin tampil biasa saja, kami bukan pilihan yang tepat untuk Anda.' },
            { q: 'Teknologi apa yang Anda gunakan?', a: 'Kami menggunakan tumpukan teknologi modern termasuk React, Next.js, Node.js, dan implementasi WebGL/Three.js khusus untuk pengalaman imersif, yang didukung oleh infrastruktur cloud kelas perusahaan.' },
            { q: 'Bagaimana Anda memastikan keamanannya?', a: 'Keamanan bukanlah hal yang dipikirkan belakangan; itu adalah fondasi kami. Kami menerapkan arsitektur zero-trust, enkripsi ujung-ke-ujung, dan pengujian penetrasi otomatis berkelanjutan.' }
          ].map((faq, idx) => (
            <div key={idx} className="glass-panel rounded-xl overflow-hidden">
              <button 
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between font-tech text-lg text-white hover:text-zhes-red-light transition-colors"
              >
                {faq.q}
                <Plus className={`transform transition-transform duration-300 ${activeFaq === idx ? 'rotate-45 text-zhes-red-light' : 'text-gray-500'}`} />
              </button>
              <div className={`px-6 overflow-hidden transition-all duration-300 ${activeFaq === idx ? 'max-h-40 pb-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-gray-400">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-gothic mb-4">KLIEN <span className="text-zhes-red-light">DOSSIERS</span></h2>
          <p className="text-gray-400 font-tech tracking-widest uppercase">Umpan balik terenkripsi dari kalangan elit</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { quote: "Mereka tidak hanya membangun platform untuk kita; mereka membangun benteng digital. Estetika yang dihasilkan tak tertandingi, dan performanya sangat cepat dan menakutkan..", author: "HII", role: "CEO, ZHES" },
            { quote: "Bekerja dengan Zhes seperti memiliki akses ke teknologi alien. Para pesaing kami masih mencoba mencari tahu bagaimana sistem baru kami bekerja.", author: "E. Vance", role: "Direktur, Void Dynamics" },
            { quote: "Nuansa fantasi gelap yang dipadukan dengan keamanan tingkat perusahaan adalah persis apa yang dibutuhkan studio game kami. Eksekusi yang sempurna..", author: "ZHIO SINAGA", role: "Founder, Obsidian Interactive" }
          ].map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass-panel p-8 rounded-2xl relative"
            >
              <MessageSquare className="absolute top-6 right-6 text-zhes-red/20 w-12 h-12" />
              <p className="text-gray-300 italic mb-6 relative z-10">"{test.quote}"</p>
              <div>
                <div className="font-gothic text-white text-lg">{test.author}</div>
                <div className="font-tech text-zhes-red-light text-sm tracking-widest uppercase">{test.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 10. Blog / Insight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-gothic mb-4">SISTEM <span className="text-zhes-red-light">LOGS</span></h2>
            <p className="text-gray-400 font-tech tracking-widest uppercase">Wawasan dari jurang</p>
          </div>
          <Link to="#" className="hidden md:flex items-center gap-2 text-gray-400 hover:text-zhes-red-light font-tech tracking-widest uppercase transition-colors">
            Lihat Semua Log <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Masa Depan Arsitektur Zero-Trust', date: 'Oct 24, 2024', img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop' },
            { title: 'Mendesain dengan Estetika Dark Web', date: 'Oct 18, 2024', img: 'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=2069&auto=format&fit=crop' },
            { title: 'Penjelasan Protokol Enkripsi Kuantum', date: 'Oct 12, 2024', img: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2032&auto=format&fit=crop' }
          ].map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-xl mb-4 relative">
                <div className="absolute inset-0 bg-zhes-red/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 mix-blend-overlay" />
                <img src={post.img} alt={post.title} className="w-full h-48 object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" />
              </div>
              <div className="font-tech text-zhes-red-light text-sm tracking-widest uppercase mb-2">{post.date}</div>
              <h3 className="text-xl font-gothic text-white group-hover:text-zhes-red-light transition-colors">{post.title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 11. Support By Marquee */}
      <section className="border-y border-white/5 py-12 bg-black/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <p className="font-tech tracking-widest uppercase text-gray-500 text-sm">Powered By Elite Infrastructure</p>
        </div>
        <div className="flex space-x-16 animate-[marquee_20s_linear_infinite] whitespace-nowrap opacity-50 hover:opacity-100 transition-opacity duration-500">
          {/* Duplicated for seamless loop */}
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex space-x-16 items-center">
              <span className="text-2xl font-tech font-bold tracking-widest flex items-center gap-2"><Plus className="text-zhes-red-light" /> CROSS</span>
              <span className="text-2xl font-tech font-bold tracking-widest">VERCEL</span>
              <span className="text-2xl font-tech font-bold tracking-widest">VISUAL STUDIO CODE</span>
              <span className="text-2xl font-tech font-bold tracking-widest">STUDIO AI</span>
              <span className="text-2xl font-tech font-bold tracking-widest">GIT HUB</span>
              <span className="text-2xl font-tech font-bold tracking-widest">ZHES</span>
            </div>
          ))}
        </div>
      </section>

      {/* 12. CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="glass-panel p-12 md:p-20 rounded-3xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-5 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-t from-zhes-red/20 to-transparent" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-gothic mb-6">SIAP UNTUK <span className="text-zhes-red-light">NAIK?</span></h2>
            <p className="text-gray-300 mb-10 max-w-2xl mx-auto">
              Bergabunglah dengan para elit. Ubah kehadiran digital Anda menjadi kekuatan alam yang tak terbendung.
            </p>
            <Link to="/contact" className="inline-block px-10 py-5 bg-zhes-red text-white font-tech uppercase tracking-widest hover:bg-zhes-red-light hover:shadow-[0_0_40px_rgba(255,26,26,0.6)] transition-all duration-300 rounded-sm">
              Summon Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


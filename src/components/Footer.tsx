import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zhes-dark border-t border-zhes-red/10 pt-16 pb-8 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-32 bg-zhes-red/5 blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="font-gothic text-4xl font-bold text-white mb-4 block">ZHES</Link>
            <p className="text-gray-400 max-w-md mb-6 font-sans">
              Forging the future through dark fantasy aesthetics and elite technological systems. We build digital empires.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-zhes-red-light hover:border-zhes-red-light hover:shadow-[0_0_15px_rgba(255,26,26,0.3)] transition-all duration-300">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-zhes-red-light hover:border-zhes-red-light hover:shadow-[0_0_15px_rgba(255,26,26,0.3)] transition-all duration-300">
                <Github size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-zhes-red-light hover:border-zhes-red-light hover:shadow-[0_0_15px_rgba(255,26,26,0.3)] transition-all duration-300">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-zhes-red-light hover:border-zhes-red-light hover:shadow-[0_0_15px_rgba(255,26,26,0.3)] transition-all duration-300">
                <Instagram size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-tech text-white uppercase tracking-widest mb-6">Navigation</h4>
            <ul className="space-y-3">
              {['Home', 'Features', 'About', 'Founder', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-gray-400 hover:text-zhes-red-light transition-colors duration-300">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-tech text-white uppercase tracking-widest mb-6">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-zhes-red-light transition-colors duration-300">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-zhes-red-light transition-colors duration-300">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-zhes-red-light transition-colors duration-300">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} ZHES. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2 md:mt-0 flex items-center gap-2">
            Designed with <span className="text-zhes-red-light">♥</span> in the Abyss
          </p>
        </div>
      </div>
    </footer>
  );
}

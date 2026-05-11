import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldCheck, ArrowRight, Chrome, Mail, Sparkles } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const LoginPage = () => {
  const { loginWithGoogle, setViewMode } = useAppStore();

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 md:p-10 relative overflow-hidden selection:bg-primary selection:text-white">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-primary/10 rounded-full blur-[300px] opacity-40 animate-pulse" />
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-purple-500/30 to-transparent" />
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#2563eb 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }} />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[1300px] grid grid-cols-1 lg:grid-cols-2 bg-slate-900/40 backdrop-blur-3xl rounded-[4rem] border border-white/10 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] relative z-10"
      >
        {/* Left Side: Brand & Visuals */}
        <div className="p-12 lg:p-24 bg-gradient-to-br from-primary/20 via-transparent to-purple-500/5 flex flex-col justify-between border-r border-white/5 order-2 lg:order-1 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
          
          <div className="relative z-10">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-5 mb-20 group"
            >
              <div className="w-16 h-16 rounded-3xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/40 group-hover:rotate-12 transition-all duration-500 transform hover:scale-110">
                <Activity className="text-white w-9 h-9" />
              </div>
              <span className="font-black text-4xl tracking-tighter text-white uppercase italic">Mubaraq <span className="text-primary not-italic">AI</span></span>
            </motion.div>
            
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] uppercase tracking-tighter mb-10 italic"
            >
              Beyond <span className="text-primary inline-block transform hover:translate-x-2 transition-transform">Human</span> Limits.
            </motion.h1>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-slate-300 text-xl font-bold leading-relaxed uppercase tracking-[0.1em] max-w-md italic opacity-80"
            >
              Sistem Manajemen Rumah Sakit Otonom Paling Terintegrasi. 
              Masa Depan Kesehatan Ada di Genggaman Anda.
            </motion.p>
          </div>

          <div className="mt-24 space-y-10 relative z-10">
            <div className="flex items-center gap-8 group">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary shadow-2xl group-hover:bg-primary group-hover:text-white transition-all">
                 <ShieldCheck size={28} />
              </div>
              <div>
                <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-2 italic">Prototipe Keamanan Quantum</h4>
                <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Enkripsi Data Nilai Tertinggi Nasional</p>
              </div>
            </div>
            <div className="flex items-center gap-8 group">
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-white shadow-2xl shadow-primary/30 group-hover:scale-110 transition-all">
                 <Sparkles size={28} />
              </div>
              <div>
                 <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-2 italic">Neuro-Diagnostic Engine</h4>
                 <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Akurasi Diagnostik Berbasis Neural Link</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-12 lg:p-24 flex flex-col justify-center items-center text-center order-1 lg:order-2 bg-slate-950/20">
          <div className="max-w-md w-full">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="mb-12">
                <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter mb-4 leading-none">Authentication <span className="text-primary not-italic">Gateway</span>.</h2>
                <div className="h-1.5 w-16 bg-primary mx-auto rounded-full mb-6" />
                <p className="text-xs font-black text-slate-300 uppercase tracking-[0.3em] italic">Identifikasi Protokol Keamanan Diperlukan</p>
              </div>
              
              <div className="space-y-6">
                <button 
                  onClick={() => loginWithGoogle()}
                  className="w-full flex items-center justify-center gap-5 bg-white text-black py-7 rounded-[2.5rem] font-black uppercase tracking-[0.2em] text-xs hover:scale-[1.03] active:scale-[0.97] transition-all shadow-2xl shadow-white/5 group"
                >
                  <Chrome size={22} className="text-primary group-hover:rotate-12 transition-transform" /> 
                  <span className="italic">Protokol Google Login</span>
                </button>
                
                <div className="flex items-center gap-4 py-4">
                  <div className="h-px flex-1 bg-white/10" />
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em]">Atau</span>
                  <div className="h-px flex-1 bg-white/10" />
                </div>

                <button 
                  className="w-full flex items-center justify-center gap-5 bg-slate-900 text-white py-7 rounded-[2.5rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-slate-800 transition-all border border-white/5 active:scale-95 group"
                >
                  <Mail size={22} className="text-slate-500 group-hover:text-primary transition-colors" /> 
                  <span className="italic">Akses Kredensial Lokal</span>
                </button>
              </div>

              <div className="mt-16 pt-16 border-t border-white/5">
                <p className="text-xs font-black text-slate-400 uppercase tracking-[0.4em] mb-8 italic">Biometric Verification Node</p>
                <div className="flex justify-center gap-8">
                  {['Face ID', 'Fingerprint', 'Retina Scan'].map((method) => (
                    <motion.div 
                      key={method}
                      whileHover={{ y: -5 }}
                      className="flex flex-col items-center gap-4 group cursor-pointer opacity-30 hover:opacity-100 transition-all"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 group-hover:text-primary group-hover:border-primary/50 transition-all group-hover:shadow-[0_0_20px_rgba(37,99,235,0.2)]">
                        <ShieldCheck size={24} />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-300 group-hover:text-white transition-colors italic">{method}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <p className="mt-20 text-[10px] font-black text-slate-500 uppercase tracking-widest leading-loose italic max-w-sm mx-auto">
                Sistem Dilindungi Oleh Protokol Keamanan Mubaraq V.4
                <br />
                <span className="text-primary/60">Encryption Node: Active • Firewall: Secure</span>
              </p>
            </motion.div>
          </div>
          
          <button 
            onClick={() => setViewMode('landing')}
            className="mt-16 text-xs font-black text-slate-400 hover:text-primary transition-all uppercase tracking-[0.4em] flex items-center gap-3 group italic"
          >
            Terminasi & Kembali <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

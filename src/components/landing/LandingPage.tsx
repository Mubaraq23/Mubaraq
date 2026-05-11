import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  Activity, 
  Brain, 
  Shield, 
  ChevronRight, 
  Sparkles, 
  Phone, 
  MapPin, 
  Heart,
  Stethoscope,
  Clock,
  ArrowUpRight,
  Navigation,
  Globe,
  Wifi,
  X,
  Users,
  ShieldCheck,
  Video
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

const SectionHeading = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="mb-20">
    <motion.div
       initial={{ opacity: 0, x: -50 }}
       whileInView={{ opacity: 1, x: 0 }}
       viewport={{ once: true }}
       className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-4"
    >
      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
      {subtitle}
    </motion.div>
    <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9]">{title}</h2>
  </div>
);

export const LandingPage = () => {
  const { setViewMode, loginWithGoogle, user, logout, doctors } = useAppStore();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const yHero = useTransform(smoothProgress, [0, 0.5], [0, -100]);
  
  const [showTelemedicine, setShowTelemedicine] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-primary selection:text-white">
      {/* Scroll Progress */}
      <motion.div 
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 h-1 bg-primary z-[1000] origin-left"
      />

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 w-full z-[100] px-4 md:px-8 py-4 flex items-center justify-between backdrop-blur-xl bg-[#020617]/50 border-b border-white/5"
      >
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <Activity className="text-white w-5 h-5" />
          </div>
          <span className="font-black text-lg tracking-tighter">HOSPITAL <span className="text-primary font-light">MUBARAQ</span></span>
        </div>
        
        <div className="hidden lg:flex items-center gap-10 text-xs font-black uppercase tracking-widest text-slate-400">
          <a href="#about" className="hover:text-primary transition-all">Tentang</a>
          <a href="#services" className="hover:text-primary transition-all">Layanan</a>
          <a href="#location" className="hover:text-primary transition-all">Lokasi</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowTelemedicine(true)}
            className="hidden sm:flex items-center gap-2 px-6 py-2 rounded-full glass-accent border border-primary/20 text-primary font-black text-xs tracking-widest uppercase hover:bg-primary hover:text-white transition-all shadow-glow"
          >
            <Video size={14} /> Telemedicine
          </button>
          
          {user ? (
            <div className="flex items-center gap-4">
               <button 
                onClick={() => setViewMode('app')}
                className="bg-primary text-white border border-primary/20 px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-primary/30 italic"
              >
                Dashboard
              </button>
              <button 
                onClick={() => logout()}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all text-rose-500"
              >
                <X size={20} />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => loginWithGoogle()}
              className="bg-white text-black border-2 border-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-glow italic"
            >
              Sign In <span className="text-primary ml-1">Google</span>
            </button>
          )}
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
        <motion.div 
          style={{ y: yHero }}
          className="container mx-auto px-4 text-center relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-accent border border-white/5 mb-10 overflow-hidden">
              <Globe size={14} className="text-primary animate-spin-slow" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-slate-300">Global Medical Node 01 • Bali, Indonesia</span>
            </div>
            
            <h1 className="text-5xl sm:text-7xl md:text-[7rem] lg:text-[9rem] font-black tracking-tighter mb-8 leading-[0.8] uppercase flex flex-col items-center">
              <span className="text-slate-500">Mubaraq AI</span>
              <span className="text-white">Healthcare</span>
            </h1>

            <p className="text-slate-400 text-base md:text-xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed uppercase tracking-wide">
              Masa depan kesehatan telah tiba. Ekosistem medis otonom tercanggih dengan Ai Mubaraq.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={() => setViewMode('app')}
                className="w-full sm:w-auto bg-white text-black px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-3xl"
              >
                Mulai Konsultasi <ChevronRight size={18} />
              </button>
              <button 
                 onClick={() => document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' })}
                 className="w-full sm:w-auto glass-accent border border-white/10 px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-white/5 transition-all"
              >
                 Cari Lokasi
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Backdrop Visuals */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-[200px]" />
          <div className="absolute top-1/3 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
          <div className="absolute top-2/3 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-purple-500/20 to-transparent" />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-40 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Kekuatan Digital Mubaraq" subtitle="Layanan Otonom" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Brain, title: "Ai Mubaraq Diagnostik", desc: "Pemahaman visual tingkat lanjut untuk identifikasi patologi secara instan." },
              { icon: Shield, title: "Ai Self-Healing", desc: "Sistem IT yang memperbaiki dirinya sendiri untuk uptime 100% tanpa henti." },
              { icon: Activity, title: "Bio-Telemetry", desc: "Monitoring vitalitas pasien real-time dengan akurasi klinis milidetik." },
              { icon: Heart, title: "Onkologi Presisi", desc: "Targeting sel kanker menggunakan pemetaan genomik berbasis A." },
              { icon: Stethoscope, title: "Bedah Robotik", desc: "Asistensi robotik untuk tindakan medis dengan presisi sub-milimeter." },
              { icon: Wifi, title: "Remote Care", desc: "Layanan kesehatan jarak jauh dengan latensi rendah melalui satelit." },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass p-12 rounded-[3.5rem] border border-white/5 hover:border-primary/40 transition-all group"
              >
                <div className="w-16 h-16 rounded-[1.5rem] bg-white/5 flex items-center justify-center text-primary mb-10 group-hover:bg-primary group-hover:text-white transition-all shadow-xl">
                  <s.icon size={32} />
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase">{s.title}</h3>
                <p className="text-slate-400 font-medium leading-relaxed italic">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-40 px-4 bg-gradient-to-b from-[#020617] to-[#01040a]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Tim Medis Spesialis" subtitle="Keahlian Klinis" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctors.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-accent p-8 rounded-[3.5rem] border border-white/5 hover:border-primary/30 transition-all group relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all" />
                
                <div className="w-20 h-20 rounded-[2rem] glass border border-white/10 flex items-center justify-center text-primary font-black text-3xl mb-8 neon-border shadow-xl">
                  {doc.name.split(' ')[1]?.[0] || doc.name[0]}
                </div>
                
                <h3 className="text-xl font-black mb-2 uppercase tracking-tight">{doc.name}</h3>
                <p className="text-primary text-xs font-black tracking-widest uppercase mb-6">{doc.specialization}</p>
                
                <div className="space-y-4 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-3 text-slate-500 hover:text-slate-300 transition-colors">
                    <ShieldCheck size={14} className="text-primary" />
                    <span className="text-[10px] font-mono tracking-wider">{doc.sip}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500 hover:text-slate-300 transition-colors">
                    <Clock size={14} className="text-primary" />
                    <span className="text-[10px] font-mono tracking-wider">Available Today</span>
                  </div>
                </div>

                <div className="mt-8 flex justify-between items-center">
                  <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8px] font-black uppercase tracking-widest">
                    Verified
                  </div>
                  <ArrowUpRight size={18} className="text-slate-600 group-hover:text-primary transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Contact Section */}
      <section id="location" className="py-40 px-4 bg-[#01040a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <SectionHeading title="Navigasi Ke Pusat Kesembuhan" subtitle="Akses & Lokasi" />
              <p className="text-slate-400 text-xl leading-relaxed mb-12 uppercase tracking-wide font-medium">
                Kami berada di titik strategis Badung, Bali. Pusat rujukan kesehatan tercanggih yang melayani seluruh wilayah Indonesia Timur.
              </p>

              <div className="space-y-8">
                <div className="flex gap-8 group">
                   <div className="w-16 h-16 rounded-3xl glass-accent flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all overflow-hidden shrink-0">
                      <MapPin size={24} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1">Kantas Pusat (Badung Node)</p>
                      <p className="text-lg font-bold">Jl. Raya Bypass Ngurah Rai No. 888, Badung, Bali</p>
                   </div>
                </div>
                <div className="flex gap-8 group">
                   <div className="w-16 h-16 rounded-3xl glass-accent flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-all overflow-hidden shrink-0">
                      <Phone size={24} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-1">Gawat Darurat 24/7</p>
                      <p className="text-3xl font-black tracking-tighter">1500-MUBARAQ</p>
                   </div>
                </div>
              </div>
            </div>

            <div className="h-[600px] glass rounded-[4rem] border border-white/10 overflow-hidden shadow-3xl relative">
              {!hasValidKey ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center bg-black/40">
                  <div className="p-10 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 mb-10">
                    <Navigation size={64} className="animate-float" />
                  </div>
                  <h3 className="text-3xl font-black mb-6 uppercase tracking-tight">Peta Interactive Offline</h3>
                  <p className="text-slate-400 text-sm max-w-sm mb-10">
                    Sistem membutuhkan Google Maps API Key untuk memuat visualisasi rute otonom ambulance.
                  </p>
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest bg-white/5 px-8 py-4 rounded-2xl">
                    Required Secret: GOOGLE_MAPS_PLATFORM_KEY
                  </div>
                </div>
              ) : (
                <APIProvider apiKey={API_KEY} version="weekly">
                  <Map
                    defaultCenter={{ lat: -8.625, lng: 115.17 }}
                    defaultZoom={13}
                    mapId="SUWITI_MAP_CORE"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                    colorScheme="DARK"
                  >
                    <AdvancedMarker position={{ lat: -8.625, lng: 115.17 }}>
                      <div className="animate-bounce">
                        <Pin background="#0ea5e9" glyphColor="#fff" borderColor="#020617" scale={1.2} />
                      </div>
                    </AdvancedMarker>
                  </Map>
                </APIProvider>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 px-4 border-t border-white/5 bg-[#000]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Activity className="text-white" size={24} />
             </div>
             <span className="font-black text-2xl tracking-tighter uppercase whitespace-nowrap">HOSPITAL <span className="text-primary font-light">MUBARAQ</span></span>
          </div>
          <div className="flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
             <p>© 2026 OTONOMOUS HEALTHCARE SYSTEMS</p>
          </div>
        </div>
      </footer>

      {/* Telemedicine Modal */}
      <AnimatePresence>
        {showTelemedicine && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/90 backdrop-blur-3xl">
             <motion.div
               initial={{ opacity: 0, scale: 0.95, y: 30 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.95, y: 30 }}
               className="glass p-12 rounded-[4rem] border border-white/10 w-full max-w-xl relative"
             >
                <button onClick={() => setShowTelemedicine(false)} className="absolute top-8 right-8 p-3 hover:bg-white/10 rounded-full transition-all">
                   <X size={24} />
                </button>
                <div className="mb-10">
                   <h3 className="text-4xl font-black uppercase mb-2">Pasien Virtual</h3>
                   <p className="text-primary text-[10px] font-black tracking-widest uppercase">Layanan Konsultasi Real-time</p>
                </div>
                
                <div className="space-y-6">
                   <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nama Pasien</label>
                       <input placeholder="Contoh: I Putu Budi" className="w-full glass-accent p-5 rounded-2xl border border-white/5 outline-none focus:ring-1 ring-primary transition-all text-sm" />
                   </div>
                   <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Keluhan Medis</label>
                       <textarea placeholder="Ceritakan gejala Anda..." className="w-full glass-accent p-5 rounded-2xl border border-white/5 outline-none focus:ring-1 ring-primary transition-all text-sm h-32 resize-none" />
                   </div>
                   <button 
                    onClick={() => {
                        setShowTelemedicine(false);
                        alert("Konsultasi diinisiasi. Dokter AI akan menghubungi Anda dalam 30 detik.");
                    }}
                    className="w-full bg-primary py-6 rounded-2xl font-black uppercase tracking-widest text-xs shadow-glow-primary hover:scale-[1.02] active:scale-98 transition-all"
                   >
                       Mulai Sesi Virtual
                   </button>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

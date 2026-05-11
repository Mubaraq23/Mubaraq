import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Scissors, Zap, Users, Watch, ChevronRight, X, Heart, Thermometer, Plus, ClipboardList, ShieldCheck } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAppStore } from '../../store/useAppStore';

export const SurgeryModule = () => {
  const { patients } = useAppStore();
  const [selectedCase, setSelectedCase] = useState<string | null>(null);

  const surgeries = [
    { id: 'SUR-101', name: 'Budi Santoso', procedure: 'Appendectomy', surgeon: 'Dr. Wayan Kerta', room: 'OK-01', status: 'In Progress', startTime: '08:00', duration: '45m' },
    { id: 'SUR-102', name: 'Ani Wijaya', procedure: 'C-Section', surgeon: 'Dr. Mubaraq', room: 'OK-02', status: 'Scheduled', startTime: '10:30', duration: '90m' },
    { id: 'SUR-103', name: 'Siti Rahma', procedure: 'Laparoscopy', surgeon: 'Dr. Dharma', room: 'OK-03', status: 'Completed', startTime: '07:00', duration: '120m' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2 uppercase italic tracking-tighter">Sentral <span className="text-primary italic">Bedah Digital</span></h1>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em]">Manajemen Ruang Operasi & Monitoring Intra-Operatif Ai</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
           <button className="bg-white border border-slate-200 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-sm flex items-center justify-center gap-3 active:scale-95 transition-all text-slate-600 hover:bg-slate-50">
              <ClipboardList size={18} className="text-primary" /> Checklist Bedah Safe
           </button>
           <button className="bg-primary text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all hover:shadow-glow">
              <Plus size={18} /> Jadwalkan Operasi Baru
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Surgery List Area */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[4rem] border border-slate-200/60 shadow-sm">
           <div className="flex items-center justify-between mb-12 px-2 border-b border-slate-50 pb-8">
              <h3 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-4 text-slate-900 italic">
                <Scissors className="text-primary w-8 h-8" /> Jadwal <span className="text-primary italic text-xl">Operasi Hari Ini</span>
              </h3>
              <div className="flex items-center gap-3 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 shadow-inner">
                 <Watch size={16} className="text-primary" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">3 Operasi Aktif Sekarang</span>
              </div>
           </div>

           <div className="space-y-6">
              {surgeries.map((op) => (
                <div 
                  key={op.id} 
                  onClick={() => setSelectedCase(op.id)}
                  className="p-8 rounded-[3rem] bg-slate-50 border border-slate-100 flex items-center justify-between group hover:bg-white hover:border-primary hover:shadow-2xl transition-all duration-500 cursor-pointer shadow-sm relative overflow-hidden"
                >
                   <div className={cn(
                     "absolute top-0 right-0 w-2 h-full opacity-40 transition-all group-hover:opacity-100",
                     op.status === 'In Progress' ? 'bg-emerald-500' : op.status === 'Scheduled' ? 'bg-blue-500' : 'bg-slate-300'
                   )} />
                   
                   <div className="flex items-center gap-8">
                      <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-primary transition-all duration-500 shadow-inner group-hover:rotate-12">
                         <Zap size={28} className={cn(op.status === 'In Progress' && 'text-emerald-500 animate-pulse')} />
                      </div>
                      <div>
                         <h4 className="font-black text-xl text-slate-900 italic tracking-tighter uppercase">{op.name}</h4>
                         <div className="flex items-center gap-3 mt-2">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-lg border border-slate-100">{op.room}</span>
                            <span className="text-[10px] font-black text-primary uppercase tracking-widest italic">{op.procedure}</span>
                         </div>
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-10">
                      <div className="text-right hidden md:block">
                         <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1 italic">Operator: {op.surgeon}</p>
                         <p className="text-[10px] font-black uppercase tracking-widest text-slate-700">{op.startTime} • {op.duration}</p>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-300 group-hover:bg-primary group-hover:text-white transition-all shadow-sm group-hover:translate-x-2 transition-transform duration-500">
                         <ChevronRight size={24} />
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Operating Theater Monitors Sidebar */}
        <div className="space-y-8">
           <div className="bg-slate-900 p-10 rounded-[4rem] text-white relative overflow-hidden group shadow-2xl">
              <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity">
                 <Watch size={120} />
              </div>
              <div className="relative z-10">
                 <h3 className="text-2xl font-black uppercase tracking-tighter italic mb-2">Live <span className="text-primary italic">OR Monitor</span></h3>
                 <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-10">Status Ruang Operasi Real-time</p>
                 
                 <div className="space-y-4">
                    {['OK-01', 'OK-02', 'OK-03', 'OK-04'].map((room, i) => (
                       <div key={i} className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center justify-between group/item hover:bg-white/10 transition-all">
                          <div className="flex items-center gap-4 focus:ring-1">
                             <div className={cn("w-2 h-2 rounded-full", i < 2 ? 'bg-rose-500 animate-pulse' : i === 2 ? 'bg-emerald-500' : 'bg-slate-600')} />
                             <span className="text-[11px] font-black uppercase italic text-slate-200">{room}</span>
                          </div>
                          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{i < 2 ? 'TERISI' : i === 2 ? 'CLEANING' : 'READY'}</span>
                       </div>
                    ))}
                 </div>
                 
                 <button className="w-full mt-10 bg-white border border-white/10 text-slate-900 py-6 rounded-3xl font-black uppercase text-[10px] tracking-widest hover:bg-primary hover:text-white transition-all active:scale-95 italic">
                    Log Pemakaian OK
                 </button>
              </div>
           </div>

           <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200/60 shadow-sm group hover:shadow-xl transition-all duration-500">
              <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-3 italic">
                 <Users size={16} className="text-primary" /> Tim Bedah On-Duty
              </h4>
              <div className="space-y-6">
                 {[
                   { name: 'Dr. Wayan Kerta', role: 'Sp. Bedah Digestif', status: 'In OK' },
                   { name: 'Dr. Dharma', role: 'Sp. Anestesi', status: 'In OK' },
                   { name: 'Ns. Ratna', role: 'Perawat Instrumen', status: 'Ready' }
                 ].map((tm, i) => (
                    <div key={i} className="flex items-center justify-between group/tm">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover/tm:text-primary transition-all">
                             <Users size={20} />
                          </div>
                          <div>
                             <p className="text-xs font-black text-slate-800 uppercase italic tracking-tighter">{tm.name}</p>
                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{tm.role}</p>
                          </div>
                       </div>
                       <span className={cn("text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-md", tm.status === 'In OK' ? 'bg-rose-50 text-rose-500' : 'bg-emerald-50 text-emerald-500')}>
                          {tm.status}
                       </span>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      <AnimatePresence>
         {selectedCase && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md">
               <motion.div 
                  initial={{ opacity: 0, scale: 0.9, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 50 }}
                  className="bg-white p-12 rounded-[5rem] border border-white shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto relative"
               >
                  <button onClick={() => setSelectedCase(null)} className="absolute top-10 right-10 p-4 bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-all border border-slate-100 shadow-sm z-20"><X size={28}/></button>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                     <div className="space-y-10">
                        <div className="flex items-center gap-6">
                           <div className="w-20 h-20 rounded-[2.5rem] bg-blue-50 border border-blue-100 flex items-center justify-center text-primary shadow-inner">
                              <Zap size={36} />
                           </div>
                           <div>
                              <h2 className="text-4xl font-black uppercase tracking-tighter text-slate-900 italic">Vitals <span className="text-primary italic uppercase text-3xl">Intra-Operatif</span></h2>
                              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2 italic">Monitoring Real-time Selama Tindakan Bedah</p>
                           </div>
                        </div>

                        <div className="bg-slate-900 p-10 rounded-[4rem] text-white space-y-12 shadow-2xl border-[10px] border-slate-800">
                           <div className="grid grid-cols-2 gap-8">
                              <div className="space-y-2">
                                 <div className="flex items-center gap-2 text-rose-400">
                                    <Heart size={16} className="animate-pulse" />
                                    <span className="text-[9px] font-black uppercase tracking-[0.3em]">Heart Rate</span>
                                 </div>
                                 <div className="flex items-baseline gap-2">
                                    <span className="text-6xl font-black tracking-tighter text-white font-mono">78</span>
                                    <span className="text-xs font-black text-slate-500">BPM</span>
                                 </div>
                              </div>
                              <div className="space-y-2">
                                 <div className="flex items-center gap-2 text-sky-400">
                                    <Activity size={16} className="" />
                                    <span className="text-[9px] font-black uppercase tracking-[0.3em]">SpO2 %</span>
                                 </div>
                                 <div className="flex items-baseline gap-2">
                                    <span className="text-6xl font-black tracking-tighter text-white font-mono">99</span>
                                    <span className="text-xs font-black text-slate-500">%</span>
                                 </div>
                              </div>
                           </div>
                           
                           <div className="h-32 w-full relative">
                              <svg className="w-full h-full" viewBox="0 0 400 100">
                                 <motion.path
                                    d="M 0 50 Q 20 50, 25 20 T 35 80 T 40 50 L 60 50 L 65 20 T 75 80 T 80 50 L 100 50 L 105 20 T 115 80 T 120 50 L 140 50 L 145 20 T 155 80 T 160 50 L 400 50"
                                    fill="none"
                                    stroke="#ec4899"
                                    strokeWidth="3"
                                    initial={{ strokeDasharray: 1000, strokeDashoffset: 1000 }}
                                    animate={{ strokeDashoffset: 0 }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                 />
                              </svg>
                           </div>

                           <div className="flex justify-between items-center bg-white/5 p-6 rounded-3xl border border-white/10">
                              <div className="flex items-center gap-4">
                                 <Thermometer className="text-amber-400" size={24} />
                                 <div>
                                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Body Temp</p>
                                    <p className="text-lg font-black text-white font-mono">36.2 °C</p>
                                 </div>
                              </div>
                              <div className="text-right">
                                 <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">NIBP (mmHg)</p>
                                 <p className="text-lg font-black text-white font-mono italic">115 / 75</p>
                              </div>
                           </div>
                        </div>
                     </div>

                     <div className="space-y-10 pt-4">
                        <div className="p-10 rounded-[3.5rem] bg-slate-50 border border-slate-100">
                           <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8 italic">Detail Tindakan <span className="text-slate-900 uppercase">Bedah</span></h4>
                           <div className="space-y-6">
                              <div className="flex justify-between items-end border-b border-slate-200 pb-4">
                                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nama Pasien</p>
                                 <p className="font-black text-lg text-slate-900 uppercase tracking-tighter italic">Budi Santoso</p>
                              </div>
                              <div className="flex justify-between items-end border-b border-slate-200 pb-4">
                                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Prosedur Bedah</p>
                                 <p className="font-black text-lg text-primary uppercase tracking-tighter italic">Laparoscopic Appendectomy</p>
                              </div>
                              <div className="flex justify-between items-end border-b border-slate-200 pb-4">
                                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Durasi Berjalan</p>
                                 <p className="font-black text-lg text-slate-900 uppercase tracking-tighter italic">24 menit 12 detik</p>
                              </div>
                           </div>
                        </div>

                        <div className="p-10 rounded-[3.5rem] bg-emerald-50 border border-emerald-100 flex items-center gap-6 group hover:shadow-xl transition-all duration-500">
                           <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-emerald-200 flex items-center justify-center text-emerald-500 shrink-0 shadow-sm animate-bounce">
                              <ShieldCheck size={32} />
                           </div>
                           <div>
                              <p className="font-black uppercase text-[10px] text-emerald-600 tracking-[0.3em] mb-1 italic">Surgical Safety Ai Check</p>
                              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-tight leading-relaxed italic">Checklist Time-Out Berhasil. Semua parameter keselamatan terpenuhi sebelum insisi awal.</p>
                           </div>
                        </div>

                        <div className="flex gap-4">
                           <button className="flex-[2] bg-slate-900 text-white py-8 rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-slate-900/20 hover:bg-slate-800 transition-all active:scale-95 italic">
                              Hentikan Monitoring & Tutup Laporan
                           </button>
                           <button className="flex-1 bg-white border border-slate-200 py-8 rounded-[2.5rem] text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-all shadow-sm">
                              Call Ancillary
                           </button>
                        </div>
                     </div>
                  </div>
               </motion.div>
            </div>
         )}
      </AnimatePresence>
    </div>
  );
};

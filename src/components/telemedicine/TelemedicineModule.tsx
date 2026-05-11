import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Mic, MicOff, VideoOff, PhoneOff, MessageSquare, User, ScreenShare, Sparkles, Clock, Calendar, ShieldCheck, ChevronRight, BrainCircuit } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAppStore } from '../../store/useAppStore';

export const TelemedicineModule = () => {
  const [isCalling, setIsCalling] = useState(false);
  const [activeCall, setActiveCall] = useState<any>(null);
  const [micActive, setMicActive] = useState(true);
  const [videoActive, setVideoActive] = useState(true);
  
  const upcomingAppointments = [
    { id: 'TM-001', patient: 'Luh Putu Ani', time: '14:00', doctor: 'Dr. Mubaraq', status: 'Ready' },
    { id: 'TM-002', patient: 'I Made Sudira', time: '14:45', doctor: 'Dr. Dharma', status: 'Waiting' },
    { id: 'TM-003', patient: 'Ni Nyoman Sari', time: '15:30', doctor: 'Dr. Kadek Ayu', status: 'Scheduled' },
  ];

  const handleStartCall = (appt: any) => {
    setActiveCall(appt);
    setIsCalling(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2 uppercase italic tracking-tighter">Tele-Mubaraq <span className="text-primary italic">AI</span></h1>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">Konsultasi Video Virtual & Diagnostik Jarak Jauh Berbantuan AI</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
           <button className="bg-white border border-slate-200 px-8 py-4 rounded-2xl flex items-center justify-center gap-3 active:scale-95 transition-all text-xs font-black uppercase tracking-widest w-full sm:w-auto text-slate-700 hover:bg-slate-50 shadow-sm">
              <Calendar size={18} className="text-primary" /> Tambah Jadwal
           </button>
           <div className="bg-emerald-50 border border-emerald-100 px-8 py-4 rounded-2xl flex items-center gap-3 shadow-sm">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Video Server Stabil</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Interface */}
        <div className="xl:col-span-2 space-y-8">
           <AnimatePresence mode="wait">
             {isCalling ? (
                <motion.div 
                  key="video-call"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-slate-900 rounded-[3.5rem] border border-slate-800 overflow-hidden relative h-[650px] shadow-2xl"
                >
                   {/* Remote Video (Patient) */}
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                         <div className="w-36 h-36 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-8 border-4 border-primary/40 animate-pulse shadow-glow">
                            <User size={64} className="text-primary" />
                         </div>
                         <h3 className="text-3xl font-black uppercase text-white tracking-widest italic">{activeCall?.patient}</h3>
                         <p className="text-slate-500 font-black text-[10px] uppercase tracking-[0.3em] mt-4">Stream: 1080p • Encrypted • Stable</p>
                      </div>
                   </div>

                   {/* Local Video (Doctor) - PIP */}
                   <div className="absolute top-10 right-10 w-56 h-36 bg-slate-800 rounded-3xl border border-slate-700 overflow-hidden shadow-2xl z-20 group">
                      <div className="absolute inset-0 flex items-center justify-center">
                         {videoActive ? (
                           <div className="text-primary opacity-50 flex flex-col items-center">
                             <User size={32} />
                             <span className="text-[9px] font-black mt-2 uppercase tracking-widest">Kamera Anda</span>
                           </div>
                         ) : (
                           <div className="bg-rose-500/20 w-full h-full flex items-center justify-center">
                              <VideoOff size={32} className="text-rose-500" />
                           </div>
                         )}
                      </div>
                      <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 hidden group-hover:block transition-all">
                         <span className="text-[8px] font-black text-white uppercase tracking-widest">Dr. Mubaraq</span>
                      </div>
                   </div>

                   {/* AI Diagnosis Overlay */}
                   <div className="absolute top-10 left-10 space-y-6 z-20">
                      <div className="bg-white/10 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 max-w-xs shadow-2xl">
                         <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 rounded-2xl bg-primary text-white shadow-glow">
                               <Sparkles size={18} />
                            </div>
                            <div>
                               <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-white">Ai Monitoring</h4>
                               <p className="text-[9px] font-black text-primary uppercase mt-0.5">Live Diagnostics</p>
                            </div>
                         </div>
                         <div className="space-y-4">
                            {[
                               { label: 'Detak Jantung (Est)', value: '78 BPM', color: 'text-emerald-400' },
                               { label: 'Saturasi Oksigen', value: '99%', color: 'text-white' },
                               { label: 'Stres Indikator', value: 'Low', color: 'text-emerald-400' },
                            ].map((diag, i) => (
                               <div key={i} className="flex justify-between items-center group">
                                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-tight">{diag.label}</span>
                                  <span className={cn("text-xs font-black uppercase tracking-widest", diag.color)}>{diag.value}</span>
                               </div>
                            ))}
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mt-2 p-0.5 border border-white/5">
                               <div className="h-full bg-primary w-2/3 animate-pulse rounded-full" />
                            </div>
                         </div>
                      </div>
                   </div>

                   {/* Controls Bar */}
                   <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-8 z-30 bg-white/5 backdrop-blur-3xl px-12 py-6 rounded-[3rem] border border-white/10 shadow-2xl">
                      <button 
                         onClick={() => setMicActive(!micActive)}
                         className={cn("w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500", micActive ? "bg-white/5 text-white hover:bg-white/10" : "bg-rose-600 text-white shadow-glow")}
                      >
                         {micActive ? <Mic size={28}/> : <MicOff size={28}/>}
                      </button>
                      <button 
                         onClick={() => setVideoActive(!videoActive)}
                         className={cn("w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500", videoActive ? "bg-white/5 text-white hover:bg-white/10" : "bg-rose-600 text-white shadow-glow")}
                      >
                         {videoActive ? <Video size={28}/> : <VideoOff size={28}/>}
                      </button>
                      <button className="w-16 h-16 bg-white/5 text-white rounded-2xl flex items-center justify-center hover:bg-primary transition-all duration-500 ring-1 ring-white/10">
                         <ScreenShare size={28} />
                      </button>
                      <button className="w-16 h-16 bg-white/5 text-white rounded-2xl flex items-center justify-center hover:bg-primary transition-all duration-500 ring-1 ring-white/10">
                         <MessageSquare size={28} />
                      </button>
                      <div className="w-px h-10 bg-white/10 mx-2" />
                      <button 
                         onClick={() => setIsCalling(false)}
                         className="w-24 h-16 bg-rose-600 text-white rounded-3xl flex items-center justify-center shadow-xl shadow-rose-900/40 hover:scale-110 active:scale-95 transition-all group"
                      >
                         <PhoneOff size={32} className="group-hover:rotate-[225deg] transition-transform duration-500" />
                      </button>
                   </div>
                </motion.div>
             ) : (
                <motion.div 
                  key="lobby"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-[4rem] border border-slate-200/60 p-16 text-center h-[650px] flex flex-col items-center justify-center shadow-sm relative overflow-hidden"
                >
                   <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#2563eb 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }} />
                   
                   <div className="w-32 h-32 rounded-[2.5rem] bg-indigo-50 flex items-center justify-center text-primary mb-8 animate-bounce shadow-inner border border-indigo-100">
                      <Video size={56} />
                   </div>
                   <h2 className="text-4xl font-black uppercase tracking-tighter mb-2 text-slate-900 italic">Virtual <span className="text-primary italic">Lobby</span></h2>
                   
                   {/* AI Wait Time Prediction */}
                   <div className="mb-12 bg-slate-50 px-8 py-5 rounded-3xl border border-slate-100 flex items-center gap-6 shadow-sm">
                      <div className="relative">
                         <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
                            <BrainCircuit size={24} />
                         </div>
                         <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
                      </div>
                      <div className="text-left">
                         <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1 italic">Prediksi AI: Waktu Tunggu</p>
                         <p className="text-xl font-black text-slate-900 tracking-tighter">~ 8.5 Menit</p>
                         <div className="flex items-center gap-2 mt-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            <span className="text-[8px] font-black uppercase text-emerald-600 tracking-widest">3 Dokter Sedang Aktif</span>
                         </div>
                      </div>
                   </div>

                   <p className="max-w-md text-slate-400 font-bold text-xs uppercase tracking-widest mb-16 leading-relaxed">Pilih pasien dari daftar antrean konsultasi virtual untuk memulai sesi video aman terenkripsi.</p>
                   
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl">
                      {[
                        { icon: ShieldCheck, label: 'E2E Encrypted', sub: 'DATA AMAN 100%' },
                        { icon: Clock, label: 'Real-time Stats', sub: 'SYNC AI AKTIF' },
                        { icon: MessageSquare, label: 'Prescription', sub: 'AUTO-GENERATE' },
                      ].map((item, i) => (
                        <div key={i} className="bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100 group hover:bg-white hover:shadow-xl transition-all duration-500">
                           <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors shadow-sm mx-auto mb-6">
                              <item.icon size={24} />
                           </div>
                           <h4 className="text-[10px] font-black uppercase text-slate-900 mb-1 tracking-widest">{item.label}</h4>
                           <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em]">{item.sub}</p>
                        </div>
                      ))}
                   </div>
                </motion.div>
             )}
           </AnimatePresence>
        </div>

        {/* Right Sidebar - Appointments */}
        <div className="space-y-8">
           <div>
              <div className="flex items-center justify-between mb-8 px-4">
                 <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">Antrean Konsultasi</h3>
                 <span className="text-[10px] font-black text-primary px-5 py-2 bg-blue-50 border border-blue-100 rounded-full uppercase tracking-widest">3 Sesi Aktif</span>
              </div>
              <div className="space-y-4">
                 {upcomingAppointments.map((appt) => (
                    <motion.div 
                      key={appt.id}
                      whileHover={{ x: 10 }}
                      className="bg-white p-7 rounded-[3rem] border border-slate-200/60 hover:shadow-2xl cursor-pointer transition-all duration-500 group relative overflow-hidden shadow-sm"
                    >
                       {appt.status === 'Ready' && (
                         <div className="absolute top-0 right-0 w-2 h-full bg-emerald-500" />
                       )}
                       <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-4">
                             <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center font-black text-2xl text-primary border border-slate-100 shadow-inner group-hover:rotate-6 transition-transform italic">
                                {(appt.patient || '?').charAt(0)}
                             </div>
                             <div>
                                <h4 className="font-black text-lg text-slate-900 leading-none italic uppercase tracking-tighter">{appt.patient}</h4>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2 px-3 py-1 bg-slate-50 rounded-lg inline-block">{appt.id}</span>
                             </div>
                          </div>
                          <div className={cn(
                            "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500",
                            appt.status === 'Ready' ? "bg-emerald-50 text-emerald-500 animate-pulse border border-emerald-100" : "bg-slate-50 text-slate-300 border border-slate-100"
                          )}>
                             <Clock size={20} />
                          </div>
                       </div>
                       
                       <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-50">
                          <div>
                             <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">Appointment Time</p>
                             <p className="text-sm font-black text-slate-900 italic tracking-tighter">{appt.time} WIB</p>
                          </div>
                          <button 
                            onClick={() => handleStartCall(appt)}
                            className="bg-primary text-white p-4 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-glow active:scale-90 transition-all"
                          >
                             <Video size={24} />
                          </button>
                       </div>
                    </motion.div>
                 ))}
              </div>
           </div>

           {/* Schedule Tools */}
           <div className="bg-white p-10 rounded-[4rem] border border-indigo-100 relative overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                 <Calendar size={120} />
              </div>
              <div className="relative z-10">
                 <h3 className="text-2xl font-black uppercase mb-3 text-slate-900 italic tracking-tighter">Broadcast Link</h3>
                 <p className="text-xs font-bold text-slate-400 mb-8 leading-relaxed uppercase tracking-widest">Kirimkan link konsultasi otomatis melalui WhatsApp pasien.</p>
                 <button className="w-full bg-slate-50 border border-slate-100 py-6 rounded-3xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-4 text-slate-600 hover:bg-primary hover:text-white hover:border-primary transition-all group">
                    <Sparkles size={18} className="text-primary group-hover:text-white transition-colors" /> Kirim Link Massal
                    <ChevronRight size={16} />
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

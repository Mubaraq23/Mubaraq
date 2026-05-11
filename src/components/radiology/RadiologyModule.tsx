import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scan, FileSearch, Layers, Upload, Share2, Printer, ChevronRight, X, Activity, HardDrive, Plus, Beaker } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAppStore } from '../../store/useAppStore';

export const RadiologyModule = () => {
  const { patients, addTreatment, movePatient, addDiagnosticResult } = useAppStore();
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [expertise, setExpertise] = useState('');
  
  const radiologyPatients = patients.filter(p => p.stage === 'Penunjang' && p.location === 'Radiologi');
  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  const handleSendResult = () => {
    if (!selectedPatientId) return;
    
    // Add treatment to patient record
    addTreatment(selectedPatientId, {
      id: `RAD-${Date.now()}`,
      name: 'Hasil Radiologi Selesai',
      category: 'Penunjang',
      date: new Date().toLocaleString(),
      provider: 'Dr. Radiologi',
      notes: expertise || 'Pemeriksaan radiologi telah selesai dilakukan.'
    });

    // Move patient to next stage (usually back to Pemeriksaan or Pharmacy)
    movePatient(selectedPatientId, 'Pemeriksaan', 'Poli');
    
    // Add to diagnostic results history
    addDiagnosticResult(selectedPatientId, {
       id: `DIAG-${Date.now()}`,
       type: 'Radiologi',
       url: expertise, 
       date: new Date().toISOString(),
       provider: 'Dr. Radiologi'
    });

    setSelectedPatientId(null);
    setExpertise('');
    alert("Hasil telah disahkan dan dikirim ke Rekam Medis pasien.");
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-6xl md:text-7xl font-black tracking-tighter text-slate-950 mb-3 uppercase italic leading-[0.8]">
            Radiologi & <span className="text-primary italic">Imaging Pintar</span><span className="text-primary italic">.</span>
          </h1>
          <p className="text-slate-600 font-black text-xs uppercase tracking-[0.4em] italic ml-2 opacity-80">Sistem PACS Berbasis AI & Diagnostik Imaging Real-time</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
           <button className="bg-white border border-slate-200 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-sm flex items-center justify-center gap-3 active:scale-95 transition-all text-slate-600 hover:bg-slate-50">
              <Upload size={18} className="text-primary" /> Upload DICOM
           </button>
           <button className="bg-primary text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all hover:shadow-glow">
              <Scan size={18} /> Permintaan Scan Baru
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main PACS Viewer Area */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[4rem] border border-slate-200/60 shadow-sm relative overflow-hidden">
           <div className="flex items-center justify-between mb-12 px-2">
              <h3 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-4 text-slate-900 italic">
                <Layers className="text-primary w-8 h-8" /> Digital <span className="text-primary italic text-xl">PACS Dashboard</span>
              </h3>
              <div className="flex gap-2">
                 {['X-Ray', 'CT-Scan', 'MRI', 'USG'].map(t => (
                    <span key={t} className="text-[9px] font-black px-4 py-1.5 bg-slate-50 text-slate-400 rounded-full border border-slate-100 uppercase tracking-widest hover:border-primary/30 transition-all cursor-pointer">{t}</span>
                 ))}
              </div>
           </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-4">
               {radiologyPatients.map((p, idx) => (
                 <motion.div 
                   key={p.id} 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: idx * 0.1 }}
                   onClick={() => setSelectedPatientId(p.id)}
                   className="bg-slate-50 border border-slate-200 rounded-[3.5rem] p-10 group hover:bg-white hover:border-primary hover:shadow-2xl transition-all duration-500 cursor-pointer relative overflow-hidden"
                 >
                   <div className="absolute top-0 right-0 p-8 flex items-center gap-3">
                      <span className="text-[10px] font-black px-5 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full uppercase tracking-widest shadow-sm italic">
                        Ready
                      </span>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          useAppStore.getState().deletePatient(p.id);
                        }}
                        className="p-3 rounded-2xl bg-white text-rose-500 hover:bg-rose-500 hover:text-white transition-all shadow-md border border-rose-100 group-hover:scale-110 active:scale-95"
                      >
                         <X size={14} strokeWidth={3} />
                      </button>
                   </div>
                   
                   <div className="w-20 h-20 rounded-[2.2rem] bg-white border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-primary transition-all duration-500 shadow-inner group-hover:rotate-12 mb-10 group-hover:shadow-lg">
                      <Scan size={36} strokeWidth={2.5} />
                   </div>
                   
                   <h4 className="text-2xl font-black text-slate-950 italic tracking-tighter uppercase mb-2 group-hover:text-primary transition-colors">{p.name}</h4>
                   <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-8 italic">{p.id} • {p.dob}</p>
                   
                   <div className="flex items-center justify-between pt-8 border-t border-slate-200">
                      <div className="flex items-center gap-3">
                         <Activity size={18} className="text-primary animate-pulse" strokeWidth={3} />
                         <span className="text-[11px] font-black text-slate-950 uppercase tracking-widest italic">Ai Insights Active</span>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                        <ChevronRight size={24} />
                      </div>
                   </div>
                   <div className="absolute bottom-0 left-0 w-full h-1 bg-primary/10 group-hover:bg-primary group-hover:h-1.5 transition-all duration-500" />
                 </motion.div>
               ))}
              
              {radiologyPatients.length === 0 && (
                 <div className="col-span-full py-20 text-center bg-slate-50/30 rounded-[3rem] border border-dashed border-slate-100 min-h-[300px] flex flex-col items-center justify-center">
                    <HardDrive className="mx-auto text-slate-200 mb-4" size={48} />
                    <p className="text-[11px] font-black uppercase text-slate-300 tracking-[0.2em] italic">Antrean Radiologi Kosong</p>
                 </div>
              )}
           </div>
        </div>

        {/* AI diagnostic assistant sidebar */}
        <div className="space-y-8">
           <div className="bg-slate-900 p-10 rounded-[4rem] text-white relative overflow-hidden group shadow-2xl">
              <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity">
                 <Beaker size={120} />
              </div>
              <div className="relative z-10">
                 <h3 className="text-2xl font-black uppercase tracking-tighter italic mb-2">Asisten <span className="text-primary italic">Ai Mubaraq</span></h3>
                 <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-10">Pendukung Keputusan Diagnostik Radiologi</p>
                 
                 <div className="space-y-6">
                    <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:bg-white/10 transition-all cursor-pointer">
                       <p className="text-[9px] font-black text-primary uppercase tracking-widest mb-2 italic">Riset Kasus Mirip</p>
                       <p className="text-xs text-slate-300 leading-relaxed font-medium">Berdasarkan 1.2M data, kasus CT-Scan ST-001 memiliki kemiripan 94% dengan kasus Bronkopneumonia.</p>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:bg-white/10 transition-all cursor-pointer">
                       <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mb-2 italic">Automated Segmentation</p>
                       <p className="text-xs text-slate-300 leading-relaxed font-medium">Volume organ target berhasil dihitung secara otomatis untuk E-Report.</p>
                    </div>
                 </div>
                 
                 <button className="w-full mt-10 bg-primary py-6 rounded-3xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 hover:shadow-glow transition-all active:scale-95">
                    Generate Ai E-Expertise
                 </button>
              </div>
           </div>

           <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200/60 shadow-sm">
              <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-3">
                 <HardDrive size={16} /> Storage PACS Stats
              </h4>
              <div className="space-y-6">
                 <div>
                    <div className="flex justify-between items-end mb-2 px-1">
                       <p className="text-[10px] font-black text-slate-700 uppercase tracking-tighter italic">Lokal Server</p>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">85% Full</p>
                    </div>
                    <div className="h-2 w-full bg-slate-50 border border-slate-100 rounded-full p-0.5">
                       <div className="h-full w-[85%] bg-rose-500 rounded-full shadow-sm" />
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between items-end mb-2 px-1">
                       <p className="text-[10px] font-black text-slate-700 uppercase tracking-tighter italic">Ai Cloud Storage</p>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">12% Use</p>
                    </div>
                    <div className="h-2 w-full bg-slate-50 border border-slate-100 rounded-full p-0.5">
                       <div className="h-full w-[12%] bg-primary rounded-full shadow-sm" />
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <AnimatePresence>
         {selectedPatientId && selectedPatient && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md">
               <motion.div 
                  initial={{ opacity: 0, scale: 0.9, y: 40 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 40 }}
                  className="bg-white p-12 rounded-[5rem] border border-white shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto relative grid grid-cols-1 lg:grid-cols-2 gap-12"
               >
                  <button onClick={() => setSelectedPatientId(null)} className="absolute top-10 right-10 p-4 bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-all border border-slate-100 shadow-sm z-20"><X size={28}/></button>

                  <div className="space-y-10">
                     <div className="flex items-center gap-6 mb-8">
                        <div className="w-20 h-20 rounded-[2.5rem] bg-blue-50 border border-blue-100 flex items-center justify-center text-primary shadow-inner">
                           <FileSearch size={36} />
                        </div>
                        <div>
                           <h2 className="text-4xl font-black uppercase tracking-tighter text-slate-900 italic">Imaging <span className="text-primary italic uppercase text-3xl">Expertise</span></h2>
                           <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2 italic">Peninjau Hasil Diagnostik Imaging Digital</p>
                        </div>
                     </div>

                     <div className="bg-slate-900 rounded-[3.5rem] aspect-square relative overflow-hidden group shadow-inner border-[12px] border-slate-900">
                        <img 
                          src="https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=800" 
                          alt="X-Ray Scan" 
                          className="w-full h-full object-cover opacity-60 mix-blend-screen"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                           <div className="w-full h-0.5 bg-primary/40 animate-[scan_3s_infinite]" />
                        </div>
                        <div className="absolute bottom-6 left-6 right-6 flex justify-between">
                           <span className="text-[9px] font-black bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-lg border border-white/10 uppercase tracking-widest">DICOM View: Layer 42</span>
                           <span className="text-[9px] font-black bg-primary text-white px-3 py-1 rounded-lg uppercase tracking-widest">Ai Detected Area</span>
                        </div>
                     </div>

                     <div className="flex gap-4">
                        <button className="flex-1 bg-white border border-slate-200 py-6 rounded-3xl text-slate-400 hover:bg-slate-50 transition-all shadow-sm">
                           <Share2 className="mx-auto" size={24} />
                        </button>
                        <button className="flex-1 bg-white border border-slate-200 py-6 rounded-3xl text-slate-400 hover:bg-slate-50 transition-all shadow-sm">
                           <Printer className="mx-auto" size={24} />
                        </button>
                        <button 
                           onClick={handleSendResult}
                           className="flex-[4] bg-primary text-white py-6 rounded-3xl font-black uppercase tracking-widest text-xs shadow-2xl shadow-primary/30 hover:shadow-glow italic active:scale-95 transition-all"
                        >
                           Sahkan & Kirim Hasil ke Rekam Medis
                        </button>
                     </div>
                  </div>

                  <div className="space-y-10 pt-4">
                     <div className="p-10 rounded-[3.5rem] bg-slate-50 border border-slate-100">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 italic">Data Demografis Pasien</h4>
                        <div className="grid grid-cols-2 gap-8">
                           <div>
                              <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Nama Lengkap</p>
                              <p className="font-black text-sm text-slate-800 uppercase tracking-tighter">{selectedPatient.name}</p>
                           </div>
                           <div>
                              <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">ID Pemeriksaan</p>
                              <p className="font-black text-sm text-slate-800 uppercase tracking-tighter">{selectedPatient.id}</p>
                           </div>
                           <div>
                              <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Umur / JK</p>
                              <p className="font-black text-sm text-slate-800 uppercase tracking-tighter">{selectedPatient.dob} / {selectedPatient.gender}</p>
                           </div>
                           <div>
                              <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Status Penjamin</p>
                              <p className="font-black text-[11px] text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 inline-block uppercase tracking-widest">AKTIF</p>
                           </div>
                        </div>
                     </div>

                     <div className="space-y-4">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 italic">Expertise Radiologis</h4>
                        <textarea 
                           className="w-full h-48 bg-slate-50 border border-slate-100 rounded-[3rem] p-8 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-bold text-slate-600 text-sm leading-relaxed italic"
                           placeholder="Tuliskan hasil pembacaan radiologis di sini..."
                           value={expertise}
                           onChange={(e) => setExpertise(e.target.value)}
                        />
                     </div>

                     <div className="p-8 rounded-[3rem] bg-blue-50 border border-blue-100 flex items-center gap-6">
                        <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-blue-200 flex items-center justify-center text-primary shrink-0 shadow-sm">
                           <Activity size={32} />
                        </div>
                        <div>
                           <p className="font-black uppercase text-[10px] text-primary tracking-widest mb-1 italic">Rekomendasi Ai</p>
                           <p className="text-[11px] font-bold text-slate-500 uppercase tracking-tight leading-relaxed italic">Disarankan penelusuran lebih lanjut via Lab (D-Dimer) untuk mendeteksi potensi emboli paru secara dini.</p>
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

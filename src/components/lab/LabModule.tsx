import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Beaker, FlaskConical, TestTube, ClipboardList, Microchip, Microscope, ChevronRight, X, Activity, Droplets, Plus, Download, Printer } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAppStore } from '../../store/useAppStore';

export const LabModule = () => {
  const { patients, movePatient } = useAppStore();
  const [selectedSample, setSelectedSample] = useState<string | null>(null);

  const labPatients = patients.filter(p => p.stage === 'Penunjang');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2 uppercase italic tracking-tighter">Laboratorium & <span className="text-emerald-500 italic">Patologi Klinik</span></h1>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em]">Analisis Spesimen Otomatis & Validasi Hasil Digital Ai</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
           <button className="bg-white border border-slate-200 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-sm flex items-center justify-center gap-3 active:scale-95 transition-all text-slate-600 hover:bg-slate-50">
              <ClipboardList size={18} className="text-emerald-500" /> Print Barcode
           </button>
           <button 
             onClick={() => {
               const name = prompt('Cari Pasien (Nama/ID):');
               const patient = patients.find(p => p.name.toLowerCase().includes(name?.toLowerCase() || '') || p.id.toLowerCase().includes(name?.toLowerCase() || ''));
               if (patient) {
                 movePatient(patient.id, 'Penunjang', 'Laboratorium');
                 alert(`Pasien ${patient.name} dipindahkan ke Laboratorium untuk pengambilan sampel.`);
               } else {
                 alert('Pasien tidak ditemukan.');
               }
             }}
             className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-emerald-200 flex items-center justify-center gap-3 active:scale-95 transition-all hover:bg-emerald-500"
           >
              <Plus size={18} /> Registrasi Sampel Baru
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Samples Tracking */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[4rem] border border-slate-200/60 shadow-sm overflow-hidden">
           <div className="flex items-center justify-between mb-12 px-2 border-b border-slate-50 pb-8">
              <h3 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-4 text-slate-900 italic">
                <FlaskConical className="text-emerald-500 w-8 h-8" /> Tracking <span className="text-emerald-500 italic text-xl">Spesimen Aktif</span>
              </h3>
              <div className="flex items-center gap-3 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 shadow-inner">
                 <Droplets size={16} className="text-rose-500 animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{labPatients.length} Sampel Berjalan</span>
              </div>
           </div>

           <div className="space-y-4">
              {labPatients.length > 0 ? labPatients.map((sample) => (
                <div 
                  key={sample.id} 
                  onClick={() => setSelectedSample(sample.id)}
                  className="p-8 rounded-[3rem] bg-slate-50 border border-slate-100 flex items-center justify-between group hover:bg-white hover:border-emerald-500 hover:shadow-2xl transition-all duration-500 cursor-pointer shadow-sm"
                >
                   <div className="flex items-center gap-8">
                      <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-emerald-500 transition-all duration-500 shadow-inner group-hover:rotate-12">
                         <Microscope size={28} />
                      </div>
                      <div>
                         <h4 className="font-black text-xl text-slate-900 italic tracking-tighter uppercase">{sample.name}</h4>
                         <div className="flex items-center gap-3 mt-2">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-lg border border-slate-100 inline-block">{sample.id}</p>
                            <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest italic">{sample.poly}</p>
                         </div>
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-10">
                      <div className="text-right hidden sm:block">
                         <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1 italic">Status Analisis</p>
                         <p className={cn(
                           "text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border",
                           sample.status === 'Safe' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100 italic animate-pulse'
                         )}>{sample.status || 'Active'}</p>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-300 group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-sm group-hover:translate-x-2 transition-transform duration-500">
                         <ChevronRight size={24} />
                      </div>
                   </div>
                </div>
              )) : (
                <div className="text-center py-20 bg-slate-50/50 rounded-[3rem] border border-slate-100 border-dashed">
                  <Activity size={60} className="mx-auto mb-4 text-slate-200" />
                  <p className="text-xs font-black text-slate-300 uppercase tracking-widest italic">Tidak ada spesimen dalam antrean lab</p>
                </div>
              )}
           </div>
        </div>

        {/* Lab Insights & Equipment Sidebar */}
        <div className="space-y-8">
           <div className="bg-slate-900 p-10 rounded-[4rem] text-white relative overflow-hidden group shadow-2xl">
              <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity">
                 <Microchip size={120} />
              </div>
              <div className="relative z-10">
                 <h3 className="text-2xl font-black uppercase tracking-tighter italic mb-2">Automated <span className="text-emerald-400 italic">Analysis</span></h3>
                 <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-10">Sistem Validasi Ai Mubaraq 2.0</p>
                 
                 <div className="space-y-6">
                    <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:bg-white/10 transition-all cursor-pointer group/item">
                       <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mb-2 italic">Ref. Range Detection</p>
                       <p className="text-xs text-slate-300 leading-relaxed font-medium">Ai mendeteksi 3 parameter di luar batas normal. Notifikasi dikirim ke DPJP.</p>
                       <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-400 w-[75%]" />
                       </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:bg-white/10 transition-all cursor-pointer group/item text-rose-300">
                       <p className="text-[9px] font-black text-rose-400 uppercase tracking-widest mb-2 italic">Critical Value Alert</p>
                       <p className="text-xs leading-relaxed font-medium">Hemoglobin &lt; 7.0 g/dL. Protokol Transfusi Disarankan.</p>
                    </div>
                 </div>
                 
                 <button className="w-full mt-10 bg-emerald-600 py-6 rounded-3xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-emerald-900/20 hover:bg-emerald-500 transition-all active:scale-95 italic">
                    Push Data LIS to HIS
                 </button>
              </div>
           </div>

           <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200/60 shadow-sm group hover:shadow-xl transition-all duration-500">
              <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-3">
                 <Beaker size={16} className="text-emerald-500" /> Alat Analiser Status
              </h4>
              <div className="space-y-8">
                 {[
                   { name: 'Sysmex XN-1000', status: 'Ready', count: '1240/1500 Cycles' },
                   { name: 'Cobas e 411', status: 'Maintenance', count: '98% Reagent' }
                 ].map((eq, i) => (
                    <div key={i} className="flex flex-col gap-3">
                       <div className="flex justify-between items-end px-1">
                          <p className="font-black text-[11px] tracking-tight text-slate-700 uppercase italic">{eq.name}</p>
                          <p className={cn("text-[9px] font-black uppercase tracking-widest", eq.status === 'Ready' ? 'text-emerald-500' : 'text-amber-500')}>{eq.status}</p>
                       </div>
                       <div className="h-1.5 w-full bg-slate-50 border border-slate-100 rounded-full">
                          <div className={cn("h-full rounded-full transition-all duration-1000", eq.status === 'Ready' ? 'bg-emerald-500 w-[82%]' : 'bg-amber-500 w-full animate-pulse')} />
                       </div>
                       <p className="text-[9px] font-black text-slate-300 uppercase italic px-1">{eq.count}</p>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      <AnimatePresence>
         {selectedSample && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md">
               <motion.div 
                  initial={{ opacity: 0, scale: 0.9, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 50 }}
                  className="bg-white p-12 rounded-[5rem] border border-white shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative"
               >
                  <button onClick={() => setSelectedSample(null)} className="absolute top-10 right-10 p-4 bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-all border border-slate-100 shadow-sm z-20"><X size={28}/></button>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                     <div className="space-y-10">
                        <div className="flex items-center gap-6">
                           <div className="w-20 h-20 rounded-[2.5rem] bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 shadow-inner">
                              <TestTube size={36} />
                           </div>
                           <div>
                              <h2 className="text-4xl font-black uppercase tracking-tighter text-slate-900 italic">Hasil <span className="text-emerald-500 italic uppercase text-3xl">Laboratorium</span></h2>
                              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2 italic">Tinjauan Detail Pemeriksaan Spesimen</p>
                           </div>
                        </div>

                        <div className="bg-slate-50 p-10 rounded-[4rem] border border-slate-100 space-y-8">
                           <div className="space-y-4">
                              <div className="flex justify-between items-center text-[11px] font-black text-slate-400 uppercase tracking-widest px-2">
                                 <span>Parameter Tes</span>
                                 <span>Hasil (Satuan)</span>
                                 <span>Nilai Rujukan</span>
                              </div>
                              <div className="space-y-2">
                                 {[
                                   { name: 'Hemoglobin', value: '14.2', unit: 'g/dL', range: '13.5 - 17.5', status: 'Normal' },
                                   { name: 'Leukosit', value: '11.500', unit: '/uL', range: '4.000 - 10.000', status: 'High' },
                                   { name: 'Trombosit', value: '250.000', unit: '/uL', range: '150k - 450k', status: 'Normal' },
                                   { name: 'Hematokrit', value: '42', unit: '%', range: '40 - 52', status: 'Normal' },
                                 ].map((item, i) => (
                                    <div key={i} className="flex justify-between items-center bg-white p-5 rounded-2xl border border-slate-100 shadow-sm group hover:border-emerald-500 transition-all">
                                       <span className="text-xs font-black text-slate-800 uppercase tracking-tighter italic">{item.name}</span>
                                       <span className={cn("text-xs font-black", item.status === 'High' ? 'text-rose-500' : 'text-slate-900')}>{item.value} <span className="text-[9px] text-slate-400 font-normal">{item.unit}</span></span>
                                       <span className="text-[10px] font-bold text-slate-400 italic">{item.range}</span>
                                    </div>
                                 ))}
                              </div>
                           </div>
                        </div>

                        <div className="flex gap-4">
                           <button className="flex-1 bg-white border border-slate-200 py-6 rounded-3xl text-slate-400 hover:bg-slate-50 transition-all shadow-sm">
                              <Download className="mx-auto" size={24} />
                           </button>
                           <button className="flex-1 bg-white border border-slate-200 py-6 rounded-3xl text-slate-400 hover:bg-slate-50 transition-all shadow-sm">
                              <Printer className="mx-auto" size={24} />
                           </button>
                           <button 
                             onClick={() => {
                               if (selectedSample) {
                                 movePatient(selectedSample, 'Farmasi', 'Apotek');
                                 setSelectedSample(null);
                                 alert('Hasil divalidasi. Pasien dipindahkan ke Farmasi.');
                               }
                             }}
                             className="flex-[4] bg-emerald-600 text-white py-6 rounded-3xl font-black uppercase tracking-widest text-xs shadow-2xl shadow-emerald-500/20 hover:shadow-glow italic active:scale-95 transition-all"
                           >
                              Validasi & Rilis Hasil Resmi
                           </button>
                        </div>
                     </div>

                     <div className="space-y-10">
                        <div className="bg-slate-900 p-10 rounded-[4rem] text-white relative overflow-hidden group">
                           <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform">
                              <Activity size={100} />
                           </div>
                           <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] mb-6 italic">Interpretasi Klinik (AI-Bridge)</h4>
                           <p className="text-sm font-bold text-slate-300 leading-relaxed italic uppercase tracking-tight mb-8">
                              Terdapat peningkatan Leukosit (Leukositosis) yang signifikan. Dikombinasikan dengan data klinis pasien, hal ini menunjukkan adanya tanda-tanda inflamasi atau infeksi bakteri akut.
                           </p>
                           <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-5 rounded-2xl">
                              <Droplets size={20} className="text-rose-500" />
                              <p className="text-[10px] font-black uppercase tracking-widest">Saran: Periksa kultur mikroorganisme untuk akurasi antibiotik.</p>
                           </div>
                        </div>

                        <div className="p-8 rounded-[3.5rem] bg-slate-50 border border-slate-100 italic">
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-6">Catatan Analis Laboratorium</p>
                           <textarea 
                              className="w-full h-40 bg-white border border-slate-200 rounded-[2.5rem] p-8 outline-none focus:ring-2 ring-emerald-500/20 transition-all font-bold text-slate-600 text-sm italic"
                              placeholder="Komentar tambahan..."
                              defaultValue="Spesimen tidak lisis, kualitas sampel optimal untuk pengujian hematologi."
                           />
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

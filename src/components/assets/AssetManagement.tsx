import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Cog, ShieldAlert, History, X, Plus } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../lib/utils';

export const AssetManagement = () => {
  const { assets, addAsset } = useAppStore();
  const [isAdding, setIsAdding] = useState(false);
  const [newAsset, setNewAsset] = useState({ name: '', sn: '', loc: '', cond: 'Normal', status: 'Ready' });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAsset.name || !newAsset.sn) return;
    addAsset(newAsset);
    setIsAdding(false);
    setNewAsset({ name: '', sn: '', loc: '', cond: 'Normal', status: 'Ready' });
    alert("Aset berhasil didaftarkan secara otonom!");
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2 uppercase italic tracking-tighter">Manajemen <span className="text-primary italic text-3xl">Aset & Alkes</span></h1>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em]">Monitoring Alat Kesehatan, Kalibrasi & Stok Inventaris Rumah Sakit</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-primary text-white border border-primary/10 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all hover:bg-primary/90"
        >
          <Plus size={20} /> Tambah Aset Baru
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-10 rounded-[4rem] border border-slate-200/60 shadow-sm relative overflow-hidden">
           <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
              <Package size={150} />
           </div>
           
           <div className="flex items-center justify-between mb-12 px-2 relative z-10">
              <h3 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-4 text-slate-900 italic">
                <Package className="text-primary w-8 h-8" /> Inventaris <span className="text-primary italic text-xl">UTAMA</span>
              </h3>
              <div className="flex gap-2">
                 {['Medis', 'Non-Medis', 'Teknik'].map(t => (
                    <span key={t} className="text-[9px] font-black px-4 py-1.5 bg-slate-50 text-slate-400 rounded-full border border-slate-100 uppercase tracking-widest hover:border-primary transition-all cursor-pointer">{t}</span>
                 ))}
              </div>
           </div>

           <div className="overflow-x-auto relative z-10">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] uppercase text-slate-400 font-black tracking-widest italic h-16">
                    <th className="px-6 underline decoration-primary decoration-4 underline-offset-8">Nama Alat</th>
                    <th>Serial No.</th>
                    <th>Lokasi</th>
                    <th>Kondisi</th>
                    <th className="text-right pr-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {assets.map((asset, i) => (
                    <tr key={i} className="hover:bg-slate-50/80 transition-all group duration-500">
                      <td className="py-7 px-6 font-black text-slate-800 uppercase italic tracking-tighter text-sm">{asset.name}</td>
                      <td className="py-7 font-mono text-[10px] text-slate-400">{asset.sn}</td>
                      <td className="py-7 text-[10px] font-black uppercase text-slate-500 tracking-widest italic">{asset.loc}</td>
                      <td className="py-7 text-[10px] font-black uppercase text-slate-400 tracking-widest italic">{asset.cond}</td>
                      <td className="py-7 text-right pr-6">
                        <span className={cn(
                          "px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border shadow-sm",
                          asset.status === 'Ready' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                          asset.status === 'Warning' ? 'bg-amber-50 text-amber-600 border-amber-100 italic' :
                          'bg-rose-50 text-rose-600 border-rose-100 animate-pulse'
                        )}>{asset.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
           </div>
        </div>

        <div className="space-y-8">
           <div className="bg-slate-900 p-10 rounded-[4rem] text-white relative overflow-hidden group shadow-2xl">
              <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:rotate-12 transition-transform">
                 <ShieldAlert size={120} />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tighter italic mb-4">Urgensi <span className="text-rose-400 italic">Kalibrasi</span></h3>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-10 italic">Peringatan Maintenance Preventif</p>
              
              <div className="space-y-4 relative z-10">
                 {[
                   { name: 'USG Philips X3', date: '20 MEI 2024', unit: 'POLI ANAK' },
                   { name: 'Ventilator V60', date: '25 MEI 2024', unit: 'ICU-B' },
                 ].map((item, i) => (
                    <div key={i} className="p-6 rounded-[2.5rem] bg-white/5 border border-white/10 flex items-center gap-6 hover:bg-white/10 transition-all cursor-pointer group/item">
                       <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-500 flex items-center justify-center font-black text-xl italic group-hover/item:scale-110 transition-transform shadow-lg shadow-rose-900/20">!</div>
                       <div>
                          <p className="text-sm font-black uppercase italic tracking-tighter group-hover/item:text-rose-400 transition-colors">{item.name}</p>
                          <p className="text-[9px] text-slate-500 uppercase tracking-widest font-black mt-1 italic">{item.unit} • DEADLINE: {item.date}</p>
                       </div>
                    </div>
                 ))}
              </div>
              
              <button className="w-full mt-10 bg-primary py-6 rounded-3xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 hover:shadow-glow transition-all active:scale-95 italic">
                 Jadwalkan Teknisi
              </button>
           </div>

           <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200/60 shadow-sm relative overflow-hidden">
              <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-8 flex items-center gap-3 italic">
                 <History size={16} className="text-primary" /> Log Pemeliharaan
              </h4>
              <div className="space-y-3 relative z-10">
                 {[
                   { t: '10/05', task: 'Service Ventilator', m: 'Eng. Budi' },
                   { t: '08/05', task: 'Kalibrasi EKG', m: 'PT. Alkesindo' },
                   { t: '05/05', task: 'Ganti Filter HEPA', m: 'Teknik RS' },
                 ].map((log, i) => (
                    <div key={i} className="text-[10px] py-4 flex items-center justify-between border-b border-slate-50 hover:bg-slate-50/50 px-2 rounded-xl transition-all">
                       <span className="font-mono text-slate-400">{log.t}</span>
                       <span className="font-black uppercase text-primary italic tracking-tight">{log.task}</span>
                       <span className="text-slate-400 font-bold uppercase text-[9px]">{log.m}</span>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md">
             <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 40 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 40 }}
               className="bg-white p-12 rounded-[5rem] border border-white shadow-2xl w-full max-w-xl relative overflow-hidden"
             >
                <button onClick={() => setIsAdding(false)} className="absolute top-10 right-10 p-4 bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-all border border-slate-100 shadow-sm z-20"><X size={28}/></button>

                <div className="mb-12 border-b border-slate-50 pb-8">
                   <h2 className="text-4xl font-black uppercase tracking-tighter text-slate-900 italic">Registrasi <span className="text-primary italic">Aset Baru</span></h2>
                   <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2 italic">Input Database Inventaris Otonom Ai</p>
                </div>
                
                <form onSubmit={handleAdd} className="space-y-8 italic">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest block mb-1">Nama Alat Medis / Non-Medis</label>
                      <input 
                        required
                        value={newAsset.name}
                        onChange={e => setNewAsset({...newAsset, name: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px] placeholder:text-slate-200"
                        placeholder="MIS: MRI 3 TESLA"
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest block mb-1">Nomor Seri (Unique Identifier)</label>
                      <input 
                        required
                        value={newAsset.sn}
                        onChange={e => setNewAsset({...newAsset, sn: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px] font-mono placeholder:text-slate-200"
                        placeholder="SN-XXXX-YYYY"
                      />
                   </div>
                   <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                         <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest block mb-1">Lokasi Penempatan</label>
                         <input 
                           required
                           value={newAsset.loc}
                           onChange={e => setNewAsset({...newAsset, loc: e.target.value})}
                           className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px] placeholder:text-slate-200"
                           placeholder="MIS: RAD-01"
                         />
                      </div>
                      <div className="space-y-3">
                         <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest block mb-1">Kondisi Awal</label>
                         <select 
                           value={newAsset.status}
                           onChange={e => setNewAsset({...newAsset, status: e.target.value as any})}
                           className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px]"
                         >
                           <option>Ready</option>
                           <option>Warning</option>
                           <option>Service</option>
                         </select>
                      </div>
                   </div>
                   <button className="w-full bg-slate-900 text-white py-8 rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-slate-900/20 mt-8 hover:bg-primary transition-all active:scale-95 italic flex items-center justify-center gap-4">
                      <Plus size={20} /> Simpan Data Inventaris
                   </button>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

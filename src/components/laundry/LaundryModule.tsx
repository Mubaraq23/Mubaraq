import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind, Waves, CheckCircle, AlertCircle, Plus, X, Package, Activity } from 'lucide-react';
import { cn } from '../../lib/utils';

export const LaundryModule = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newBatch, setNewBatch] = useState({ unit: '', items: '', weight: '' });
  const [logs, setLogs] = useState([
    { unit: 'Ruang ICU', items: '20 Seprai, 10 Selimut', status: 'Selesai', color: 'text-emerald-500' },
    { unit: 'Poli Anak', items: '15 Handuk, 5 Baju Pasien', status: 'Pending', color: 'text-amber-500' },
    { unit: 'OK-01', items: '10 Jas Operasi (Steril)', status: 'Proses', color: 'text-primary' },
  ]);

  const handleAddBatch = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry = {
      unit: newBatch.unit,
      items: `${newBatch.items} (${newBatch.weight}kg)`,
      status: 'Pending',
      color: 'text-amber-500'
    };
    setLogs([newEntry, ...logs]);
    setIsModalOpen(false);
    setNewBatch({ unit: '', items: '', weight: '' });
    alert("Batch laundry baru ditambahkan ke antrean.");
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2 uppercase italic tracking-tighter">Linen & <span className="text-primary italic">Laundry Hub</span></h1>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em]">Manajemen Sterilisasi Kain & Logistik Linen Terpusat</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all hover:shadow-glow"
        >
          <Plus size={20} /> Tambah Batch Laundry
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Kotor (Input)', count: logs.filter(l => l.status === 'Pending').length.toString(), color: 'text-rose-500', bg: 'bg-rose-50' },
          { label: 'Sedang Dicuci', count: '12', color: 'text-primary', bg: 'bg-blue-50' },
          { label: 'Sedang Disetrika', count: '28', color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Siap Distribusi', count: '120', color: 'text-emerald-500', bg: 'bg-emerald-50' },
        ].map((s, i) => (
          <div key={i} className={cn("p-8 rounded-[2.5rem] border border-slate-100 text-center shadow-sm hover:shadow-md transition-all", s.bg)}>
            <p className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] mb-3 italic">{s.label}</p>
            <p className={cn("text-4xl font-black tracking-tighter font-mono", s.color)}>{s.count}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-10 rounded-[4rem] border border-slate-200/60 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 p-10 opacity-5">
           <Waves size={120} />
        </div>
        <h3 className="text-2xl font-black mb-12 uppercase tracking-tighter flex items-center gap-4 text-slate-900 italic relative z-10 px-2">
          <Wind className="text-primary w-8 h-8" /> Log <span className="text-primary italic">Sirkulasi Linen</span>
        </h3>
        <div className="space-y-4 relative z-10">
           {logs.map((log, i) => (
             <div key={i} className="flex items-center justify-between p-7 rounded-[3rem] bg-slate-50 border border-slate-100 hover:bg-white hover:border-primary hover:shadow-xl transition-all duration-500 group">
                <div className="flex items-center gap-6">
                   <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-primary transition-all duration-500 shadow-inner group-hover:rotate-12">
                      <Package size={28} />
                   </div>
                   <div>
                      <p className="font-black uppercase text-slate-900 italic tracking-tighter text-lg">{log.unit}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 bg-white px-3 py-1 rounded-lg border border-slate-100 inline-block">{log.items}</p>
                   </div>
                </div>
                <div className={cn("text-[9px] font-black uppercase tracking-[0.2em] px-5 py-2 rounded-full border bg-white shadow-sm", log.color)}>
                   {log.status === 'Proses' && <Activity size={10} className="inline mr-2 animate-pulse" />}
                   {log.status}
                </div>
             </div>
           ))}
        </div>
      </div>

      <AnimatePresence>
         {isModalOpen && (
           <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 40 }}
                className="bg-white p-12 rounded-[5rem] border border-white shadow-2xl w-full max-w-xl relative overflow-hidden"
              >
                  <button onClick={() => setIsModalOpen(false)} className="absolute top-10 right-10 p-4 bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-all border border-slate-100 shadow-sm z-20"><X size={28}/></button>

                 <div className="mb-12 border-b border-slate-50 pb-8">
                    <h3 className="text-4xl font-black uppercase tracking-tighter text-slate-900 italic">Input <span className="text-primary italic">Batch Baru</span></h3>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2 italic">Pencatatan Linen Kotor Masuk</p>
                 </div>
                 <form onSubmit={handleAddBatch} className="space-y-8 italic">
                    <div className="space-y-3">
                       <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest block mb-1">Unit Pengirim / Bangsal</label>
                       <select 
                         required
                         value={newBatch.unit}
                         onChange={e => setNewBatch({...newBatch, unit: e.target.value})}
                         className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px]"
                       >
                          <option value="">-- PILIH UNIT --</option>
                          <option>ICU ROOM 1</option>
                          <option>UNIT BEDAH (OK)</option>
                          <option>BANGSAL ANGGREK</option>
                          <option>POLI ANAK</option>
                       </select>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest block mb-1">Jenis Item</label>
                          <input 
                            required
                            placeholder="E.G. SEPRAI"
                            value={newBatch.items}
                            onChange={e => setNewBatch({...newBatch, items: e.target.value})}
                            className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px] placeholder:text-slate-300"
                          />
                       </div>
                       <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest block mb-1">Berat Total (KG)</label>
                          <input 
                            type="number"
                            required
                            placeholder="0"
                            value={newBatch.weight}
                            onChange={e => setNewBatch({...newBatch, weight: e.target.value})}
                            className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px] placeholder:text-slate-300"
                          />
                       </div>
                    </div>
                    <button className="w-full bg-slate-900 text-white py-8 rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-slate-900/20 mt-8 hover:bg-primary transition-all active:scale-95 italic">
                       Konfirmasi & Masukkan Antrean
                    </button>
                 </form>
              </motion.div>
           </div>
         )}
      </AnimatePresence>
    </div>
  );
};

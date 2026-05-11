import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bed, User, Activity, Clock, Calendar, Heart, Thermometer, Droplets, ChevronRight, Search, LayoutGrid, List, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAppStore } from '../../store/useAppStore';

export const InpatientModule = () => {
  const { inpatient, wards, updateInpatientRecord, addWard, deleteWard } = useAppStore();
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [isWardModalOpen, setIsWardModalOpen] = React.useState(false);
  const [newWard, setNewWard] = React.useState({ name: '', capacity: 10, type: 'General' });

  const handleAddWard = (e: React.FormEvent) => {
    e.preventDefault();
    if (newWard.name) {
      addWard({
        id: `W-${Date.now()}`,
        name: newWard.name,
        capacity: Number(newWard.capacity),
        occupied: 0,
        type: newWard.type as any
      });
      setIsWardModalOpen(false);
      setNewWard({ name: '', capacity: 10, type: 'General' });
    }
  };

  const filteredRecords = inpatient.filter(r => 
    (r.patientName || '').toLowerCase().includes((searchTerm || '').toLowerCase()) || 
    (r.bedNumber || '').toLowerCase().includes((searchTerm || '').toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2 uppercase italic tracking-tighter">Manajemen <span className="text-primary italic">Rawat Inap</span></h1>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">Monitoring Pasien Opname & Kapasitas Bangsal Real-time</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
           <button 
             onClick={() => window.location.reload()}
             className="bg-white border border-slate-200 px-8 py-4 rounded-2xl flex items-center justify-center gap-3 active:scale-95 transition-all text-xs font-black uppercase tracking-widest w-full sm:w-auto text-slate-600 hover:bg-slate-50 shadow-sm"
           >
              <Clock size={16} className="text-primary" /> Refresh System
           </button>
           <button 
             onClick={() => setIsWardModalOpen(true)}
             className="bg-white border border-slate-200 px-8 py-4 rounded-2xl flex items-center justify-center gap-3 active:scale-95 transition-all text-xs font-black uppercase tracking-widest w-full sm:w-auto text-slate-700 hover:bg-slate-50 shadow-sm"
           >
              <Bed size={18} className="text-primary" /> Kelola Bangsal
           </button>
           <button className="bg-primary text-white px-8 py-4 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-primary/20 group active:scale-95 transition-all w-full sm:w-auto">
              <LayoutGrid size={18} />
              <span className="font-black text-xs uppercase tracking-widest">Registrasi Inap Manual</span>
           </button>
        </div>
      </div>

      {/* Ward Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {wards.map((ward) => (
          <div key={ward.id} className="bg-white p-8 rounded-[3rem] border border-slate-200/60 relative overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-500">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-700">
              <Bed size={120} />
            </div>
            <div className="relative z-10">
              <span className={cn(
                "text-[9px] font-black uppercase px-4 py-1.5 rounded-full mb-4 inline-block tracking-widest",
                ward.type === 'VIP' ? "bg-amber-50 text-amber-600 border border-amber-100" : "bg-blue-50 text-primary border border-blue-100"
              )}>
                {ward.type} WARD
              </span>
              <h3 className="text-2xl font-black uppercase text-slate-900 mb-6 tracking-tighter italic">{ward.name}</h3>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase text-slate-400 mb-1 tracking-widest">Kapasitas Bed</p>
                  <p className="text-3xl font-black text-slate-900 tracking-tighter">{ward.occupied} / {ward.capacity}</p>
                </div>
                <div className="flex flex-col items-end gap-2 w-32">
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{Math.round((ward.occupied/ward.capacity)*100)}% Occupancy</span>
                   <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-0.5">
                    <div 
                      className={cn("h-full rounded-full transition-all duration-1000", ward.occupied/ward.capacity > 0.8 ? "bg-rose-500" : "bg-primary")} 
                      style={{ width: `${(ward.occupied / ward.capacity) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Control Bar */}
      <div className="bg-white p-5 rounded-[2rem] border border-slate-200/60 flex flex-col md:flex-row gap-4 items-center shadow-sm relative overflow-hidden">
        <div className="flex-1 relative w-full">
           <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
           <input 
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             placeholder="Cari pasien atau nomor bed..."
             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-14 pr-6 text-xs outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black uppercase tracking-widest text-slate-700"
           />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <select className="flex-1 md:w-64 bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-[10px] font-black uppercase tracking-widest outline-none focus:ring-2 ring-primary/20 appearance-none text-slate-600">
              <option>Semua Bangsal</option>
              {wards.map(w => <option key={w.id}>{w.name}</option>)}
           </select>
           <div className="flex bg-slate-50 p-1 rounded-2xl border border-slate-100">
              <button 
                onClick={() => setViewMode('grid')}
                className={cn("p-3 rounded-xl transition-all", viewMode === 'grid' ? "bg-white text-primary shadow-sm" : "text-slate-400 hover:text-slate-600")}
              >
                 <LayoutGrid size={18} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={cn("p-3 rounded-xl transition-all", viewMode === 'list' ? "bg-white text-primary shadow-sm" : "text-slate-400 hover:text-slate-600")}
              >
                 <List size={18} />
              </button>
           </div>
        </div>
      </div>

      {/* Patient Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12">
        {filteredRecords.length > 0 ? (
          filteredRecords.map((record) => (
            <motion.div 
              key={record.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-8 rounded-[3.5rem] border border-slate-200/60 group cursor-pointer hover:shadow-2xl transition-all overflow-hidden relative shadow-sm"
            >
              {/* Vital Monitor Strip */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-slate-50 overflow-hidden">
                 <motion.div 
                   animate={{ x: ['100%', '-100%'] }}
                   transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                   className="h-full w-24 bg-primary shadow-glow"
                 />
              </div>

              <div className="flex justify-between items-start mb-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                   <User size={28} />
                </div>
                <div className="text-right">
                   <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-1">Room / Bed</span>
                   <span className="text-2xl font-black text-slate-900 tracking-tighter">{record.bedNumber}</span>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors leading-tight uppercase tracking-tighter italic">{record.patientName}</h4>
                <div className="flex items-center gap-3 mt-2">
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">{record.id}</span>
                   <span className="text-[10px] font-black text-primary uppercase bg-primary/5 px-3 py-1 rounded-lg border border-primary/10">{record.wardId}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-8">
                 {[
                   { icon: Heart, val: record.vitals?.hr, unit: 'BPM', color: 'text-rose-600', bg: 'bg-rose-50' },
                   { icon: Activity, val: record.vitals?.bp, unit: 'MMHG', color: 'text-primary', bg: 'bg-blue-50' },
                   { icon: Droplets, val: record.vitals?.spo2, unit: '%', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                   { icon: Thermometer, val: record.vitals?.temp, unit: '°C', color: 'text-amber-600', bg: 'bg-amber-50' },
                 ].map((v, i) => (
                   <div key={i} className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 hover:bg-white transition-colors duration-300">
                      <div className="flex items-center gap-2 mb-2">
                         <v.icon size={14} className={v.color} />
                         <span className="text-[9px] font-black text-slate-400 uppercase">{v.unit}</span>
                      </div>
                      <span className="text-lg font-black text-slate-900 tracking-tighter">{v.val}</span>
                   </div>
                 ))}
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                 <div className="flex flex-col">
                    <span className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] mb-1">Admission Date</span>
                    <span className="text-xs font-black text-slate-600">{new Date(record.admissionDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                 </div>
                 <button className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <ChevronRight size={20} />
                 </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-32 text-center bg-white rounded-[4rem] border border-slate-200/60 shadow-sm">
             <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-slate-100">
                <Bed size={48} className="text-slate-300" />
             </div>
             <h3 className="text-2xl font-black uppercase text-slate-900 italic tracking-tighter mb-2">Belum Ada <span className="text-primary">Pasien Opname</span></h3>
             <p className="text-xs text-slate-400 font-black uppercase tracking-widest max-w-md mx-auto leading-relaxed">Gunakan modul UGD atau Poliklinik untuk merujuk pasien ke unit rawat inap secara sistematis.</p>
          </div>
        )}
      </div>
      {/* Ward Management Modal */}
      <AnimatePresence>
        {isWardModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white p-10 rounded-[3rem] border border-slate-200/60 w-full max-w-lg shadow-2xl relative"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-black uppercase text-slate-900 italic tracking-tighter">
                   Tambah <span className="text-primary italic">Bangsal Perawatan</span>
                </h3>
                <button onClick={() => setIsWardModalOpen(false)} className="p-3 bg-slate-50 text-slate-400 hover:text-rose-500 rounded-xl transition-all">
                  <X size={20}/>
                </button>
              </div>

              <form onSubmit={handleAddWard} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Nama Bangsal</label>
                  <input required value={newWard.name} onChange={e => setNewWard({...newWard, name: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700" placeholder="Mis: Bangsal Melati" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Kapasitas Bed</label>
                    <input type="number" required value={newWard.capacity} onChange={e => setNewWard({...newWard, capacity: Number(e.target.value)})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Tipe</label>
                    <select value={newWard.type} onChange={e => setNewWard({...newWard, type: e.target.value as any})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700">
                      <option value="General">Umum</option>
                      <option value="VIP">VIP</option>
                      <option value="Isolation">Isolasi</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="w-full bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/20 hover:shadow-glow transition-all">
                  Daftarkan Bangsal
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

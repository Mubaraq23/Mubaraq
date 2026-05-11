import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  User, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  X, 
  BrainCircuit, 
  ChevronRight,
  LayoutList,
  Table as TableIcon,
  Filter,
  Search,
  UserCheck,
  UserX,
  UserMinus
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAppStore } from '../../store/useAppStore';

export const StaffSchedule = () => {
  const { shifts, addShift, updateShiftStatus, deleteShift, updateShift } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'list' | 'calendar'>('calendar');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingShift, setEditingShift] = useState<any | null>(null);

  const [newShift, setNewShift] = useState<{
    name: string,
    role: string,
    unit: string,
    shift: 'Pagi' | 'Siang' | 'Malam' | 'Lembur',
    dayIdx: number
  }>({ 
    name: '', 
    role: 'DOKTER', 
    unit: 'POLI UMUM', 
    shift: 'Pagi',
    dayIdx: 0
  });

  const handleEditShift = (shift: any) => {
    setEditingShift(shift);
    setNewShift({
      name: shift.name,
      role: shift.role,
      unit: shift.unit,
      shift: shift.shift,
      dayIdx: shift.dayIdx || 0
    });
    setIsModalOpen(true);
  };

  const filteredShifts = shifts.filter(s => {
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    const matchesSearch = (s.name || '').toLowerCase().includes((searchTerm || '').toLowerCase()) || 
                         (s.role || '').toLowerCase().includes((searchTerm || '').toLowerCase()) ||
                         (s.unit || '').toLowerCase().includes((searchTerm || '').toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleAddShift = (e: React.FormEvent) => {
    e.preventDefault();
    const shiftEntry = {
      ...(editingShift ? { id: editingShift.id } : {}),
      ...newShift,
      time: newShift.shift === 'Pagi' ? '08:00 - 14:00' : 
            newShift.shift === 'Siang' ? '14:00 - 20:00' : 
            newShift.shift === 'Malam' ? '20:00 - 08:00' : 'Flexible',
      status: editingShift ? editingShift.status : 'Standby'
    };
    addShift(shiftEntry);
    setIsModalOpen(false);
    setEditingShift(null);
    setNewShift({ name: '', role: 'DOKTER', unit: 'POLI UMUM', shift: 'Pagi', dayIdx: 0 });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'On Duty': return <UserCheck size={14} className="text-emerald-500" />;
      case 'Incoming': return <Clock size={14} className="text-amber-500" />;
      case 'Standby': return <UserMinus size={14} className="text-blue-500" />;
      case 'Off Duty': return <UserX size={14} className="text-slate-400" />;
      default: return null;
    }
  };

  const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2 uppercase italic tracking-tighter">Penjadwalan & <span className="text-primary italic">Shift Kerja</span></h1>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em]">Sistem Manajemen Sumber Daya Manusia Kesehatan (HRH) Pintar</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-white p-1 rounded-2xl border border-slate-200 flex shadow-sm">
            <button 
              onClick={() => setViewMode('calendar')}
              className={cn(
                "p-3 rounded-xl transition-all",
                viewMode === 'calendar' ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-400 hover:text-slate-600"
              )}
            >
              <Calendar size={18} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={cn(
                "p-3 rounded-xl transition-all",
                viewMode === 'list' ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-400 hover:text-slate-600"
              )}
            >
              <LayoutList size={18} />
            </button>
          </div>
          <button 
             onClick={() => window.location.reload()}
             className="bg-white border border-slate-200 px-8 py-4 rounded-2xl flex items-center justify-center gap-3 active:scale-95 transition-all text-xs font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 shadow-sm"
           >
              <Clock size={16} className="text-primary" /> Refresh
           </button>
           <button 
             onClick={() => setIsModalOpen(true)}
             className="bg-primary text-white border border-primary/10 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all hover:bg-primary/90"
           >
             <Plus size={20} /> Tambah Jadwal Shift
           </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20}/>
          <input 
            type="text"
            placeholder="Cari nama staf, peran, atau unit..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white pl-16 pr-8 py-5 rounded-[2rem] border border-slate-200 outline-none focus:ring-4 ring-primary/10 transition-all font-bold text-slate-700 placeholder:text-slate-300 shadow-sm"
          />
        </div>
        <div className="flex items-center gap-2 p-2 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
          {['All', 'On Duty', 'Standby', 'Incoming', 'Off Duty'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={cn(
                "px-6 py-3 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all",
                statusFilter === status 
                  ? "bg-slate-900 text-white shadow-lg" 
                  : "text-slate-500 hover:bg-slate-50"
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
         {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((day, i) => (
           <div key={i} className={cn(
             "p-6 rounded-[2rem] border transition-all text-center group cursor-pointer",
             i === 0 ? "bg-primary border-primary shadow-xl shadow-primary/20" : "bg-white border-slate-100 hover:border-primary/30 shadow-sm"
           )}>
              <p className={cn("text-[9px] font-black uppercase tracking-widest mb-1 italic", i === 0 ? "text-white/60" : "text-slate-400")}>Day {i+1}</p>
              <h3 className={cn("text-xl font-black italic tracking-tighter uppercase", i === 0 ? "text-white" : "text-slate-900")}>{day}</h3>
           </div>
         ))}
      </div>

      {viewMode === 'calendar' ? (
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {days.map((day, dIdx) => (
            <div key={day} className="space-y-4">
              <div className="bg-slate-900 p-4 rounded-2xl text-center shadow-lg">
                <p className="text-[10px] font-black uppercase text-primary tracking-widest italic">{day}</p>
              </div>
              <div className="space-y-3">
                 {filteredShifts.filter((s) => (s.dayIdx === dIdx)).map(s => (
                   <div key={s.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm group hover:border-primary transition-all">
                      <p className="text-[10px] font-black uppercase italic tracking-tighter text-slate-400 mb-1">{s.shift}</p>
                      <p className="font-black text-xs uppercase italic tracking-tighter text-slate-800 line-clamp-1">{s.name}</p>
                      <div className="flex items-center justify-between mt-3">
                         <div className={cn("w-2 h-2 rounded-full", s.status === 'On Duty' ? 'bg-emerald-500' : 'bg-slate-300')} />
                         <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleEditShift(s)} className="p-1.5 bg-blue-50 text-blue-500 rounded-lg hover:bg-blue-500 hover:text-white transition-all">
                               <Plus size={10} className="rotate-45" />
                            </button>
                            <button onClick={() => deleteShift(s.id)} className="p-1.5 bg-rose-50 text-rose-500 rounded-lg hover:bg-rose-500 hover:text-white transition-all"><X size={10}/></button>
                         </div>
                      </div>
                   </div>
                 ))}
                 <button 
                  onClick={() => {
                    setNewShift({ ...newShift, dayIdx: dIdx });
                    setIsModalOpen(true);
                  }}
                  className="w-full py-3 rounded-2xl border border-dashed border-slate-200 text-slate-300 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
                 >
                   <Plus size={14} />
                 </button>
              </div>
            </div>
          ))}
        </div>
      ) : viewMode === 'table' ? (
        <div className="bg-white rounded-[4rem] border border-slate-200/60 overflow-hidden shadow-sm relative">
          <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
             <Calendar size={180} />
          </div>
          <div className="overflow-x-auto relative z-10 p-2">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-400">
                  <th className="py-8 px-10 italic underline decoration-primary underline-offset-8 decoration-4">Tenaga Medis</th>
                  <th className="py-8 px-8 italic">Unit Pelayanan</th>
                  <th className="py-8 px-8 italic">Shift</th>
                  <th className="py-8 px-8 italic text-center">Waktu Tugas</th>
                  <th className="py-8 px-10 text-right italic">Kehadiran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredShifts.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/80 transition-all group duration-500">
                    <td className="py-7 px-10">
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 rounded-[1.5rem] bg-slate-100 border border-slate-200 flex items-center justify-center text-primary font-black text-xl italic shadow-inner group-hover:rotate-6 transition-transform">
                          {(s.name || '').charAt((s.name || '').startsWith('Dr.') ? 4 : 0) || '?'}
                        </div>
                        <div>
                          <p className="font-black text-slate-900 uppercase italic tracking-tighter text-lg">{s.name}</p>
                          <p className="text-[10px] text-primary uppercase font-black tracking-widest">{s.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-7 px-8">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-50 px-4 py-1.5 rounded-full border border-slate-100 group-hover:bg-white group-hover:border-primary/30 transition-all">{s.unit}</span>
                    </td>
                    <td className="py-7 px-8">
                      <div className="flex items-center gap-2">
                         <Clock size={12} className="text-slate-300" />
                         <span className="text-xs font-black text-slate-700 uppercase italic">{s.shift}</span>
                      </div>
                    </td>
                    <td className="py-7 px-8 font-mono text-xs text-slate-400 text-center tracking-tighter">
                      <div className="mb-1">{s.time}</div>
                      <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button onClick={() => handleEditShift(s)} className="text-blue-500 hover:text-blue-700 p-1"><Plus size={14} className="rotate-45" /></button>
                         <button onClick={() => deleteShift(s.id)} className="text-rose-500 hover:text-rose-700 p-1"><X size={14}/></button>
                      </div>
                    </td>
                    <td className="py-7 px-10 text-right">
                      <button 
                        onClick={() => updateShiftStatus(s.id, s.status === 'On Duty' ? 'Off Duty' : 'On Duty')}
                        className={cn(
                          "px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border shadow-sm inline-flex items-center gap-2 transition-all hover:scale-105 active:scale-95",
                          s.status === 'On Duty' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                          s.status === 'Incoming' ? 'bg-amber-50 text-amber-600 border-amber-100 animate-pulse' :
                          s.status === 'Standby' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                          'bg-slate-50 text-slate-400 border-slate-100'
                        )}
                      >
                        <div className={cn("w-1.5 h-1.5 rounded-full", s.status === 'On Duty' ? 'bg-emerald-500' : s.status === 'Incoming' ? 'bg-amber-500' : s.status === 'Standby' ? 'bg-blue-500' : 'bg-slate-300')} />
                        {s.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredShifts.length === 0 && (
              <div className="py-20 text-center">
                <AlertCircle className="mx-auto text-slate-200 mb-4" size={48} />
                <p className="text-sm font-black text-slate-400 uppercase tracking-widest italic">Tidak ada jadwal ditemukan</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredShifts.map((s) => (
            <motion.div 
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              key={s.id}
              className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative"
            >
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <button onClick={() => handleEditShift(s)} className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all shadow-sm">
                  <Plus size={18} className="rotate-45" />
                </button>
                <button onClick={() => deleteShift(s.id)} className="w-10 h-10 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                  <X size={18} />
                </button>
              </div>
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-all group-hover:scale-110 pointer-events-none">
                 <User size={120} />
              </div>
              
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 rounded-[1.8rem] bg-slate-50 border border-slate-100 flex items-center justify-center text-primary font-black text-2xl italic shadow-inner">
                  {(s.name || '').charAt((s.name || '').startsWith('Dr.') ? 4 : 0) || '?'}
                </div>
                <span className={cn(
                  "px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest border flex items-center gap-2",
                  s.status === 'On Duty' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                  s.status === 'Incoming' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                  s.status === 'Standby' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                  'bg-slate-50 text-slate-400 border-slate-100'
                )}>
                  {getStatusIcon(s.status)}
                  {s.status}
                </span>
              </div>

              <div className="space-y-4 mb-8">
                <div>
                  <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter leading-tight">{s.name}</h3>
                  <p className="text-[10px] text-primary uppercase font-black tracking-widest mt-1">{s.role}</p>
                </div>

                <div className="flex items-center gap-4 py-4 border-y border-slate-50">
                  <div className="flex-1">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Unit / Dept</p>
                    <p className="text-xs font-black text-slate-700 uppercase italic tracking-tighter">{s.unit}</p>
                  </div>
                  <div className="flex-1 text-right">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Shift</p>
                    <p className="text-xs font-black text-primary uppercase italic tracking-tighter">{s.shift}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between bg-slate-50/50 p-4 rounded-2xl border border-slate-100 group-hover:bg-primary/5 group-hover:border-primary/20 transition-all">
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-slate-400" />
                    <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-tighter">{s.time}</span>
                  </div>
                  <CheckCircle2 size={16} className="text-slate-300 group-hover:text-primary transition-colors" />
                </div>
              </div>

              <button 
                onClick={() => updateShiftStatus(s.id, s.status === 'On Duty' ? 'Off Duty' : 'On Duty')}
                className="w-full py-4 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all active:scale-95 shadow-sm"
              >
                Ubah Status Kehadiran
              </button>
            </motion.div>
          ))}
          {filteredShifts.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <AlertCircle className="mx-auto text-slate-200 mb-4" size={48} />
              <p className="text-sm font-black text-slate-400 uppercase tracking-widest italic">Tidak ada jadwal ditemukan</p>
            </div>
          )}
        </div>
      )}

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
                  <h3 className="text-4xl font-black uppercase tracking-tighter text-slate-900 italic">Plotting <span className="text-primary italic">Shift Staff</span></h3>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2 italic">A-Assisted Human Resource Management</p>
               </div>
                <form onSubmit={handleAddShift} className="space-y-8 italic">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest block mb-1">Nama Tenaga Medis / Staff Pegawai</label>
                    <input 
                     required
                     placeholder="E.G. DR. NYOMAN"
                     value={newShift.name}
                     onChange={e => setNewShift({...newShift, name: e.target.value})}
                     className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px] placeholder:text-slate-200"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-3">
                       <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest block mb-1">Kategori Jabatan</label>
                       <select 
                        value={newShift.role}
                        onChange={e => setNewShift({...newShift, role: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px]"
                       >
                         <option>DOKTER</option>
                         <option>PERAWAT</option>
                         <option>STAF PENUNJANG</option>
                         <option>LAINNYA</option>
                       </select>
                     </div>
                  <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-3">
                       <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest block mb-1">Unit Kerja / Penempatan</label>
                       <select 
                        value={newShift.unit}
                        onChange={e => setNewShift({...newShift, unit: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px]"
                       >
                         <option>POLI UMUM</option>
                         <option>EMERGENCY (UGD)</option>
                         <option>UNIT BEDAH (OK)</option>
                         <option>SAMRT ICU</option>
                         <option>RADIOLOGI</option>
                         <option>LABORATORIUM</option>
                         <option>FARMASI</option>
                       </select>
                     </div>
                     <div className="space-y-3">
                       <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest block mb-1">Hari Kerja</label>
                       <select 
                        value={newShift.dayIdx}
                        onChange={e => setNewShift({...newShift, dayIdx: parseInt(e.target.value)})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px]"
                       >
                         {days.map((d, i) => (
                           <option key={i} value={i}>{d}</option>
                         ))}
                       </select>
                     </div>
                  </div>
                  </div>
                  <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest block mb-1">Shift Tugas</label>
                      <div className="grid grid-cols-4 gap-4">
                        {(['Pagi', 'Siang', 'Malam', 'Lembur'] as const).map((s) => (
                           <button
                             key={s}
                             type="button"
                             onClick={() => setNewShift({ ...newShift, shift: s })}
                             className={cn(
                               "py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all",
                               newShift.shift === s ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-400 border-slate-100 hover:border-primary/30"
                             )}
                           >
                             {s}
                           </button>
                        ))}
                      </div>
                  </div>
                  <button type="submit" className="w-full bg-primary text-white py-8 rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-primary/20 mt-8 hover:bg-primary/90 transition-all active:scale-95 italic">
                     Publikasi & Siarkan Jadwal
                  </button>
                </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-white p-12 rounded-[4rem] border border-slate-200/60 shadow-sm relative overflow-hidden group">
            <h3 className="text-2xl font-black uppercase mb-10 flex items-center gap-4 italic tracking-tighter text-slate-900">
               <Calendar className="text-primary w-8 h-8"/> Timeline <span className="text-primary italic">Agenda HRH</span>
            </h3>
            <div className="space-y-6">
               {[
                 { title: 'Review Shift Malam Pekan Depan', category: 'Admin Medis', date: 'BESOK, 09:00' },
                 { title: 'Pelatihan BHD (Basic Life Support)', category: 'HRD Training', date: '14 MEI, 13:00' },
                 { title: 'Rapat Evaluasi Kinerja Triwulan', category: 'Manajemen', date: '20 MEI, 10:00' },
               ].map((j, idx) => (
                 <div key={idx} className="p-7 rounded-[2.5rem] bg-slate-50 border border-slate-100 flex items-center justify-between hover:bg-white hover:border-primary/40 hover:shadow-xl transition-all duration-500 group/item">
                    <div className="flex items-center gap-6">
                       <div className="w-2 h-14 rounded-full bg-slate-200 group-hover/item:bg-primary transition-colors" />
                       <div>
                          <p className="text-lg font-black text-slate-800 uppercase italic tracking-tighter">{j.title}</p>
                          <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-1 italic">{j.category}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-[11px] font-black text-primary uppercase italic tracking-widest">{j.date}</p>
                       <ChevronRight className="ml-auto mt-2 text-slate-300 group-hover/item:translate-x-2 transition-transform" />
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-slate-900 p-12 rounded-[4rem] text-white relative overflow-hidden group shadow-2xl">
              <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-all group-hover:scale-110">
                 <BrainCircuit className="w-40 h-40" />
              </div>
              <div className="relative z-10 h-full flex flex-col">
                 <div className="bg-primary/20 text-primary px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest italic w-fit mb-6 border border-primary/20">
                    Ai Smart Suggestion
                 </div>
                 <h4 className="text-3xl font-black uppercase mb-4 italic tracking-tighter leading-none">Optimalisasi <span className="text-primary italic">Shift Malam</span></h4>
                 <p className="text-sm font-medium text-slate-400 mb-10 italic leading-relaxed">
                    Berdasarkan analitik beban kerja UGD 30 hari terakhir, sistem menyarankan penambahan 1 personel perawat pada shift malam untuk menjaga Response Time tetap &lt; 5 menit.
                 </p>
                 <div className="mt-auto">
                    <button className="w-full bg-primary text-white py-6 rounded-3xl font-black uppercase text-[10px] tracking-widest hover:bg-primary/90 transition-all active:scale-95 shadow-xl shadow-primary/20">
                       Terapkan Automasi Plotting
                    </button>
                    <p className="text-center text-[9px] text-slate-500 mt-6 font-black uppercase tracking-widest italic opacity-50">Powered by Ai Mubaraq Predictive HR</p>
                 </div>
              </div>
         </div>
      </div>
    </div>
  );
};

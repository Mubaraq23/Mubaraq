import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, Plus, X, Video, Users, Stethoscope } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../lib/utils';

export const SchedulingModule = () => {
  const { shifts, addShift } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ 
    name: '', 
    role: '', 
    unit: 'Poli Umum', 
    shift: 'Pagi' as 'Pagi' | 'Siang' | 'Malam' | 'Lembur' 
  });

  const handleAddShift = (e: React.FormEvent) => {
    e.preventDefault();
    addShift({
      ...formData,
      time: formData.shift === 'Pagi' ? '08:00 - 14:00' : 
            formData.shift === 'Siang' ? '14:00 - 20:00' : '20:00 - 08:00',
      status: 'On Duty'
    });
    setIsModalOpen(false);
    setFormData({ name: '', role: '', unit: 'Poli Umum', shift: 'Pagi' });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-glow mb-2 uppercase">Jadwal & Shift Kerja</h1>
          <p className="text-slate-400 font-medium">Manajemen Piket Dokter, Perawat, dan Staf Penunjang</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary px-6 py-3 rounded-2xl flex items-center gap-2 hover:shadow-[0_0_20px_#0ea5e960] transition-all group"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform" />
          <span className="font-black text-sm tracking-widest uppercase">Tambah Jadwal</span>
        </button>
      </div>

      {/* Quick Access Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users, label: 'Dokter On-Duty', value: shifts.filter(s => s.role.includes('Dr') && s.status === 'On Duty').length, color: 'text-primary' },
          { icon: Stethoscope, label: 'Perawat On-Duty', value: shifts.filter(s => s.role.includes('Ns') || s.role.includes('Perawat')).length, color: 'text-emerald-500' },
          { icon: Clock, label: 'Shift Berjalan', value: '3', color: 'text-amber-500' },
          { icon: Calendar, label: 'Jadwal Besok', value: '18', color: 'text-purple-500' },
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-3xl border border-white/5 flex items-center gap-4">
            <div className={cn("p-4 rounded-2xl bg-white/5", stat.color)}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{stat.label}</p>
              <p className="text-2xl font-black">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Schedule Grid */}
      <div className="glass rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5">
              <tr className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-500 border-b border-white/10">
                <th className="py-6 px-10">Tenaga Medis</th>
                <th className="py-6 px-6">Posisi / Departemen</th>
                <th className="py-6 px-6">Shift Kerja</th>
                <th className="py-6 px-6">Status</th>
                <th className="py-6 px-10 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {shifts.map((s, i) => (
                <tr key={s.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                  <td className="py-6 px-10">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-slate-500 overflow-hidden">
                        <User size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 group-hover:text-primary transition-colors">{s.name}</p>
                        <p className="text-[10px] font-mono text-slate-500 opacity-60">ID: {s.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-6 px-6">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{s.role}</p>
                      <p className="text-[10px] font-black text-primary uppercase">{s.unit}</p>
                    </div>
                  </td>
                  <td className="py-6 px-6">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Clock size={14} className="text-amber-500" />
                      <span className="text-xs font-medium">{s.shift}</span>
                    </div>
                  </td>
                  <td className="py-6 px-6">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border",
                      s.status === 'On Duty' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-slate-500/10 text-slate-400 border-slate-500/20"
                    )}>
                      {s.status}
                    </span>
                  </td>
                  <td className="py-6 px-10 text-right">
                    <button className="p-2 rounded-xl glass-accent hover:bg-primary transition-all">
                      <Video size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Schedule Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass p-10 rounded-[3rem] border border-white/10 w-full max-w-md shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black uppercase tracking-tight">Tambah Jadwal Baru</h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/5 rounded-full"><X /></button>
              </div>
              <form onSubmit={handleAddShift} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Nama Tenaga Medis</label>
                  <input required placeholder="Masukkan nama..." value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full glass-accent p-4 rounded-2xl border-none outline-none focus:ring-1 ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Posisi / Spesialisasi</label>
                  <input required placeholder="Contoh: Dokter Umum, Sp. Jantung..." value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full glass-accent p-4 rounded-2xl border-none outline-none focus:ring-1 ring-primary" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Departemen</label>
                    <select value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})} className="w-full glass-accent p-4 rounded-2xl border-none outline-none focus:ring-1 ring-primary bg-[#020617]">
                      <option>Poli Umum</option>
                      <option>Poli Kardiologi</option>
                      <option>Poli Pediatri</option>
                      <option>ICU</option>
                      <option>UGD</option>
                      <option>Radiologi</option>
                      <option>Laboratorium</option>
                      <option>Farmasi</option>
                      <option>Bedah OK</option>
                      <option>Gizi</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Shift</label>
                    <select value={formData.shift} onChange={e => setFormData({...formData, shift: e.target.value as any})} className="w-full glass-accent p-4 rounded-2xl border-none outline-none focus:ring-1 ring-primary bg-[#020617]">
                      <option value="Pagi">Pagi (08:00 - 14:00)</option>
                      <option value="Siang">Siang (14:00 - 20:00)</option>
                      <option value="Malam">Malam (20:00 - 08:00)</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="w-full bg-primary py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20">Aktifkan Jadwal Kerja</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

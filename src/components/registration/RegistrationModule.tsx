import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserPlus, 
  Search, 
  CreditCard, 
  Printer, 
  ClipboardCheck, 
  Users, 
  IdCard, 
  Phone, 
  MapPin, 
  Plus, 
  X, 
  ChevronRight,
  ShieldCheck,
  Stethoscope,
  Heart,
  Calendar
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAppStore, type Patient } from '../../store/useAppStore';

export const RegistrationModule = () => {
  const { addPatient, patients, addToQueue } = useAppStore();
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [newPatient, setNewPatient] = useState<Partial<Patient>>({
    name: '',
    dob: '',
    gender: 'Laki-laki',
    doc: 'Dr. Mubaraq AI',
    poly: 'Umum',
  });

  const [searchQuery, setSearchQuery] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `RM-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    const patientData: Patient = {
      ...newPatient as Patient,
      id,
      lastVisit: new Date().toISOString().split('T')[0],
      status: 'Stable',
      stage: 'Triase',
      location: 'IGD',
      treatments: [{
        id: `TR-INIT-${Date.now()}`,
        name: 'Registrasi Baru',
        date: new Date().toISOString(),
        provider: 'Front Office Admin',
        category: 'Lainnya',
        notes: 'Pasien terdaftar secara digital di sistem Hub Mubaraq.'
      }]
    };

    addPatient(patientData);
    
    // Add to queue manually for front desk
    addToQueue({
      id: `Q-${Date.now()}`,
      patientId: id,
      patientName: patientData.name,
      poly: patientData.poly,
      number: Math.floor(Math.random() * 100),
      status: 'Waiting',
      time: new Date().toLocaleTimeString()
    });

    setIsRegisterModalOpen(false);
    setNewPatient({ name: '', dob: '', gender: 'Laki-laki', doc: 'Dr. Mubaraq AI', poly: 'Umum' });
  };

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <h1 className="text-6xl md:text-7xl font-black tracking-[calc(-0.06em)] text-slate-950 mb-3 uppercase italic leading-[0.8]">
            Front <span className="text-primary not-italic">Office</span><span className="text-primary">.</span>
          </h1>
          <p className="text-slate-600 font-black text-xs uppercase tracking-[0.4em] italic ml-2 opacity-80">Registrasi Pasien & Manajemen Antrean Loket</p>
        </div>
        <div className="flex flex-wrap gap-4">
           <button 
             onClick={() => setIsRegisterModalOpen(true)}
             className="bg-primary text-white px-10 py-6 rounded-[2.5rem] flex items-center justify-center gap-4 shadow-2xl shadow-primary/30 group active:scale-95 transition-all w-full sm:w-auto hover:shadow-glow"
           >
              <UserPlus className="group-hover:rotate-12 transition-transform" size={24} strokeWidth={3} />
              <span className="font-black text-xs uppercase tracking-[0.25em] italic">Registrasi Manual</span>
           </button>
           <button className="bg-white border-2 border-slate-100 px-10 py-6 rounded-[2.5rem] flex items-center justify-center gap-4 active:scale-95 transition-all text-xs font-black uppercase tracking-[0.2em] w-full sm:w-auto text-slate-800 hover:bg-slate-950 hover:text-white hover:border-slate-950 shadow-xl shadow-slate-100">
              <IdCard size={24} className="text-primary group-hover:text-white transition-colors" strokeWidth={2} />
              Scan KTP / BPJS
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {[
           { label: 'Terdaftar Hari Ini', value: '42', icon: UserPlus, color: 'text-primary', bg: 'bg-primary/5' },
           { label: 'Antrean Loket', value: '8', icon: ClipboardCheck, color: 'text-amber-500', bg: 'bg-amber-50' },
           { label: 'Pasien RS', value: patients.length, icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-50' },
           { label: 'Status Server', value: 'Online', icon: ShieldCheck, color: 'text-slate-900', bg: 'bg-slate-100' },
         ].map((stat, i) => (
           <div key={i} className={cn("p-8 rounded-[3rem] border border-slate-200/60 flex items-center gap-6 shadow-sm bg-white hover:shadow-xl transition-all duration-500")}>
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm border border-slate-100", stat.bg)}>
                 <stat.icon size={24} className={stat.color} />
              </div>
              <div>
                 <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.1em] mb-1 italic">{stat.label}</p>
                 <p className={cn("text-3xl font-black tracking-tighter text-slate-950")}>{stat.value}</p>
              </div>
           </div>
         ))}
      </div>

      <div className="bg-white p-10 rounded-[4rem] border border-slate-200/60 shadow-sm relative overflow-hidden group">
         <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 group-hover:opacity-10 transition-all pointer-events-none">
            <Search size={160} />
         </div>
         <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-8 relative z-10">
            <div>
               <h3 className="text-3xl font-black uppercase tracking-tighter italic text-slate-950">Database <span className="text-primary italic">Pasien</span></h3>
               <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-2 italic shadow-slate-100">Pencarian Rekam Medis & Validasi Identitas</p>
            </div>
            <div className="relative flex-1 max-w-xl">
               <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
               <input 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 placeholder="CARI NAMA / NOMOR REKAM MEDIS..." 
                 className="w-full bg-slate-50 border border-slate-100 rounded-3xl pl-16 pr-8 py-5 text-[11px] font-black uppercase tracking-widest outline-none focus:ring-4 ring-primary/5 focus:bg-white transition-all shadow-inner" 
               />
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {filteredPatients.length > 0 ? filteredPatients.slice(0, 6).map((p, idx) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-[3.5rem] bg-slate-50/50 border border-slate-100 hover:bg-white hover:border-primary/20 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden"
              >
                 <div className="absolute top-0 right-0 w-2 h-full bg-primary opacity-0 group-hover:opacity-30 transition-opacity" />
                 <div className="flex items-center gap-6 mb-8">
                    <div className="w-16 h-16 rounded-[1.8rem] bg-white border border-slate-100 flex items-center justify-center text-primary font-black text-2xl shadow-inner group-hover:rotate-12 transition-transform italic uppercase">
                       {p.name.charAt(0)}
                    </div>
                    <div>
                        <h4 className="font-black text-lg text-slate-900 uppercase italic tracking-tighter line-clamp-1">{p.name}</h4>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white px-3 py-1.5 rounded-lg border border-slate-100 inline-block mt-2">{p.id}</p>
                    </div>
                 </div>
                 
                 <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3 text-slate-400">
                       <Calendar size={14} />
                       <span className="text-[10px] font-black uppercase tracking-widest">{p.dob}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400">
                       <Stethoscope size={14} className="text-primary" />
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{p.doc}</span>
                    </div>
                 </div>

                 <div className="flex gap-2">
                    <button className="flex-1 bg-white p-3 rounded-xl border border-slate-100 text-slate-400 hover:text-primary transition-all shadow-sm">
                       <Printer size={16} className="mx-auto" />
                    </button>
                    <button className="flex-1 bg-white p-3 rounded-xl border border-slate-100 text-slate-400 hover:text-amber-500 transition-all shadow-sm">
                       <CreditCard size={16} className="mx-auto" />
                    </button>
                    <button 
                      onClick={() => alert(`Detail Pasien ${p.name} dibuka.`)}
                      className="flex-[3] bg-slate-900 text-white p-3 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-primary transition-all shadow-lg shadow-slate-200 italic"
                    >
                       Proses Pasien
                    </button>
                 </div>
              </motion.div>
            )) : (
              <div className="col-span-full py-24 text-center opacity-30 select-none">
                 <Search size={64} className="mx-auto mb-6 text-slate-200" />
                 <p className="font-black uppercase tracking-[0.4em] text-xs text-slate-400 italic">No Database Matches Found</p>
              </div>
            )}
         </div>
         
         <div className="mt-12 pt-10 border-t border-slate-50 flex justify-center relative z-10">
            <button className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-primary transition-colors italic flex items-center gap-4 group">
               Lihat Semua Database Pasien <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </button>
         </div>
      </div>

      <AnimatePresence>
        {isRegisterModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/60 backdrop-blur-xl">
            <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 50 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 50 }}
               className="bg-white p-12 rounded-[5rem] border border-white shadow-3xl w-full max-w-2xl relative max-h-[90vh] overflow-y-auto"
            >
               <button onClick={() => setIsRegisterModalOpen(false)} className="absolute top-10 right-10 p-4 bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-all border border-slate-100"><X size={28}/></button>

               <div className="mb-12 border-b border-slate-50 pb-8 italic">
                  <h3 className="text-4xl font-black uppercase mb-1 text-slate-900 tracking-tighter">Registrasi <span className="text-primary italic">Manual</span></h3>
                  <p className="text-slate-400 text-[10px] font-black tracking-widest uppercase mt-2">Pendaftaran Pasien Baru di Ekosistem Mubaraq</p>
               </div>

               <form onSubmit={handleRegister} className="space-y-8 italic">
                  <div className="space-y-3">
                     <label className="text-[10px] font-black font-black uppercase text-slate-400 ml-6 tracking-widest italic">Nama Lengkap Sesuai ID</label>
                     <input 
                       required
                       value={newPatient.name}
                       onChange={e => setNewPatient({...newPatient, name: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] px-8 py-5 outline-none focus:ring-4 ring-primary/5 focus:bg-white transition-all font-black text-slate-700 uppercase text-xs tracking-widest h-[68px]"
                       placeholder="Mis: Rahadian Mubaraq..."
                     />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-3">
                        <label className="text-[10px] font-black font-black uppercase text-slate-400 ml-6 tracking-widest italic">Tanggal Lahir</label>
                        <input 
                          type="date"
                          required
                          value={newPatient.dob}
                          onChange={e => setNewPatient({...newPatient, dob: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] px-8 py-5 outline-none focus:ring-4 ring-primary/5 focus:bg-white transition-all font-black text-slate-700 uppercase text-xs tracking-widest h-[68px]"
                        />
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-black font-black uppercase text-slate-400 ml-6 tracking-widest italic">Jenis Kelamin</label>
                        <select 
                          value={newPatient.gender}
                          onChange={e => setNewPatient({...newPatient, gender: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] px-8 py-5 outline-none focus:ring-4 ring-primary/5 focus:bg-white transition-all font-black text-slate-700 uppercase text-xs tracking-widest h-[68px] appearance-none"
                        >
                           <option>Laki-laki</option>
                           <option>Perempuan</option>
                        </select>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-3">
                        <label className="text-[10px] font-black font-black uppercase text-slate-400 ml-6 tracking-widest italic">Poliklinik Tujuan</label>
                        <select 
                          value={newPatient.poly}
                          onChange={e => setNewPatient({...newPatient, poly: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] px-8 py-5 outline-none focus:ring-4 ring-primary/5 focus:bg-white transition-all font-black text-slate-700 uppercase text-xs tracking-widest h-[68px] appearance-none"
                        >
                           {['Umum', 'Gigi', 'Anak', 'Penyakit Dalam', 'Kardiologi', 'Saraf'].map(p => <option key={p}>{p}</option>)}
                        </select>
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-black font-black uppercase text-slate-400 ml-6 tracking-widest italic">Dokter DPJP</label>
                        <select 
                          value={newPatient.doc}
                          onChange={e => setNewPatient({...newPatient, doc: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] px-8 py-5 outline-none focus:ring-4 ring-primary/5 focus:bg-white transition-all font-black text-slate-700 uppercase text-xs tracking-widest h-[68px] appearance-none"
                        >
                           {['Dr. Mubaraq AI', 'Dr. Sari Utama', 'Dr. Budi Santoso'].map(d => <option key={d}>{d}</option>)}
                        </select>
                     </div>
                  </div>

                  <button className="w-full bg-slate-950 text-white py-8 rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-[11px] shadow-2xl shadow-slate-200 active:scale-95 transition-all mt-8 hover:bg-primary italic">
                     Validasi & Registrasi Pasien RS
                  </button>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

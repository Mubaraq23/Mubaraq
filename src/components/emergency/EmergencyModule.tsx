import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ambulance, MapPin, Navigation, Phone, Siren, Activity, Users, ChevronRight, X, Heart, Thermometer, Plus, BrainCircuit } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAppStore } from '../../store/useAppStore';

const ambulances = [
  { id: 'AMB-01', location: 'Kuta Selatan', status: 'Emergency Call', speed: '85 km/h', eta: '4 min' },
  { id: 'AMB-02', location: 'Jimbaran Central', status: 'Returning', speed: '40 km/h', eta: '-' },
  { id: 'AMB-03', location: 'Hospital Base', status: 'Standby', speed: '0 km/h', eta: '-' },
];

export const EmergencyModule = () => {
  const { patients, movePatient, addPatient, transferToInpatient, deletePatient } = useAppStore();
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [bedSelectOpen, setBedSelectOpen] = useState<{patientId: string; patientName: string} | null>(null);
  const [selectedWard, setSelectedWard] = useState('W1');
  const [newPatient, setNewPatient] = useState({
    name: '',
    dob: '',
    gender: 'Laki-laki',
    complaint: '',
    triageLevel: 'Yellow',
    hr: '',
    spo2: '',
    temp: '',
    bp: ''
  });

  const [activeTriageFilter, setActiveTriageFilter] = useState<'All' | 'Red' | 'Yellow' | 'Green'>('All');

  const getAiTriageSuggestion = () => {
    const hr = parseInt(newPatient.hr) || 0;
    const spo2 = parseInt(newPatient.spo2) || 100;
    const temp = parseFloat(newPatient.temp) || 36.5;
    const complaint = newPatient.complaint.toLowerCase();

    if (hr > 120 || hr < 40 || spo2 < 90 || temp > 40 || complaint.includes('hanya') || complaint.includes('sesak') || complaint.includes('tidak sadar') || complaint.includes('jantung')) {
      return 'Red';
    }
    if (hr > 100 || hr < 50 || spo2 < 94 || temp > 38 || complaint.includes('nyeri') || complaint.includes('patah')) {
      return 'Yellow';
    }
    return 'Green';
  };

  const handleAiTriage = () => {
    const suggestion = getAiTriageSuggestion();
    setNewPatient({ ...newPatient, triageLevel: suggestion });
  };

  const handleTransferToInpatient = (patientId: string) => {
    transferToInpatient(patientId, selectedWard, `BED-${Math.floor(Math.random() * 50) + 1}`);
    setBedSelectOpen(null);
    setSelectedZone(null);
    alert("Pasien berhasil dipindahkan ke Rawat Inap.");
  };

  const handleRegisterUGD = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `RM-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
    const patientData: any = {
      id,
      name: newPatient.name,
      dob: newPatient.dob,
      gender: newPatient.gender,
      lastVisit: new Date().toISOString().split('T')[0],
      status: newPatient.triageLevel === 'Red' ? 'Critical' : newPatient.triageLevel === 'Yellow' ? 'Emergency' : 'Stable',
      stage: 'Triase',
      location: 'UGD',
      vitals: { 
        hr: parseInt(newPatient.hr) || 75, 
        bp: newPatient.bp || '120/80', 
        spo2: parseInt(newPatient.spo2) || 98, 
        temp: parseFloat(newPatient.temp) || 36.5 
      },
      registration: { path: 'IGD', idType: 'KTP', hasSEP: false, queueNumber: `U-${Math.floor(Math.random() * 100)}` },
      treatments: [{
        id: `TR-INIT-${Date.now()}`,
        name: 'Registrasi UGD (Triase AI)',
        category: 'Lainnya',
        date: new Date().toLocaleString(),
        provider: 'System AI',
        notes: `Pasien didaftarkan dengan keluhan: ${newPatient.complaint}. Prioritas Triase: ${newPatient.triageLevel}.`
      }]
    };
    addPatient(patientData);
    setShowRegistrationModal(false);
    setNewPatient({ name: '', dob: '', gender: 'Laki-laki', complaint: '', triageLevel: 'Yellow', hr: '', spo2: '', temp: '', bp: '' });
    setSelectedZone(`ZONA ${newPatient.triageLevel === 'Red' ? 'MERAH' : newPatient.triageLevel === 'Yellow' ? 'KUNING' : 'HIJAU'}`);
  };

  const emergencyPatients = patients.filter(p => (p.location === 'UGD' || p.stage === 'Triase') && (activeTriageFilter === 'All' || p.status === (activeTriageFilter === 'Red' ? 'Critical' : activeTriageFilter === 'Yellow' ? 'Emergency' : 'Stable')));

  const getZoneCount = (level: string) => {
    return patients.filter(p => (p.location === 'UGD' || p.stage === 'Triase') && p.status === (level === 'RED' ? 'Critical' : level === 'KUNING' ? 'Emergency' : 'Stable')).length;
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <h1 className="text-6xl md:text-7xl font-black tracking-[calc(-0.06em)] text-slate-950 mb-3 uppercase italic leading-[0.8]">
            Emergency <span className="text-rose-600 not-italic">Control</span><span className="text-primary italic">.</span>
          </h1>
          <p className="text-slate-600 font-black text-sm uppercase tracking-[0.4em] italic ml-2 opacity-80">Monitoring Triase Real-time & Manajemen Kapasitas Medis</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-5">
           <button 
             onClick={() => setShowRegistrationModal(true)}
             className="bg-white border-2 border-slate-100 px-10 py-6 rounded-[2.5rem] flex items-center justify-center gap-4 active:scale-95 transition-all text-xs font-black uppercase tracking-[0.2em] w-full sm:w-auto text-slate-800 hover:bg-slate-950 hover:text-white hover:border-slate-950 shadow-xl shadow-slate-100"
           >
              <Plus size={20} className="text-rose-600 group-hover:text-white transition-colors" strokeWidth={3} />
              Registrasi Cepat
           </button>
           <button className="bg-rose-600 text-white px-10 py-6 rounded-[2.5rem] flex items-center justify-center gap-4 shadow-2xl shadow-rose-200 group active:scale-95 transition-all w-full sm:w-auto hover:shadow-glow">
              <Siren className="animate-pulse" size={20} strokeWidth={3} />
              <span className="font-black text-xs uppercase tracking-[0.25em] text-center italic">Code Red Alert</span>
           </button>
        </div>
      </div>

      {/* UGD Dashboard Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {[
           { label: 'Kapasitas Bed', value: `${patients.filter(p => p.location === 'UGD').length}/24`, color: 'text-slate-900', icon: Heart, bg: 'bg-rose-50/50' },
           { label: 'Pasien Triase', value: emergencyPatients.length, color: 'text-amber-600', icon: Users, bg: 'bg-amber-50/50' },
           { label: 'Kasus Critical', value: patients.filter(p => p.status === 'Critical' && p.location === 'UGD').length.toString(), color: 'text-rose-600', icon: Activity, bg: 'bg-rose-50' },
           { label: 'Status Sistem', value: 'Stable', color: 'text-emerald-600', icon: Siren, bg: 'bg-emerald-50/50' },
         ].map((stat, i) => (
           <div key={i} className={cn("p-8 rounded-[2.5rem] border border-slate-200/60 flex items-center gap-6 shadow-sm", stat.bg)}>
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-slate-400 shadow-sm border border-slate-100">
                 <stat.icon size={28} />
              </div>
              <div>
                 <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.1em] mb-1">{stat.label}</p>
                 <p className={cn("text-3xl font-black tracking-tighter", stat.color)}>{stat.value}</p>
              </div>
           </div>
         ))}
      </div>

      <div className="bg-white p-8 rounded-[3rem] border border-slate-200/60 relative overflow-hidden shadow-sm">
         <div className="absolute top-0 right-0 p-8">
            <span className="bg-rose-50 text-rose-600 border border-rose-100 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">Live Monitoring</span>
         </div>
         <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div className="flex flex-col md:flex-row md:items-center gap-8">
           <h3 className="text-3xl font-black tracking-tighter uppercase text-slate-950 italic leading-none pointer-events-none select-none">
             Monitor Triase <span className="text-primary italic">Emergency</span>
           </h3>
            <div className="flex bg-slate-100 p-2 rounded-[2rem] gap-2 shadow-inner border border-slate-200">
                  {(['All', 'Red', 'Yellow', 'Green'] as const).map(f => (
                    <button 
                       key={f}
                       onClick={() => setActiveTriageFilter(f)}
                       className={cn(
                          "px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 relative overflow-hidden group",
                          activeTriageFilter === f 
                          ? (f === 'Red' ? "bg-rose-600 text-white shadow-lg shadow-rose-200 text-glow" : f === 'Yellow' ? "bg-amber-500 text-white shadow-lg shadow-amber-200" : f === 'Green' ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200" : "bg-slate-950 text-white shadow-lg shadow-slate-300")
                          : "text-slate-400 hover:bg-white hover:text-slate-600 border border-transparent hover:border-slate-200"
                       )}
                    >
                       <span className="relative z-10 flex items-center gap-2">
                         {f === 'Red' && <div className={cn("w-2 h-2 rounded-full", activeTriageFilter === 'Red' ? "bg-white" : "bg-rose-600")} />}
                         {f === 'Yellow' && <div className={cn("w-2 h-2 rounded-full", activeTriageFilter === 'Yellow' ? "bg-white" : "bg-amber-500")} />}
                         {f === 'Green' && <div className={cn("w-2 h-2 rounded-full", activeTriageFilter === 'Green' ? "bg-white" : "bg-emerald-500")} />}
                         {f}
                       </span>
                    </button>
                  ))}
               </div>
            </div>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-3 px-6 py-3 bg-slate-50 rounded-2xl border border-slate-100 shadow-inner">
                  <Users size={16} className="text-slate-400" />
                  <span className="text-xs font-black uppercase tracking-widest text-slate-600">{emergencyPatients.length} Pasien Menunggu</span>
               </div>
               <button 
                  className="bg-primary text-white px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-primary/20 hover:shadow-glow"
                  onClick={() => alert("Mulai Skrining Triase Berbantuan Ai...")}
               >
                  Auto-Triage Ai
               </button>
            </div>
         </div>
         
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-4">
            {[
              { label: 'ZONA MERAH', filter: 'Red', color: 'bg-rose-600', text: 'text-rose-600', sub: 'bg-rose-50', count: getZoneCount('RED') }, 
              { label: 'ZONA KUNING', filter: 'Yellow', color: 'bg-amber-500', text: 'text-amber-600', sub: 'bg-amber-50', count: getZoneCount('KUNING') }, 
              { label: 'ZONA HIJAU', filter: 'Green', color: 'bg-emerald-500', text: 'text-emerald-700', sub: 'bg-emerald-50', count: getZoneCount('HIJAU') }, 
              { label: 'ZONA BIRU', filter: 'All', color: 'bg-blue-600', text: 'text-primary', sub: 'bg-blue-50', count: 0 }
            ].map((zone, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => {
                  setSelectedZone(zone.label);
                  setActiveTriageFilter(zone.filter as any);
                }}
                className={cn("p-10 rounded-[4rem] border-2 border-transparent hover:border-primary/20 transition-all cursor-pointer relative group overflow-hidden shadow-sm hover:shadow-2xl", zone.sub)}
              >
                 <div className={cn("absolute top-0 right-0 w-3 h-full opacity-30", zone.color)} />
                 <div className="flex justify-between items-start mb-6">
                    <h4 className={cn("text-[11px] font-black uppercase tracking-[0.3em] italic", zone.text)}>{zone.label}</h4>
                    <span className="text-2xl font-black text-slate-950 tracking-tighter italic">{zone.count}</span>
                 </div>
                 <div className="h-20 flex items-center justify-center">
                    <Activity size={60} className={cn("opacity-10 group-hover:opacity-40 transition-all duration-500 group-hover:scale-110", zone.label === 'ZONA MERAH' && 'animate-pulse text-rose-600 opacity-40')} />
                 </div>
                 <p className="text-center font-black text-slate-500 mt-6 text-[10px] uppercase tracking-[0.2em] italic group-hover:text-primary transition-colors">Akses Penuh Gateway</p>
              </motion.div>
            ))}
         </div>
      </div>

      <AnimatePresence>
        {selectedZone && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.9 }}
               className="bg-white p-10 rounded-[3rem] border border-slate-200/60 w-full max-w-4xl max-h-[80vh] overflow-y-auto shadow-2xl"
            >
               <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-50">
                  <div className="flex items-center gap-4">
                     <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                        <Users size={28} />
                     </div>
                     <div>
                        <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-900 italic">Manajemen <span className="text-primary italic">{selectedZone}</span></h2>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Daftar Tunggu Penanganan & Triase</p>
                     </div>
                  </div>
                  <button onClick={() => setSelectedZone(null)} className="p-3 bg-slate-50 hover:bg-slate-100 text-slate-400 rounded-2xl transition-all shadow-sm"><X size={24}/></button>
               </div>

               <div className="space-y-4">
                  {emergencyPatients.length > 0 ? emergencyPatients.map(p => (
                    <div key={p.id} className="bg-slate-50/50 p-6 rounded-[2.5rem] border border-slate-100 flex flex-col xl:flex-row items-center justify-between gap-6 hover:bg-white hover:shadow-xl transition-all duration-500 group">
                       <div className="flex items-center gap-6">
                          <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-primary font-black text-xl border border-slate-100 uppercase shadow-sm group-hover:rotate-6 transition-transform">
                             {(p.name || '?').charAt(0)}
                          </div>
                          <div>
                             <p className="font-black text-lg uppercase tracking-tighter text-slate-800">{p.name}</p>
                             <div className="flex items-center gap-3 mt-1">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-lg shadow-sm border border-slate-100">{p.id}</span>
                                <span className="text-[10px] font-black text-primary uppercase bg-primary/5 px-3 py-1 rounded-lg border border-primary/10">{p.stage}</span>
                             </div>
                          </div>
                       </div>
                       
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1 max-w-md w-full">
                          <div className="bg-white p-3 rounded-2xl border border-slate-100 flex items-center gap-3 shadow-sm">
                             <Heart size={16} className="text-rose-500"/>
                             <span className="text-[11px] font-black text-slate-700 font-mono tracking-tighter">75 <span className="text-[9px] text-slate-400">BPM</span></span>
                          </div>
                          <div className="bg-white p-3 rounded-2xl border border-slate-100 flex items-center gap-3 shadow-sm">
                             <Thermometer size={16} className="text-amber-500"/>
                             <span className="text-[11px] font-black text-slate-700 font-mono tracking-tighter">36.5<span className="text-[9px] text-slate-400">°C</span></span>
                          </div>
                          <div className="bg-white p-3 rounded-2xl border border-slate-100 flex items-center gap-3 shadow-sm">
                             <Activity size={16} className="text-emerald-500"/>
                             <span className="text-[11px] font-black text-slate-700 font-mono tracking-tighter">120/80</span>
                          </div>
                          <div className="bg-white p-3 rounded-2xl border border-slate-100 flex items-center justify-center shadow-sm">
                             <span className="text-[11px] font-black text-slate-700 font-mono tracking-tighter">SpO2: <span className="text-primary">98%</span></span>
                          </div>
                       </div>

                       <div className="flex flex-wrap gap-2 justify-end w-full xl:w-auto">
                           <button onClick={() => movePatient(p.id, 'Pemeriksaan', 'Poliklinik')} className="px-5 py-3 rounded-xl bg-white text-slate-700 text-[9px] font-black uppercase border border-slate-100 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-100 transition-all shadow-sm">Poli</button>
                           <button onClick={() => movePatient(p.id, 'Penunjang', 'Radiologi')} className="px-5 py-3 rounded-xl bg-white text-slate-700 text-[9px] font-black uppercase border border-slate-100 hover:bg-primary/5 hover:text-primary hover:border-primary/20 transition-all shadow-sm">Rad</button>
                           <button onClick={() => movePatient(p.id, 'Rawat Inap', 'ICU')} className="px-5 py-3 rounded-xl bg-rose-50 text-rose-600 text-[9px] font-black uppercase border border-rose-100 hover:bg-rose-600 hover:text-white transition-all shadow-sm">ICU</button>
                           <button onClick={() => setBedSelectOpen({patientId: p.id, patientName: p.name})} className="px-5 py-3 rounded-xl bg-blue-50 text-primary text-[9px] font-black uppercase border border-blue-100 hover:bg-primary hover:text-white transition-all shadow-sm">Inap</button>
                           <button onClick={() => movePatient(p.id, 'Pulang', 'Luar RS')} className="px-5 py-3 rounded-xl bg-emerald-600 text-white text-[9px] font-black uppercase shadow-lg shadow-emerald-200 hover:bg-emerald-500 transition-all">Selesai</button>
                           <button onClick={() => deletePatient(p.id)} className="p-3 rounded-xl bg-slate-100 text-slate-400 hover:bg-rose-500 hover:text-white transition-all"><X size={14} /></button>
                       </div>
                    </div>
                  )) : (
                    <div className="text-center py-24 opacity-30">
                       <Activity size={64} className="mx-auto mb-4 text-slate-300" />
                       <p className="font-black uppercase tracking-[0.3em] text-xs text-slate-400 italic">No Patients In Local Zone</p>
                    </div>
                  )}
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showRegistrationModal && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xl">
             <motion.div
               initial={{ opacity: 0, scale: 0.95, y: 30 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.95, y: 30 }}
               className="bg-white p-8 md:p-14 rounded-[3rem] border border-slate-200/60 w-full max-w-2xl relative max-h-[90vh] overflow-y-auto shadow-2xl"
             >
                <button onClick={() => setShowRegistrationModal(false)} className="absolute top-8 right-8 p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all text-slate-400">
                   <X size={24} />
                </button>
                <div className="mb-10">
                   <h3 className="text-3xl font-black uppercase mb-1 text-slate-900 italic tracking-tighter">Registrasi <span className="text-rose-600 italic">Cepat UGD</span></h3>
                   <p className="text-slate-400 text-[10px] font-black tracking-widest uppercase mt-1">Input Data Dasar & Triase Prioritas</p>
                </div>
                 <form onSubmit={handleRegisterUGD} className="space-y-8">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nama Pasien</label>
                          <input 
                            required
                            placeholder="Sesuai Identitas"
                            value={newPatient.name}
                            onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                            className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 ring-rose-500/20 transition-all text-xs font-black uppercase tracking-widest text-slate-700 font-mono" 
                          />
                      </div>
                      <div className="space-y-3">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Tanggal Lahir</label>
                          <input 
                            required
                            type="date"
                            value={newPatient.dob}
                            onChange={(e) => setNewPatient({...newPatient, dob: e.target.value})}
                            className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 ring-rose-500/20 transition-all text-xs font-black uppercase tracking-widest text-slate-700" 
                          />
                      </div>
                   </div>

                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">HR (BPM)</label>
                          <input type="number" value={newPatient.hr} onChange={e => setNewPatient({...newPatient, hr: e.target.value})} className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs font-bold" />
                      </div>
                      <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">SpO2 (%)</label>
                          <input type="number" value={newPatient.spo2} onChange={e => setNewPatient({...newPatient, spo2: e.target.value})} className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs font-bold" />
                      </div>
                      <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Temp (°C)</label>
                          <input type="number" step="0.1" value={newPatient.temp} onChange={e => setNewPatient({...newPatient, temp: e.target.value})} className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs font-bold" />
                      </div>
                      <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">BP (mmHg)</label>
                          <input placeholder="120/80" value={newPatient.bp} onChange={e => setNewPatient({...newPatient, bp: e.target.value})} className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs font-bold" />
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Jenis Kelamin</label>
                          <select 
                            value={newPatient.gender}
                            onChange={(e) => setNewPatient({...newPatient, gender: e.target.value})}
                            className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 ring-rose-500/20 transition-all text-xs font-black uppercase tracking-widest text-slate-700 appearance-none bg-transparent"
                          >
                            <option>Laki-laki</option>
                            <option>Perempuan</option>
                          </select>
                      </div>
                      <div className="space-y-3">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Tanggal Lahir</label>
                          <input 
                            required
                            type="date"
                            value={newPatient.dob}
                            onChange={(e) => setNewPatient({...newPatient, dob: e.target.value})}
                            className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 ring-rose-500/20 transition-all text-xs font-black uppercase tracking-widest text-slate-700" 
                          />
                      </div>
                   </div>

                   <div className="space-y-3">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Prioritas Triase</label>
                       <div className="flex gap-4">
                          <select 
                            value={newPatient.triageLevel}
                            onChange={(e) => setNewPatient({...newPatient, triageLevel: e.target.value})}
                            className="flex-1 bg-slate-50 p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 ring-rose-500/20 transition-all text-xs font-black uppercase tracking-widest text-slate-700 appearance-none bg-transparent"
                          >
                            <option value="Red" className="text-rose-600">🔴 MERAH (Resusitasi)</option>
                            <option value="Yellow" className="text-amber-600">🟡 KUNING (Urgent)</option>
                            <option value="Green" className="text-emerald-600">🟢 HIJAU (Non-Urgent)</option>
                          </select>
                          <button 
                            type="button"
                            onClick={handleAiTriage}
                            className="px-8 bg-slate-900 text-white rounded-[1.5rem] flex items-center justify-center gap-3 hover:bg-primary transition-all active:scale-95 shadow-xl shadow-slate-200"
                          >
                            <BrainCircuit size={20} />
                            <span className="text-[10px] font-black uppercase">Saran AI</span>
                          </button>
                       </div>
                   </div>

                   <div className="space-y-3">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Keluhan Utama</label>
                       <textarea 
                          required
                          value={newPatient.complaint}
                          onChange={(e) => setNewPatient({...newPatient, complaint: e.target.value})}
                          placeholder="Deskripsi singkat kondisi pasien..."
                          className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 ring-rose-500/20 transition-all text-xs font-black uppercase tracking-widest text-slate-700 h-32 resize-none" 
                       />
                   </div>

                   <button 
                    type="submit"
                    className="w-full bg-rose-600 text-white py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm shadow-xl shadow-rose-200 hover:shadow-glow transition-all active:scale-95 flex items-center justify-center gap-4"
                   >
                       Daftarkan & Kirim ke Triase
                       <ChevronRight size={20} />
                   </button>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>


      <AnimatePresence>
        {bedSelectOpen && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xl">
             <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.95 }}
               className="bg-white p-12 rounded-[3.5rem] border border-slate-200/60 w-full max-w-lg shadow-2xl"
             >
                <div className="mb-10">
                   <h3 className="text-2xl font-black uppercase text-slate-900 italic tracking-tighter">Pilih Bangsal <span className="text-primary italic">Inap</span></h3>
                   <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">Pasien: {bedSelectOpen.patientName}</p>
                </div>
                <div className="space-y-4">
                  {useAppStore.getState().wards.map(w => (
                    <button 
                      key={w.id}
                      onClick={() => setSelectedWard(w.id)}
                      className={cn(
                        "w-full p-6 rounded-2xl border transition-all text-left group flex items-center justify-between",
                        selectedWard === w.id ? "border-primary bg-primary/5 shadow-inner" : "border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-200"
                      )}
                    >
                       <div className="flex flex-col">
                          <span className={cn("font-black uppercase text-xs tracking-tight", selectedWard === w.id ? "text-primary" : "text-slate-700")}>{w.name}</span>
                          <span className="text-[10px] font-black uppercase text-slate-400 mt-1">Status: OK</span>
                       </div>
                       <div className="flex flex-col items-end">
                          <span className="text-xs font-black text-slate-900 tracking-tighter">{w.occupied}/{w.capacity}</span>
                          <span className="text-[9px] font-black uppercase text-slate-400">BED TERISI</span>
                       </div>
                    </button>
                  ))}
                  <button 
                    onClick={() => handleTransferToInpatient(bedSelectOpen.patientId)}
                    className="w-full bg-primary text-white py-6 rounded-[2rem] font-black uppercase tracking-widest text-xs mt-6 shadow-xl shadow-primary/20 hover:shadow-glow transition-all active:scale-95"
                  >
                    Konfirmasi Transfer Rawat Inap
                  </button>
                  <button 
                    onClick={() => setBedSelectOpen(null)}
                    className="w-full py-4 text-[10px] font-black uppercase text-slate-400 hover:text-slate-600 transition-colors tracking-[0.2em]"
                  >
                    Batal / Kembali
                  </button>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

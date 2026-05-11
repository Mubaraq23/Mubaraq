import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Heart, Thermometer, Wind, AlertTriangle, Play, X, Siren, Plus } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { cn } from '../../lib/utils';
import { useAppStore } from '../../store/useAppStore';

const icuPatients = [
  { id: 'BED-01', name: 'Siti Aminah', hr: 78, bp: '120/80', spo2: 98, temp: 36.5, trend: [65, 68, 72, 75, 78, 76] },
  { id: 'BED-02', name: 'Ketut Widarta', hr: 110, bp: '145/95', spo2: 92, temp: 38.2, trend: [95, 100, 105, 110, 115, 110], critical: true },
  { id: 'BED-03', name: 'Made Putra', hr: 62, bp: '110/70', spo2: 99, temp: 36.7, trend: [60, 62, 64, 62, 60, 62] },
];

const BedMonitor = ({ patient, onMove }: { patient: any; onMove: (id: string, stage: any, loc: any) => void }) => (
  <motion.div 
    layout
    className={cn(
      "bg-white p-7 rounded-[3rem] border transition-all duration-500 shadow-sm hover:shadow-xl",
      patient.critical || patient.status === 'Critical' ? "border-rose-200 bg-rose-50/30 shadow-[0_0_40px_rgba(244,63,94,0.1)]" : "border-slate-200/60"
    )}
  >
    <div className="flex items-start justify-between mb-8">
      <div className="flex items-center gap-5">
        <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 border border-slate-100 flex items-center justify-center text-primary uppercase font-black text-xs italic shadow-inner">
          {patient.id.split('-').pop()}
        </div>
        <div>
          <h3 className="font-black text-xl text-slate-900 tracking-tighter uppercase italic">{patient.name}</h3>
          <div className="flex items-center gap-3 mt-2">
             <div className={cn("w-2 h-2 rounded-full shadow-sm", (patient.critical || patient.status === 'Critical') ? "bg-rose-500 animate-ping" : "bg-emerald-500")} />
             <span className={cn(
               "text-[10px] font-black uppercase tracking-widest leading-none px-3 py-1 rounded-full",
               (patient.critical || patient.status === 'Critical') ? "bg-rose-100 text-rose-600" : "bg-emerald-100 text-emerald-600"
             )}>
               {(patient.critical || patient.status === 'Critical') ? "Critical" : "Stable"}
             </span>
          </div>
        </div>
      </div>
      <div className="text-right">
         <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1 italic">Bed Node</p>
         <p className="text-[10px] font-black text-primary bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">{patient.id}</p>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-4 mb-8">
      <div className="bg-slate-50 p-5 rounded-[2rem] border border-slate-100 flex items-center gap-4 group hover:bg-white hover:shadow-lg transition-all duration-500">
        <div className={cn("p-3 rounded-2xl", (patient.critical || patient.status === 'Critical') ? "bg-rose-100 text-rose-500 animate-pulse" : "bg-emerald-100 text-emerald-500")}>
          <Heart size={20} />
        </div>
        <div>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Detak Jantung</p>
          <p className="text-2xl font-black text-slate-900 tracking-tighter">{patient.vitals?.hr || 78} <span className="text-xs font-bold text-slate-400 uppercase ml-1">bpm</span></p>
        </div>
      </div>
      <div className="bg-slate-50 p-5 rounded-[2rem] border border-slate-100 flex items-center gap-4 group hover:bg-white hover:shadow-lg transition-all duration-500">
        <div className="p-3 rounded-2xl bg-sky-100 text-sky-500">
          <Wind size={20} />
        </div>
        <div>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">SpO2</p>
          <p className="text-2xl font-black text-slate-900 tracking-tighter">{patient.vitals?.spo2 || 98} <span className="text-xs font-bold text-slate-400 uppercase ml-1">%</span></p>
        </div>
      </div>
    </div>

    <div className="h-28 w-full relative px-2 mb-8 bg-slate-50/50 rounded-[2rem] border border-slate-100 overflow-hidden flex items-center">
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={Array.from({ length: 20 }).map((_, i) => ({ t: i, v: 60 + Math.random() * 20 }))}>
          <defs>
             <linearGradient id="colorWave" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={patient.critical || patient.status === 'Critical' ? "#f43f5e" : "#2563eb"} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={patient.critical || patient.status === 'Critical' ? "#f43f5e" : "#2563eb"} stopOpacity={0}/>
             </linearGradient>
          </defs>
          <Area 
            type="monotone" 
            dataKey="v" 
            stroke={(patient.critical || patient.status === 'Critical') ? "#f43f5e" : "#2563eb"} 
            fill="url(#colorWave)" 
            strokeWidth={3} 
            animationDuration={1000}
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="absolute top-4 right-6 flex items-center gap-2">
         <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
         <span className="text-[10px] font-black text-primary uppercase tracking-widest italic">Live Waveform</span>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => onMove(patient.id, 'Rawat Inap', 'Rawat Inap')}
          className="bg-slate-50 border border-slate-100 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 transition-all shadow-sm"
        >
           Rawat Inap
        </button>
        <button 
          onClick={() => onMove(patient.id, 'Penunjang', 'Radiologi')}
          className="bg-slate-50 border border-slate-100 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
        >
           Radiologi
        </button>
        <button 
          onClick={() => onMove(patient.id, 'Meninggal' as any, 'Kamar Jenazah')}
          className="bg-slate-900 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 border border-slate-800 hover:bg-rose-950 hover:text-rose-400 transition-all shadow-lg"
        >
           Km. Jenazah
        </button>
        <button 
          onClick={() => onMove(patient.id, 'Pulang', 'Home')}
          className="bg-white border border-slate-200 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-900 hover:bg-slate-50 transition-all shadow-sm"
        >
           Selesai
        </button>
    </div>
  </motion.div>
);

export const SmartICU = () => {
  const { patients, movePatient, icuBeds, updateIcuBedStatus, addTreatment } = useAppStore();
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);

  const icuPatientsInStore = patients.filter(p => p.location === 'ICU' || p.stage === 'Rawat Inap');
  
  const handleMoveWithLog = (patientId: string, stage: any, location: string) => {
    const patient = patients.find(p => p.id === patientId);
    if (!patient) return;

    const treatment = {
      id: `TR-MOVE-${Date.now()}`,
      name: `Transfer Unit: ${location}`,
      category: 'Lainnya' as const,
      date: new Date().toLocaleString(),
      provider: 'ICU coordinator',
      notes: `Pasien dipindahkan dari ICU ke ${location} (Tahap: ${stage}).`
    };

    addTreatment(patientId, treatment);
    movePatient(patientId, stage, location);
    
    // Find bed and free it if it was an ICU bed
    const bed = icuBeds.find(b => b.status === 'Occupied' && patients.some(p => p.id === patientId && p.location === 'ICU'));
    if (bed) {
      updateIcuBedStatus(bed.id, 'Available');
    }
  };

  const occupancyRate = Math.round((icuBeds.filter(b => b.status === 'Occupied').length / icuBeds.length) * 100);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2 uppercase italic tracking-tighter">Smart <span className="text-primary italic">ICU & NICU</span></h1>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em]">Monitoring Pasien IoT Real-time & Prediksi Perburukan Kondisi</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="bg-white px-8 py-4 rounded-[2rem] border border-slate-200 flex items-center gap-6 shadow-sm">
             <div>
                <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1 italic">Bed Occupancy</p>
                <div className="flex items-center gap-3">
                   <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${occupancyRate}%` }} />
                   </div>
                   <span className="text-xs font-black text-slate-900 tracking-tighter">{occupancyRate}%</span>
                </div>
             </div>
          </div>
          <button 
             onClick={() => alert("Form Registrasi ICU Baru Terbuka")}
             className="bg-primary text-white px-10 py-5 rounded-[2rem] flex items-center justify-center gap-3 transition-all font-black uppercase text-xs tracking-widest shadow-xl shadow-primary/20 hover:shadow-glow hover:-translate-y-1 active:scale-95"
          >
             <Plus size={20} /> Pasien ICU Baru
          </button>
          <button 
             onClick={() => setIsEmergencyActive(!isEmergencyActive)}
             className={cn(
               "px-10 py-5 rounded-[2rem] flex items-center justify-center gap-3 transition-all font-black uppercase text-xs tracking-widest border-2",
               isEmergencyActive ? "bg-rose-600 border-rose-500 text-white shadow-2xl shadow-rose-900/40" : "bg-white border-slate-200 text-slate-400 hover:bg-slate-50"
             )}
          >
            <Siren size={20} className={isEmergencyActive ? "animate-pulse" : ""} />
            {isEmergencyActive ? "CODE BLUE AKTIF" : "KODE BIRU"}
          </button>
        </div>
      </div>

      {/* Bed Grid Status */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
         {icuBeds.map(bed => (
           <div key={bed.id} className={cn(
             "p-4 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all",
             bed.status === 'Occupied' ? "bg-primary/5 border-primary/20 text-primary shadow-inner" :
             bed.status === 'Maintenance' ? "bg-amber-50 border-amber-200 text-amber-600" :
             "bg-white border-slate-100 text-slate-300"
           )}>
              <span className="text-[10px] font-black uppercase tracking-widest">{bed.name}</span>
              <div className={cn(
                "w-2 h-2 rounded-full",
                bed.status === 'Occupied' ? "bg-primary animate-pulse" :
                bed.status === 'Maintenance' ? "bg-amber-500" : "bg-slate-200"
              )} />
              <span className="text-[8px] font-black uppercase tracking-tighter opacity-70">{bed.status}</span>
           </div>
         ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {icuPatientsInStore.map((p) => (
          <BedMonitor key={p.id} patient={p} onMove={handleMoveWithLog} />
        ))}
        
        {icuPatientsInStore.length === 0 && (
          <div className="lg:col-span-3 py-32 text-center bg-white rounded-[4rem] border border-slate-200/60 shadow-sm relative overflow-hidden">
             <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#2563eb 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }} />
             <Activity size={80} className="mx-auto mb-8 text-slate-100" />
             <p className="font-black uppercase tracking-[0.3em] text-slate-300 italic">Tidak ada pasien aktif di unit intensif</p>
          </div>
        )}

        <motion.div 
          whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
          className="bg-slate-50 p-10 rounded-[4rem] border border-slate-200 border-dashed flex flex-col items-center justify-center text-slate-400 cursor-pointer group hover:bg-white hover:border-primary transition-all duration-500 h-full min-h-[450px]"
        >
          <div className="w-24 h-24 rounded-[2.5rem] border-2 border-dashed border-slate-200 flex items-center justify-center mb-8 group-hover:border-primary group-hover:text-primary transition-all duration-500 group-hover:rotate-12 bg-white shadow-inner">
             <Plus size={48} />
          </div>
          <h3 className="font-black uppercase tracking-[0.2em] text-xs text-slate-900 italic">Tambah Node Bed</h3>
          <p className="text-[10px] font-bold mt-4 text-slate-400 tracking-widest uppercase">IOT-GATEWAY-V8 SIAP</p>
          <div className="mt-8 flex gap-1.5">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse delay-75" />
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse delay-150" />
          </div>
        </motion.div>
      </div>

      {/* Code Blue Overlay */}
      <AnimatePresence>
        {isEmergencyActive && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] pointer-events-none flex items-center justify-center p-20"
          >
             <div className="absolute inset-0 bg-rose-600/30 backdrop-blur-md animate-pulse" />
             <div className="relative font-black text-[12vw] text-white leading-none tracking-tighter uppercase whitespace-nowrap opacity-20 italic">
                CODE BLUE • 
             </div>
             <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute bg-white p-12 rounded-[5rem] shadow-[0_0_100px_rgba(225,29,72,0.6)] flex flex-col items-center border-4 border-rose-500"
              >
                <div className="bg-rose-500 p-8 rounded-full text-white mb-8">
                   <Siren size={80} className="animate-bounce" />
                </div>
                <h2 className="text-6xl font-black text-rose-600 uppercase italic tracking-tighter">Peringatan <span className="text-slate-900 italic uppercase">Code Blue</span></h2>
                <p className="text-xl font-black text-slate-400 uppercase tracking-widest mt-4">Tim Resusitasi Segera Menuju Ruang ICU</p>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

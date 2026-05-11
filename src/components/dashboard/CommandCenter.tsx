import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Activity, 
  Ambulance, 
  Clock, 
  ShieldCheck, 
  TrendingUp,
  BrainCircuit, 
  AlertCircle,
  Plus,
  ArrowRight,
  X, 
  Mail, 
  Phone, 
  Hash, 
  Stethoscope, 
  Search, 
  Filter
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { cn } from '../../lib/utils';
import { useAppStore, type Doctor } from '../../store/useAppStore';
import { AnimatePresence } from 'framer-motion';

const data = [
  { name: '00:00', value: 45, load: 30 },
  { name: '04:00', value: 30, load: 25 },
  { name: '08:00', value: 75, load: 60 },
  { name: '12:00', value: 90, load: 85 },
  { name: '16:00', value: 85, load: 70 },
  { name: '20:00', value: 65, load: 50 },
];

const DigitalClock = () => {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col items-end justify-center px-10 py-6 bg-slate-900 text-white rounded-[3rem] border border-slate-800 shadow-2xl relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
        <Clock size={80} />
      </div>
      <div className="relative z-10">
        <div className="flex items-baseline gap-3">
          <span className="text-5xl font-black tracking-tighter text-white font-mono tabular-nums">
            {time.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
          <div className="flex flex-col">
            <span className="text-xs font-black text-primary uppercase tracking-[0.2em] italic animate-pulse">Live</span>
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest leading-none">Sync</span>
          </div>
        </div>
        <div className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] italic mt-2 text-right">
          {time.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-blue-500 to-purple-500 opacity-50" />
    </motion.div>
  );
};

const StatCard = ({ title, value, icon: Icon, trend, color, subtitle }: any) => (
  <motion.div 
    whileHover={{ y: -8, scale: 1.02 }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white p-8 rounded-[3rem] border border-slate-200 relative overflow-hidden group shadow-md hover:shadow-2xl transition-all duration-500"
  >
    <div className={cn("absolute -top-12 -right-12 w-36 h-36 blur-[60px] opacity-20 rounded-full transition-all group-hover:opacity-30 group-hover:scale-125", color)} />
    <div className="flex items-start justify-between relative z-10">
      <div className="space-y-2">
        <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em] mb-2 italic flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-primary transition-colors" />
          {title}
        </p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-5xl font-black tracking-tighter text-slate-950 group-hover:text-primary transition-colors leading-none">{value}</h3>
          {subtitle && <span className="text-xs font-black text-slate-400 uppercase italic tracking-widest">{subtitle}</span>}
        </div>
        <div className="flex items-center gap-3 pt-3">
          <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 text-xs font-black">
            <TrendingUp size={12} strokeWidth={3} />
            <span>{trend}</span>
          </div>
          <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest animate-pulse">Syncing...</span>
        </div>
      </div>
      <div className={cn(
        "w-16 h-16 rounded-2xl flex items-center justify-center transition-all bg-slate-50 border border-slate-200 group-hover:rotate-12 group-hover:shadow-xl group-hover:scale-110", 
        color ? `text-slate-950` : 'text-primary'
      )}>
        <Icon size={28} strokeWidth={3} />
      </div>
    </div>
  </motion.div>
);

export const CommandCenter = () => {
  const { patients, queues, setActiveModule, userRole, doctors, addDoctor, deleteDoctor, polys, shifts } = useAppStore();
  const [isDoctorModalOpen, setIsDoctorModalOpen] = React.useState(false);
  const [newDoctor, setNewDoctor] = React.useState<Partial<Doctor>>({
    name: '',
    specialization: 'Dokter Umum',
    sip: '',
    contact: '',
    email: ''
  });

  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const validateDoctor = () => {
    const newErrors: Record<string, string> = {};
    if (newDoctor.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newDoctor.email)) {
      newErrors.email = "Format email tidak valid";
    }
    if (newDoctor.sip && !/^SIP\/[A-Za-z0-9-/]+\/\d{4}$/.test(newDoctor.sip)) {
      newErrors.sip = "Format SIP tidak valid (Contoh: SIP/001/2024)";
    }
    if (newDoctor.contact && !/^(08|\+62)\d{8,12}$/.test(newDoctor.contact)) {
      newErrors.contact = "Nomor telepon tidak valid";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateDoctor()) return;
    const doctor: Doctor = {
      ...newDoctor as Doctor,
      id: `D${Date.now()}`,
      status: 'Active'
    };
    addDoctor(doctor);
    setIsDoctorModalOpen(false);
    setNewDoctor({ name: '', specialization: 'Dokter Umum', sip: '', contact: '', email: '' });
    setErrors({});
  };

  const getRoleStats = () => {
    const waitingQueues = queues.filter(q => q.status === 'Waiting').length;
    const criticalPatients = patients.filter(p => p.status === 'Critical').length;
    const occupiedInpatient = patients.filter(p => p.stage === 'Rawat Inap').length;
    const activeDoctors = doctors.filter(d => d.status === 'Active').length;
    const pendingBillings = useAppStore.getState().billings.filter(b => b.status === 'Unpaid').length;
    
    switch(userRole) {
      case 'Doctor':
        return [
          { title: "Pasien Antrean", value: waitingQueues.toString(), subtitle: "Orang", icon: Clock, trend: waitingQueues > 5 ? "+High" : "Normal", color: "bg-primary" },
          { title: "Pasien Kritis", value: criticalPatients.toString(), subtitle: "Emergency", icon: AlertCircle, trend: criticalPatients > 2 ? "High Alert" : "Safe", color: "bg-rose-500" },
          { title: "Occupancy Inap", value: occupiedInpatient.toString(), subtitle: "BEDS", icon: Activity, trend: "Live", color: "bg-indigo-500" },
          { title: "Konsultasi AI", value: "Active", subtitle: "Diagnostic", icon: BrainCircuit, trend: "Online", color: "bg-emerald-500" },
        ];
      case 'Finance':
        const totalRevenue = useAppStore.getState().billings.reduce((acc, b) => b.status === 'Paid' ? acc + b.amount : acc, 0);
        return [
          { title: "Tagihan Pending", value: pendingBillings.toString(), subtitle: "Bills", icon: Clock, trend: pendingBillings > 0 ? "Pending" : "Cleared", color: "bg-amber-500" },
          { title: "Total Revenue", value: `Rp ${(totalRevenue/1000000).toFixed(1)}M`, subtitle: "Income", icon: TrendingUp, trend: "+15.2%", color: "bg-emerald-500" },
          { title: "Pasien Billing", value: patients.filter(p => p.stage === 'Billing').length.toString(), subtitle: "Checkout", icon: Users, trend: "Live", color: "bg-primary" },
          { title: "System Health", value: "Secure", subtitle: "Blockchain", icon: ShieldCheck, trend: "Stable", color: "bg-slate-900" },
        ];
      case 'Nurse':
        return [
          { title: "Bed Occupancy", value: occupiedInpatient.toString(), subtitle: "Inpatient", icon: Activity, trend: "High", color: "bg-blue-500" },
          { title: "Vitals Check", value: patients.filter(p => p.stage === 'Pemeriksaan').length.toString(), subtitle: "Required", icon: Activity, trend: "Pending", color: "bg-orange-500" },
          { title: "Staff on Duty", value: shifts.filter(s => s.status === 'On Duty').length.toString(), subtitle: "Staff", icon: Users, trend: "Live", color: "bg-emerald-500" },
          { title: "Emergency", value: criticalPatients.toString(), subtitle: "Alert", icon: Ambulance, trend: criticalPatients > 0 ? "Critical" : "None", color: "bg-rose-500" },
        ];
      default:
        const totalPatients = patients.length;
        return [
          { title: "Total Pasien", value: totalPatients.toString(), subtitle: "Aktif", icon: Users, trend: "+12.5%", color: "bg-primary" },
          { title: "Beban Antrean", value: waitingQueues.toString(), subtitle: "Queue", icon: Clock, trend: waitingQueues > 10 ? "Heavy" : "Light", color: "bg-indigo-500" },
          { title: "Status Gawat", value: criticalPatients.toString(), subtitle: "Cases", icon: Ambulance, trend: criticalPatients > 0 ? "Priority" : "None", color: "bg-rose-500" },
          { title: "A Otonom", value: "Active", subtitle: "AI", icon: BrainCircuit, trend: "Sistem OK", color: "bg-emerald-500" },
        ];
    }
  };

  const stats = getRoleStats();
  const stages = ['Pendaftaran', 'Triase', 'Pemeriksaan', 'Penunjang', 'Rawat Inap', 'Farmasi', 'Billing', 'Pulang'] as const;

  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Patient Flow Pipeline */}
      <div className="bg-white p-10 rounded-[3rem] border border-slate-200/50 hidden md:block shadow-sm relative group overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 group-hover:opacity-10 transition-all pointer-events-none">
          <TrendingUp size={160} />
        </div>
        <h3 className="text-xs font-black uppercase text-slate-400 tracking-[0.25em] mb-12 flex items-center gap-3 italic">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Pipeline Arus Pelayanan (Live Monitoring)
        </h3>
        <div className="flex justify-between items-start relative gap-2">
          {stages.map((stage, i) => {
            const count = patients.filter(p => p.stage === stage).length;
            return (
              <div key={stage} className="flex-1 flex flex-col items-center relative group">
                {i < stages.length - 1 && (
                  <div className="absolute top-5 left-1/2 w-full h-[1px] bg-slate-100 z-0" />
                )}
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm relative z-10 mb-5 transition-all border shadow-sm",
                  count > 0 
                    ? "bg-slate-900 text-white shadow-xl shadow-slate-200 scale-110 border-slate-900" 
                    : "bg-white text-slate-300 border-slate-100 hover:border-primary/20"
                )}>
                  {count > 0 ? (
                    <motion.span initial={{ scale: 0.8 }} animate={{ scale: 1 }}>{count}</motion.span>
                  ) : (
                    <span className="opacity-40">{count}</span>
                  )}
                </div>
                <p className={cn(
                  "text-[10px] font-black uppercase tracking-widest text-center italic transition-colors",
                  count > 0 ? "text-slate-900" : "text-slate-300"
                )}>{stage}</p>
                {count > 0 && <div className="absolute top-0 right-3 w-3 h-3 bg-primary rounded-full border-2 border-white animate-bounce shadow-glow" />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pt-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-950 text-white text-[11px] font-black uppercase tracking-[0.25em] shadow-2xl shadow-slate-300 italic border border-slate-800">
              <ShieldCheck size={16} className="text-emerald-400" />
              OS: MUBARAQ 4.0 [PRO]
            </div>
            <div className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-black uppercase tracking-[0.25em] italic">
               <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-glow shadow-emerald-400" />
               Quantum Node Active
            </div>
          </div>
          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-slate-950 uppercase italic leading-[0.8]"
          >
            Command <span className="text-primary not-italic inline-block hover:rotate-2 transition-transform cursor-crosshair">Center</span><span className="text-primary">.</span>
          </motion.h1>
          <p className="text-slate-500 text-xs font-black uppercase tracking-[0.5em] italic ml-3 opacity-70">Sistem Monitoring Pelayanan Medis Terintegrasi</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
          <DigitalClock />
          <div className="flex gap-4">
            <button 
              onClick={() => setIsDoctorModalOpen(true)}
              className="bg-white border-2 border-slate-100 px-8 py-5 rounded-[2.5rem] flex items-center gap-4 hover:bg-slate-950 hover:text-white hover:border-slate-950 transition-all group shadow-xl shadow-slate-100 active:scale-95"
            >
              <Stethoscope size={22} className="text-primary group-hover:rotate-12 transition-transform" />
              <div className="text-left">
                <span className="font-black text-xs uppercase tracking-[0.2em] block">Registrasi</span>
                <span className="text-[10px] font-black uppercase text-slate-400 group-hover:text-slate-300">Medis Baru</span>
              </div>
            </button>
            <button 
              onClick={() => setActiveModule('patients')}
              className="bg-primary text-white border-2 border-primary px-10 py-5 rounded-[2.5rem] flex items-center gap-4 hover:shadow-glow hover:scale-105 transition-all group shadow-2xl shadow-primary/30 active:scale-95"
            >
              <Plus size={22} strokeWidth={4} />
              <div className="text-left">
                <span className="font-black text-xs uppercase tracking-[0.3em] block">Pasien Baru</span>
                <span className="text-[10px] font-black uppercase text-white/60">Registrasi</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <StatCard key={i} title={s.title} value={s.value} icon={s.icon} trend={s.trend} color={s.color} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Real-time Load Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white p-10 rounded-[4rem] border border-slate-200/50 overflow-hidden shadow-sm flex flex-col group hover:shadow-xl transition-all duration-700"
        >
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-3xl font-black uppercase text-slate-950 tracking-tighter italic">Load <span className="text-primary not-italic">Distribution</span></h3>
              <p className="text-slate-400 text-[10px] font-black uppercase mt-1 tracking-[0.2em] italic">Analisis Kapasitas Pelayanan Real-time</p>
            </div>
          </div>
          
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stages.map(stage => ({
                name: stage,
                count: patients.filter(p => p.stage === stage).length
              }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#cbd5e1" 
                  axisLine={false} 
                  tickLine={false} 
                  fontSize={10} 
                  fontWeight={900} 
                  tick={{ fill: '#94a3b8' }}
                  textAnchor="end"
                  interval={0}
                  angle={-45}
                  height={80}
                />
                <YAxis stroke="#cbd5e1" axisLine={false} tickLine={false} fontSize={10} fontWeight={900} tick={{ fill: '#94a3b8' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ backgroundColor: '#020617', border: 'none', borderRadius: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', padding: '20px' }} 
                  itemStyle={{ fontWeight: 900, fontSize: '14px', color: '#60a5fa' }}
                  labelStyle={{ fontWeight: 900, marginBottom: '8px', fontSize: '11px', textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.1em' }}
                />
                <Bar dataKey="count" radius={[12, 12, 0, 0]}>
                  {stages.map((_, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index % 2 === 0 ? '#2563eb' : '#3b82f6'} 
                      fillOpacity={0.9} 
                      className="hover:fill-primary transition-all duration-300"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-50 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: 'Antrean', value: (queues.filter(q => q.status === 'Waiting').length / Math.max(1, queues.length) * 100).toFixed(0), color: '#ef4444' },
              { name: 'Selesai', value: (queues.filter(q => q.status === 'Completed').length / Math.max(1, queues.length) * 100).toFixed(0), color: '#10b981' },
              { name: 'Kritis', value: (patients.filter(p => p.status === 'Critical').length / Math.max(1, patients.length) * 100).toFixed(0), color: '#f59e0b' },
              { name: 'Inap', value: (patients.filter(p => p.stage === 'Rawat Inap').length / Math.max(1, patients.length) * 100).toFixed(0), color: '#3b82f6' },
            ].map((dept) => (
              <div key={dept.name} className="bg-slate-50/50 p-5 rounded-3xl border border-slate-100 group-hover:bg-white transition-colors">
                <p className="text-[10px] font-black text-slate-400 uppercase mb-3 ml-1 tracking-widest italic">{dept.name}</p>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-black text-slate-900 tracking-tighter">{dept.value}%</span>
                  <div className="w-1.5 h-10 bg-slate-100 rounded-full overflow-hidden">
                    <div className="w-full bg-primary" style={{ height: `${dept.value}%`, backgroundColor: dept.color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Side Panels */}
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 rounded-[3.5rem] border border-slate-200/50 shadow-sm group hover:shadow-xl transition-all duration-700"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xs font-black uppercase text-slate-900 tracking-[0.2em] flex items-center gap-3 italic">
                <div className="w-2 h-2 rounded-full bg-primary" /> Poliklinik Aktif
              </h3>
              <button className="p-2.5 hover:bg-slate-50 rounded-2xl transition-all border border-transparent hover:border-slate-100">
                <Plus size={16} className="text-slate-400" />
              </button>
            </div>
            <div className="space-y-4">
              {polys.slice(0, 5).map((p) => (
                <div key={p.id} onClick={() => setActiveModule('patients')} className="flex items-center justify-between p-5 rounded-[1.8rem] bg-slate-50/50 border border-slate-100 hover:bg-white hover:border-primary/20 transition-all cursor-pointer group">
                  <span className="font-black text-xs text-slate-900 uppercase tracking-tight italic">{p.name}</span>
                  <span className="text-[10px] font-black px-3 py-1.5 bg-emerald-500 text-white rounded-lg uppercase tracking-widest shadow-sm shadow-emerald-200">Online</span>
                </div>
              ))}
              {polys.length === 0 && (
                <p className="text-[10px] text-slate-400 font-black uppercase text-center py-4">Belum ada poli aktif</p>
              )}
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.1 }}
             className="bg-white p-10 rounded-[3.5rem] border border-slate-200/50 shadow-sm relative group overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-125 transition-transform pointer-events-none">
              <Clock size={120} />
            </div>
            <h3 className="text-xs font-black uppercase text-slate-900 tracking-[0.2em] mb-8 flex items-center gap-3 italic">
              <Clock size={16} className="text-amber-500" /> Piket Hari Ini
            </h3>
            <div className="space-y-6">
              {shifts.filter(s => s.status === 'On Duty').slice(0, 3).map((s, i) => (
                <div key={i} className="flex items-center gap-5 group/item">
                  <div className="w-12 h-12 rounded-[1.2rem] bg-slate-50 border border-slate-100 flex items-center justify-center font-black text-primary text-sm uppercase shadow-inner group-hover/item:rotate-12 transition-transform">
                    {s.name[0]}
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-950 uppercase tracking-tighter italic">{s.name}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">{s.unit}</p>
                  </div>
                </div>
              ))}
              {shifts.filter(s => s.status === 'On Duty').length === 0 && (
                <p className="text-[10px] text-slate-400 font-black uppercase text-center py-4">Tidak ada staff piket</p>
              )}
            </div>
            <button 
              onClick={() => setActiveModule('scheduling')}
              className="w-full mt-10 py-5 rounded-[1.8rem] border border-slate-200 text-xs font-black uppercase text-slate-500 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all tracking-[0.2em] italic"
            >
              Manajemen Shift
            </button>
          </motion.div>
        </div>
      </div>

      {/* Doctor Registration Modal */}
      <AnimatePresence>
        {isDoctorModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#020617]/80 backdrop-blur-xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white p-12 rounded-[4rem] border border-slate-200/50 w-full max-w-xl shadow-3xl overflow-hidden relative"
            >
               <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                 <Stethoscope size={240} />
               </div>

               <div className="flex justify-between items-start mb-10 relative z-10">
                  <div className="space-y-2">
                    <div className="px-4 py-1.5 bg-primary/10 rounded-full text-primary text-[10px] font-black uppercase tracking-[0.3em] inline-block mb-2">
                      Medical Personnel Onboarding
                    </div>
                    <h3 className="text-4xl font-black uppercase tracking-tighter text-slate-950 italic leading-none">Registrasi <span className="text-primary not-italic">Operator Medis</span></h3>
                    <p className="text-xs text-slate-400 font-black uppercase tracking-[0.2em] italic">Otentikasi Jaringan Rumah Sakit Mubaraq</p>
                  </div>
                  <button onClick={() => setIsDoctorModalOpen(false)} className="p-4 hover:bg-slate-50 rounded-3xl transition-all text-slate-400 hover:text-rose-500 border border-transparent hover:border-slate-100"><X /></button>
               </div>

               <form onSubmit={handleAddDoctor} className="space-y-8 relative z-10 italic">
                 <div className="space-y-4">
                   <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-[0.2em] block mb-1">Identitas Lengkap & Gelar Akademik</label>
                   <input 
                    required
                    placeholder="E.G. DR. MUBARAQ, SP.JP"
                    value={newDoctor.name}
                    onChange={e => setNewDoctor({...newDoctor, name: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 p-6 rounded-[2rem] font-black placeholder:text-slate-200 outline-none focus:bg-white focus:ring-4 ring-primary/5 transition-all text-xs uppercase tracking-widest shadow-inner h-[68px]"
                   />
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-4">
                     <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-[0.2em] block mb-1">Spesialisasi Klinik</label>
                     <select 
                      value={newDoctor.specialization}
                      onChange={e => setNewDoctor({...newDoctor, specialization: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 p-6 rounded-[2rem] font-black outline-none focus:bg-white focus:ring-4 ring-primary/5 transition-all text-xs appearance-none uppercase tracking-widest h-[68px]"
                     >
                       <option>DOKTER UMUM</option>
                       <option>SP. PENYAKIT DALAM</option>
                       <option>SP. BEDAH SENTRAL</option>
                       <option>SP. JANTUNG (Kardio)</option>
                       <option>SP. ANAK (Pediatri)</option>
                       <option>SP. RADIOLOGI & IMAJING</option>
                     </select>
                   </div>

                   <div className="space-y-4">
                     <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-[0.2em] block mb-1">Nomor Registrasi (SIP)</label>
                     <div className="relative">
                       <Hash size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" />
                       <input 
                        required
                        placeholder="SIP/XXX/YYYY"
                        value={newDoctor.sip}
                        onChange={e => setNewDoctor({...newDoctor, sip: e.target.value})}
                        className={cn(
                          "w-full bg-slate-50 border p-6 pl-14 rounded-[2rem] font-black placeholder:text-slate-200 outline-none focus:bg-white focus:ring-4 ring-primary/5 transition-all text-xs uppercase tracking-widest h-[68px]",
                          errors.sip ? "border-red-500" : "border-slate-100"
                        )}
                       />
                     </div>
                     {errors.sip && <p className="text-[9px] text-red-500 mt-2 ml-6 font-black uppercase tracking-widest">{errors.sip}</p>}
                   </div>
                 </div>

                 <button type="submit" className="w-full bg-slate-950 text-white py-8 rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-[11px] shadow-2xl shadow-slate-200 active:scale-[0.98] transition-all hover:bg-primary hover:shadow-primary/20 mt-6 relative group overflow-hidden">
                    <span className="relative z-10 flex items-center justify-center gap-3 italic">
                       Validasi & Aktifkan Jaringan <ArrowRight size={18} strokeWidth={3} />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity translate-y-full group-hover:translate-y-0 duration-500" />
                 </button>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white p-12 rounded-[4.5rem] border border-slate-200/50 shadow-sm relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-20 opacity-[0.02] pointer-events-none group-hover:scale-110 transition-transform">
           <ShieldCheck size={280} />
        </div>
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-16 gap-10 relative z-10">
          <div>
            <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-slate-950 leading-tight italic">Global Verified <span className="text-primary not-italic">Network</span></h3>
            <p className="text-slate-400 text-xs font-black uppercase tracking-[0.3em] mt-2 italic">Daftar Tenaga Medis Bersertifikat Dalam Jaringan Otonom</p>
          </div>
          <div className="flex bg-slate-50/80 rounded-[2.5rem] border border-slate-100 p-2.5 w-full lg:w-auto shadow-inner">
             <div className="relative flex-1 lg:w-80">
                <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" />
                <input placeholder="Cari Kolega atau Spesialisasi..." className="w-full bg-transparent border-none outline-none pl-16 py-4 text-xs font-black uppercase tracking-[0.2em] placeholder:text-slate-300 italic" />
             </div>
             <button className="px-6 py-4 bg-white border border-slate-100 rounded-[1.8rem] shadow-sm text-slate-400 hover:text-primary transition-all ml-4 group">
               <Filter size={20} className="group-hover:rotate-12 transition-transform" />
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 relative z-10">
          {doctors.map((doc) => (
            <motion.div 
              key={doc.id} 
              whileHover={{ y: -8 }}
              className="p-10 rounded-[3.5rem] bg-white border border-slate-100 relative overflow-hidden group shadow-sm hover:shadow-2xl transition-all duration-700 cursor-pointer"
            >
              <div className="absolute top-8 right-8">
                <div className={cn(
                  "w-2.5 h-2.5 rounded-full border-2 border-white ring-4 ring-white shadow-lg",
                  doc.status === 'Active' ? "bg-emerald-500 shadow-emerald-200" : "bg-slate-300 shadow-slate-100"
                )} />
              </div>
              
              <div className="flex flex-col items-center mb-10 pt-4">
                <div className="w-28 h-28 rounded-[2.8rem] bg-slate-50 border border-slate-100 flex items-center justify-center text-primary font-black text-5xl shadow-inner mb-8 transition-all group-hover:scale-110 group-hover:bg-slate-950 group-hover:text-white duration-500">
                  {(doc.name || '').split(' ')[1]?.[0] || (doc.name || '?')[0]}
                </div>
                <div className="text-center space-y-2">
                  <h4 className="font-black text-slate-950 text-xl line-clamp-1 italic tracking-tight uppercase group-hover:text-primary transition-colors">{doc.name}</h4>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    <div className="px-5 py-1.5 rounded-full bg-slate-50 text-slate-400 text-xs font-black uppercase tracking-[0.3em] border border-slate-100 group-hover:bg-primary/5 group-hover:text-primary group-hover:border-primary/20 transition-all italic">
                      {doc.specialization}
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteDoctor(doc.id);
                      }}
                      className="p-1 px-3 rounded-full bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white transition-all text-xs font-black uppercase tracking-widest border border-rose-100"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-6 pt-8 border-t border-slate-50 relative">
                 <div className="flex flex-col items-center gap-1.5 group/sub">
                    <Hash size={16} className="text-slate-300 group-hover/sub:text-primary transition-colors" />
                    <span className="text-[10px] font-black uppercase text-slate-400 group-hover/sub:text-slate-600 transition-colors">SIP ID</span>
                    <span className="text-[11px] font-mono text-slate-600 font-bold group-hover/sub:text-slate-900">{doc.sip.split('/').pop()}</span>
                 </div>
                 <div className="w-[1px] h-10 bg-slate-100" />
                 <div className="flex flex-col items-center gap-1.5 group/sub">
                    <ShieldCheck size={16} className="text-slate-300 group-hover/sub:text-emerald-500 transition-colors" />
                    <span className="text-[10px] font-black uppercase text-slate-400 group-hover/sub:text-slate-600 transition-colors">Verified</span>
                    <span className="text-[11px] font-mono text-emerald-500 font-black uppercase tracking-tighter">Secure</span>
                 </div>
              </div>
              
              <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-700 -z-10" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

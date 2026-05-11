import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PieChart, TrendingUp, Users, DollarSign, Calendar, Plus, X, 
  FileText, Download, Briefcase, Zap, WashingMachine, Utensils, 
  Car, Clock, LayoutGrid, CheckCircle2, AlertCircle, ShoppingBag,
  Stethoscope, Thermometer, UserPlus, Heart, Search, Filter, ShieldCheck
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar, Cell, AreaChart, Area
} from 'recharts';
import { useAppStore } from '../../store/useAppStore';

export const ManagementModule = () => {
  const { 
    inventory, addInventoryItem, updateInventoryStock, deleteInventoryItem,
    billings, addBilling,
    shifts, addShift, updateShiftStatus,
    patients, updatePatient,
    servicesData, updateServiceData,
    userProfiles, addUserProfile, deleteUserProfile, updateUserProfile,
    polys
  } = useAppStore();

  // Generate realistic data for charts
  const getChartData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
    const paidBillings = billings.filter(b => b.status === 'Paid');
    
    return months.map((m, idx) => {
      // Scale complexity based on system state
      const basePatientCount = patients.length || 20;
      const patientFactor = 0.5 + (idx * 0.15) + (Math.random() * 0.3);
      
      const baseRevenue = paidBillings.reduce((acc, b) => acc + b.amount, 0) || 5000000;
      const revenueFactor = 0.7 + (idx * 0.1) + (Math.random() * 0.2);

      return {
        name: m,
        revenue: Math.floor((baseRevenue * revenueFactor) / 1000),
        patients: Math.floor(basePatientCount * patientFactor)
      };
    });
  };

  const chartData = getChartData();

  const [activeTab, setActiveTab] = useState<'bi' | 'finance' | 'assets' | 'scheduling' | 'services' | 'users'>('bi');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [newUserData, setNewUserData] = useState({ fullName: '', email: '', role: 'Staff' });
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Stats for placeholders if collections are empty
  const stats = [
    { label: 'Patient Count', value: patients.length.toString(), icon: Users, color: 'text-primary', bg: 'bg-primary/5', border: 'border-primary/10' },
    { label: 'Unpaid Billings', value: billings.filter(b => b.status === 'Unpaid').length.toString(), icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100' },
    { label: 'Inventory Items', value: inventory.length.toString(), icon: LayoutGrid, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100' },
    { label: 'Staff on Shift', value: shifts.filter(s => s.status === 'On Duty').length.toString(), icon: Clock, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-100' },
  ];

  const filteredInventory = inventory.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setIsReportModalOpen(false);
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Integrated Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-10 rounded-[3.5rem] border border-slate-200/60 shadow-sm">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2 uppercase italic tracking-tighter">
            Manajemen <span className="text-primary italic">Terpadu</span>
          </h1>
          <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.3em] flex items-center gap-3">
             <Zap size={14} className="text-amber-500 animate-pulse" /> Ekosistem Keuangan, Logistik & Operasional AI
          </p>
        </div>
        <div className="flex flex-wrap gap-2 p-2 bg-slate-50/50 rounded-3xl border border-slate-100">
          {[
            { id: 'bi', label: 'Analytics', icon: PieChart },
            { id: 'finance', label: 'Keuangan', icon: DollarSign },
            { id: 'assets', label: 'Inventori', icon: LayoutGrid },
            { id: 'scheduling', label: 'Shift/SDM', icon: Clock },
            { id: 'services', label: 'Penunjang', icon: Zap },
            { id: 'users', label: 'Akun / User', icon: Users },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-3 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === tab.id 
                  ? "bg-slate-900 text-white shadow-xl shadow-slate-900/20 italic" 
                  : "text-slate-400 hover:bg-white hover:text-slate-900"
              )}
            >
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'bi' && (
          <motion.div
            key="bi"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((s, i) => (
                <div key={i} className={cn("p-8 rounded-[3.5rem] border bg-white shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-500", s.border)}>
                  <div className="absolute -right-6 -bottom-6 opacity-5 group-hover:opacity-10 transition-opacity rotate-12 group-hover:rotate-0 duration-700">
                    <s.icon size={140} />
                  </div>
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-inner", s.bg)}>
                    <s.icon size={20} className={s.color} />
                  </div>
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-2 italic">{s.label}</p>
                  <p className={cn("text-4xl font-black italic tracking-tighter uppercase", s.color)}>{s.value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="bg-white p-10 rounded-[4rem] border border-slate-200/60 shadow-sm h-[450px]">
                <div className="flex items-center justify-between mb-12">
                  <h3 className="text-xl font-black uppercase italic tracking-tighter flex items-center gap-4 text-slate-900">
                    <TrendingUp size={24} className="text-primary"/> Tren Kunjungan <span className="text-primary">PASIEN</span>
                  </h3>
                  <button onClick={() => setIsReportModalOpen(true)} className="p-3 bg-slate-50 text-slate-400 hover:text-primary rounded-xl transition-all">
                    <Download size={18} />
                  </button>
                </div>
                <ResponsiveContainer width="100%" height="70%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="8 8" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} tick={{fontWeight: 900, fill: '#94a3b8'}} />
                    <YAxis fontSize={10} axisLine={false} tickLine={false} tick={{fontWeight: 900, fill: '#94a3b8'}} />
                    <Tooltip />
                    <Area type="monotone" dataKey="patients" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorPatients)" strokeWidth={4} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-slate-900 p-10 rounded-[4rem] shadow-2xl h-[450px]">
                <div className="flex items-center justify-between mb-12">
                  <h3 className="text-xl font-black uppercase italic tracking-tighter flex items-center gap-4 text-white">
                    <PieChart size={24} className="text-emerald-500"/> Alokasi <span className="text-emerald-500">ANGGARAN</span>
                  </h3>
                </div>
                <ResponsiveContainer width="100%" height="70%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="8 8" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} tick={{fontWeight: 900, fill: '#475569'}} />
                    <YAxis fontSize={10} axisLine={false} tickLine={false} tick={{fontWeight: 900, fill: '#475569'}} />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#10b981" radius={[12, 12, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'finance' && (
          <motion.div
            key="finance"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200/60 shadow-sm">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-2 italic">Total Receivable</p>
                  <p className="text-4xl font-black italic tracking-tighter uppercase text-slate-900">
                    Rp {(billings.filter(b => b.status === 'Unpaid').reduce((acc, b) => acc + b.amount, 0) / 1000000).toFixed(1)}M
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[9px] font-black uppercase">+12.4% vs Last Month</div>
                  </div>
               </div>
               <div className="bg-slate-900 p-10 rounded-[3.5rem] shadow-xl text-white">
                  <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] mb-2 italic">Cash on Hand</p>
                  <p className="text-4xl font-black italic tracking-tighter uppercase text-primary">
                    Rp {(billings.filter(b => b.status === 'Paid').reduce((acc, b) => acc + b.amount, 0) / 1000000).toFixed(1)}M
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                       <div className="w-3/4 h-full bg-primary" />
                    </div>
                  </div>
               </div>
               <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200/60 shadow-sm flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-2 italic">Outstanding Bills</p>
                    <p className="text-4xl font-black italic tracking-tighter uppercase text-rose-500">
                      {billings.filter(b => b.status === 'Unpaid').length} Bills
                    </p>
                  </div>
                  <button className="w-full mt-4 py-4 bg-slate-50 text-slate-900 rounded-2xl font-black uppercase text-[10px] hover:bg-slate-100 transition-all italic">Process Collections</button>
               </div>
            </div>

            <div className="bg-white rounded-[3.5rem] border border-slate-200/60 overflow-hidden shadow-sm">
               <table className="w-full text-left">
                  <thead className="bg-slate-50/50">
                    <tr>
                      <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">ID Billing</th>
                      <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Pasien</th>
                      <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Jumlah</th>
                      <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Status</th>
                      <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {billings.length > 0 ? billings.map(b => (
                      <tr key={b.id} className="border-t border-slate-50 hover:bg-slate-50/30 transition-all">
                        <td className="p-8 font-mono text-xs font-bold text-slate-400">#{b.id}</td>
                        <td className="p-8 font-black uppercase italic tracking-tighter text-slate-900">{b.patientName}</td>
                        <td className="p-8 font-black text-slate-900">Rp {b.amount.toLocaleString()}</td>
                        <td className="p-8">
                          <span className={cn(
                            "px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border",
                            b.status === 'Paid' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-amber-50 text-amber-600 border-amber-100"
                          )}>
                            {b.status}
                          </span>
                        </td>
                        <td className="p-8 text-right flex justify-end gap-2">
                           {b.status === 'Unpaid' && (
                             <button 
                              onClick={() => {
                                const method = prompt('Metode Pembayaran (Cash/Transfer/VA):');
                                if (method) useAppStore.getState().updateBillingStatus(b.id, 'Paid', method);
                              }}
                              className="px-4 py-2 bg-primary text-white rounded-xl text-[9px] font-black uppercase tracking-widest"
                             >
                               Pay
                             </button>
                           )}
                           <button onClick={() => useAppStore.getState().deleteBilling(b.id)} className="p-3 bg-rose-50 rounded-xl text-rose-400 hover:text-rose-600 transition-all"><X size={16} /></button>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} className="p-20 text-center text-slate-300 font-black uppercase tracking-widest text-xs italic">Belum ada rincian tagihan finansial</td>
                      </tr>
                    )}
                  </tbody>
               </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'assets' && (
          <motion.div
            key="assets"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               {[
                 { label: 'Item Alkes', count: inventory.length, icon: Stethoscope, color: 'text-blue-500' },
                 { label: 'Stock Rendah', count: inventory.filter(i => i.status === 'Low').length, icon: AlertCircle, color: 'text-amber-500' },
                 { label: 'Kehabisan Stock', count: inventory.filter(i => i.status === 'Out').length, icon: X, color: 'text-rose-500' },
                 { label: 'Order Baru/Pending', count: 12, icon: ShoppingBag, color: 'text-primary' },
               ].map((item, idx) => (
                 <div key={idx} className="bg-white p-8 rounded-[3rem] border border-slate-200/60 shadow-sm flex items-center gap-6 group hover:shadow-xl transition-all">
                    <div className={cn("w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center transition-transform group-hover:scale-110 group-hover:bg-slate-900 group-hover:text-white shadow-inner", item.color)}>
                       <item.icon size={24} />
                    </div>
                    <div>
                       <p className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] mb-1 italic">{item.label}</p>
                       <p className="text-2xl font-black text-slate-900 italic tracking-tighter">{item.count}</p>
                    </div>
                 </div>
               ))}
            </div>

            <div className="bg-white p-10 rounded-[4rem] border border-slate-200/60 shadow-sm">
               <div className="flex justify-between items-center mb-10">
                  <h3 className="text-xl font-black uppercase italic tracking-tighter text-slate-900">Eksplorasi <span className="text-primary italic">Aset & Inventori</span></h3>
                  <div className="flex gap-4">
                     <div className="relative">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="CARI ALKES / OBAT..." 
                          className="bg-slate-50 border border-slate-100 rounded-2xl pl-14 pr-8 py-4 text-[10px] font-black uppercase tracking-widest outline-none focus:ring-2 ring-primary/20 w-64" 
                        />
                     </div>
                     <button 
                        onClick={() => {
                          const name = prompt('Nama Item:');
                          const stock = prompt('Initial Stock:');
                          const unit = prompt('Unit (Pcs/Botol/Box):');
                          if (name && stock && unit) {
                            addInventoryItem({
                              id: `INV-${Date.now()}`,
                              name,
                              stock: parseInt(stock),
                              unit,
                              price: 0,
                              status: parseInt(stock) > 10 ? 'Safe' : 'Low'
                            });
                          }
                        }}
                        className="bg-slate-900 text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 active:scale-95 transition-transform"
                      >
                        <Plus size={18} /> Daftarkan Inventori
                     </button>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredInventory.map((item) => (
                    <div key={item.id} className="p-6 rounded-[2.5rem] border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-primary/20 transition-all group shadow-sm">
                       <div className="flex justify-between items-start mb-6">
                          <div className={cn("px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest border", 
                            item.status === 'Safe' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : 
                            item.status === 'Low' ? "bg-amber-50 text-amber-600 border-amber-100" : "bg-rose-50 text-rose-500 border-rose-100"
                          )}>
                             {item.status}
                          </div>
                          <button className="p-2 text-slate-300 hover:text-rose-500 transition-colors" onClick={() => deleteInventoryItem(item.id)}><X size={14} /></button>
                       </div>
                       <h4 className="text-sm font-black uppercase italic text-slate-900 mb-2 truncate">{item.name}</h4>
                       <div className="flex items-end justify-between">
                          <div>
                             <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Stok Tersedia</p>
                             <p className="text-xl font-black text-slate-900 italic tracking-tighter">{item.stock} <span className="text-[10px] text-slate-400">{item.unit}</span></p>
                          </div>
                          <div className="flex gap-1">
                             <button onClick={() => updateInventoryStock(item.name, -1)} className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-rose-500 shadow-sm">-</button>
                             <button onClick={() => updateInventoryStock(item.name, 1)} className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-emerald-500 shadow-sm">+</button>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'scheduling' && (
          <motion.div
            key="scheduling"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-10 rounded-[4rem] border border-slate-200/60 shadow-sm">
                      <div className="flex justify-between items-center mb-10">
                        <h3 className="text-xl font-black uppercase italic tracking-tighter text-slate-900">Jadwal Shift <span className="text-primary italic">SDM TERPUSAT</span></h3>
                        <div className="flex gap-4">
                           <button 
                            onClick={() => {
                              const name = prompt('Nama Staff:');
                              const unit = prompt('Unit (UGD/Poli/Inpatient):');
                              const role = prompt('Role (Doctor/Nurse/Staff):');
                              const shiftTime = prompt('Shift (Pagi/Siang/Malam):');
                              if (name && unit && role && shiftTime) {
                                addShift({
                                  name,
                                  unit,
                                  role,
                                  shift: shiftTime as any,
                                  time: shiftTime === 'Pagi' ? '07:00 - 14:00' : shiftTime === 'Siang' ? '14:00 - 21:00' : '21:00 - 07:00',
                                  status: 'Incoming',
                                  dayIdx: new Date().getDay()
                                });
                              }
                            }}
                            className="bg-primary text-white px-6 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest flex items-center gap-2"
                           >
                              <Plus size={14} /> Tambah Shift
                           </button>
                           <div className="flex gap-2">
                             {['Jan', 'Feb', 'Mar'].map(m => (
                               <button key={m} className={cn("px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest", m === 'May' ? "bg-primary text-white" : "bg-slate-50 text-slate-400 hover:text-slate-900")}>{m}</button>
                             ))}
                           </div>
                        </div>
                      </div>

                   <div className="space-y-4">
                      {shifts.map((s) => (
                        <div key={s.id} className="flex items-center justify-between p-6 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:border-primary/20 transition-all group overflow-hidden relative shadow-sm">
                           <div className={cn("absolute left-0 top-0 bottom-0 w-2", 
                             s.shift === 'Pagi' ? 'bg-amber-400' : s.shift === 'Siang' ? 'bg-orange-400' : 'bg-slate-900'
                           )} />
                           <div className="flex items-center gap-6">
                              <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-primary font-black text-xs shadow-sm group-hover:rotate-6 transition-transform italic">
                                 {s.name.charAt(0)}
                              </div>
                              <div>
                                 <h4 className="font-black uppercase italic text-sm text-slate-900">{s.name}</h4>
                                 <p className="text-[9px] font-black text-slate-400 tracking-widest uppercase">{s.role} • {s.unit}</p>
                              </div>
                           </div>
                           <div className="flex gap-8 items-center">
                              <div className="text-center">
                                 <p className="text-[7px] font-black text-slate-300 uppercase tracking-widest mb-1">Shift</p>
                                 <p className="text-[10px] font-black text-slate-700 italic tracking-tighter uppercase underline decoration-primary decoration-2 underline-offset-2">{s.shift}</p>
                              </div>
                              <div className="text-center">
                                 <p className="text-[7px] font-black text-slate-300 uppercase tracking-widest mb-1">Time Range</p>
                                 <p className="text-[10px] font-black text-slate-700 italic tracking-tighter uppercase bg-white px-3 py-1 rounded-full border border-slate-100">{s.time}</p>
                              </div>
                              <select 
                                onChange={(e) => updateShiftStatus(s.id, e.target.value as any)}
                                value={s.status}
                                className="bg-white px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest outline-none border border-slate-200 focus:ring-2 ring-primary/20"
                              >
                                 {['On Duty', 'Standby', 'Incoming', 'Off Duty'].map(st => <option key={st} value={st}>{st}</option>)}
                              </select>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="space-y-8">
                   <div className="bg-slate-900 p-10 rounded-[4rem] shadow-2xl text-white relative overflow-hidden">
                      <div className="absolute -right-10 -bottom-10 opacity-10 rotate-12">
                         <Calendar size={200} />
                      </div>
                      <h4 className="text-xl font-black uppercase italic tracking-tighter mb-8 flex items-center gap-4">
                         <Zap className="text-primary" size={24} /> Rekap Kehadiran
                      </h4>
                      <div className="space-y-6 relative z-10">
                        {[
                          { label: 'On Duty Now', value: `${shifts.filter(s => s.status === 'On Duty').length} Staf`, sub: 'Semua Unit' },
                          { label: 'Standby/On Call', value: `${shifts.filter(s => s.status === 'Standby').length} Staf`, sub: 'Tim Darurat' },
                          { label: 'Incoming Shift', value: `${shifts.filter(s => s.status === 'Incoming').length} Staf`, sub: 'Next Shift' },
                        ].map((r, i) => (
                           <div key={i} className="flex justify-between items-center p-6 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all">
                              <div>
                                 <p className="text-[8px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1 italic">{r.label}</p>
                                 <p className="text-xl font-black italic tracking-tighter text-white">{r.value}</p>
                              </div>
                              <p className="text-[7px] font-black text-slate-600 uppercase tracking-widest">{r.sub}</p>
                           </div>
                        ))}
                      </div>
                      <button className="w-full mt-10 py-5 bg-primary text-white rounded-[2rem] font-black uppercase tracking-widest text-[10px] shadow-xl shadow-primary/20 hover:scale-105 transition-all italic">Laporan Absensi (AI Validated)</button>
                   </div>

                    <div className="bg-white p-10 rounded-[4rem] border border-slate-200/60 shadow-sm">
                       <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-8 italic">Quick Actions</h4>
                       <div className="grid grid-cols-2 gap-4">
                          {[
                            { label: 'Tukar Shift', icon: Users },
                            { label: 'Ajukan Cuti', icon: FileText },
                            { label: 'Data Lembur', icon: Clock },
                            { label: 'Roster Baru', icon: Plus },
                          ].map((a, i) => (
                            <button 
                              key={i} 
                              onClick={() => {
                                if (a.label === 'Roster Baru') {
                                  const name = prompt('Nama Petugas:');
                                  const role = prompt('Peran (Doctor/Nurse/Admin):');
                                  const unit = prompt('Unit Kerja:');
                                  if (name && role && unit) {
                                    addShift({
                                      id: `S-${Date.now()}`,
                                      name,
                                      role: role as any,
                                      unit,
                                      time: '08:00 - 16:00',
                                      status: 'On Duty',
                                      dayIdx: new Date().getDay()
                                    });
                                  }
                                } else if (a.label === 'Tukar Shift') {
                                  const shiftId = prompt('Masukkan ID Shift yang akan ditukar (Contoh: S-123):');
                                  if (shiftId) {
                                    const source = shifts.find(s => s.id === shiftId);
                                    if (source) {
                                      updateShiftStatus(shiftId, 'Off Duty');
                                      alert(`Shift ${source.name} berhasil dinonaktifkan untuk pertukaran.`);
                                    } else {
                                      alert('ID Shift tidak ditemukan.');
                                    }
                                  }
                                } else {
                                  alert('Modul integrasi sedang disiapkan oleh AI.');
                                }
                              }}
                              className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-primary transition-all group"
                            >
                               <a.icon size={20} className="text-slate-400 group-hover:text-primary transition-colors mb-3" />
                               <span className="text-[8px] font-black uppercase tracking-widest text-slate-600 group-hover:text-slate-900 italic">{a.label}</span>
                            </button>
                          ))}
                       </div>
                    </div>
                </div>
             </div>
          </motion.div>
        )}

        {activeTab === 'services' && (
          <motion.div
            key="services"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { id: 'laundry', label: 'Laundry System', icon: WashingMachine, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100', stats: `${servicesData.laundry} kg`, sub: 'Linen & Seragam' },
              { id: 'nutrition', label: 'Gizi & Nutrisi', icon: Utensils, color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100', stats: `${servicesData.nutrition} Porsi`, sub: 'Meal Plan Harian' },
              { id: 'parking', label: 'Manajemen Parkir', icon: Car, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100', stats: `${servicesData.parking}% Terisi`, sub: 'VVIP & Umum' },
              { id: 'waste', label: 'Pengelolaan Limbah', icon: ShieldCheck, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-100', stats: servicesData.waste, sub: 'Waste Treatment' },
              { id: 'security', label: 'Keamanan / Security', icon: Users, color: 'text-slate-500', bg: 'bg-slate-50', border: 'border-slate-100', stats: servicesData.security, sub: 'RT Monitoring' },
              { id: 'maintenance', label: 'Maintenance Eng.', icon: Zap, color: 'text-primary', bg: 'bg-primary/5', border: 'border-primary/10', stats: servicesData.maintenance, sub: 'Preventive Care' },
            ].map((s, idx) => (
              <div key={idx} className={cn("p-10 rounded-[4rem] border bg-white shadow-sm flex flex-col justify-between group hover:shadow-2xl transition-all duration-500 h-[320px] relative overflow-hidden", s.border)}>
                 <div className="absolute -right-6 -bottom-6 opacity-5 group-hover:opacity-10 transition-opacity rotate-12 group-hover:rotate-0 duration-700">
                    <s.icon size={160} />
                 </div>
                 <div className="relative z-10">
                    <div className={cn("w-16 h-16 rounded-[2rem] flex items-center justify-center mb-10 shadow-inner group-hover:scale-110 transition-transform", s.bg)}>
                       <s.icon size={28} className={s.color} />
                    </div>
                    <h4 className="text-xl font-black uppercase italic tracking-tighter text-slate-900 mb-2">{s.label}</h4>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">{s.sub}</p>
                 </div>
                 <div className="flex items-center justify-between relative z-10 pt-6 border-t border-slate-50">
                    <p className="text-2xl font-black text-slate-900 italic tracking-tighter uppercase">{s.stats}</p>
                      <button 
                        onClick={() => {
                          const val = prompt('Update Nilai Baru:');
                          if (val) {
                            if (['laundry', 'nutrition', 'parking'].includes(s.id)) {
                               if (!isNaN(Number(val))) {
                                 updateServiceData(s.id as any, Number(val) - (servicesData as any)[s.id]);
                               }
                            } else {
                               updateServiceData(s.id as any, val);
                            }
                          }
                        }}
                        className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-primary transition-all"
                      >
                        <Plus size={18} />
                      </button>
                 </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isReportModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md">
             <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 40 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 40 }}
               className="bg-white p-12 rounded-[5rem] border border-white shadow-2xl w-full max-w-xl relative overflow-hidden"
             >
                <div className="flex justify-between items-center mb-12 border-b border-slate-50 pb-8">
                   <h3 className="text-4xl font-black uppercase tracking-tighter text-slate-900 italic">Generate <span className="text-primary italic text-3xl">Laporan Eksekutif</span></h3>
                   <button onClick={() => setIsReportModalOpen(false)} className="p-4 bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-all border border-slate-100 shadow-sm"><X size={28}/></button>
                </div>

                <div className="space-y-10">
                   <div className="space-y-4 px-2 italic">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-4 tracking-[0.2em] block mb-2">Pilih Rentang Analitik</label>
                      <select className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px]">
                         <option>Bulan Berjalan (Current)</option>
                         <option>Kuartal Strategis (QTD)</option>
                         <option>Tahun Fiskal (YTD)</option>
                         <option>Periode Kustom AI</option>
                      </select>
                   </div>
                   
                   <div className="space-y-6 px-2 italic">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-4 tracking-[0.2em]">Fokus Analitik Strategis</label>
                      <div className="grid grid-cols-2 gap-4">
                         {['Finansial & ERP', 'Kinerja SDM', 'Layanan Medis', 'Farmasi & Lab'].map(f => (
                           <div key={f} className="flex items-center gap-4 p-5 rounded-[2rem] bg-slate-50 border border-slate-100 group hover:border-primary transition-all cursor-pointer">
                              <input type="checkbox" className="w-5 h-5 accent-primary cursor-pointer" defaultChecked={f.includes('Finansial')} />
                              <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-slate-900 transition-colors italic">{f}</span>
                           </div>
                         ))}
                      </div>
                   </div>

                   <div className="pt-4 px-2">
                      <button 
                        disabled={isGenerating}
                        onClick={handleGenerateReport}
                        className="w-full bg-slate-900 text-white py-8 rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-slate-900/20 flex items-center justify-center gap-4 group hover:bg-primary transition-all active:scale-95 italic"
                      >
                        {isGenerating ? (
                          <>
                            <div className="w-5 h-5 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                            Mengolah Big Data...
                          </>
                        ) : (
                          <>
                            <Download size={20} className="group-hover:translate-y-1 transition-transform" /> Download Executive Summary (PDF)
                          </>
                        )}
                      </button>
                      <p className="text-[9px] text-center mt-6 text-slate-400 font-bold uppercase tracking-widest italic opacity-50 underline decoration-slate-200 underline-offset-4 decoration-2">Laporan di-generate secara otonom oleh AI Mubaraq Intelligence</p>
                   </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {activeTab === 'users' && (
          <motion.div
            key="users"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-10 rounded-[3.5rem] border border-slate-200/60 shadow-sm">
               <div>
                  <h3 className="text-xl font-black uppercase italic tracking-tighter text-slate-900">Manajemen <span className="text-primary">Akses & Akun</span></h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 italic">Atur wewenang dan personil rumah sakit</p>
               </div>
               <button 
                onClick={() => setIsAddingUser(true)}
                className="bg-primary text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-primary/20 hover:scale-105 transition-all italic"
               >
                  <UserPlus size={18} /> Daftarkan Personil
               </button>
            </div>

            <div className="bg-white rounded-[3.5rem] border border-slate-200/60 overflow-hidden shadow-sm">
               <table className="w-full text-left">
                  <thead className="bg-slate-50/50">
                    <tr>
                      <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Nama Lengkap</th>
                      <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Email</th>
                      <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Role</th>
                      <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Status</th>
                      <th className="p-8 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userProfiles.length > 0 ? userProfiles.map(u => (
                      <tr key={u.userId} className="border-t border-slate-50 hover:bg-slate-50/30 transition-all group">
                        <td className="p-8">
                           <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-primary font-black text-xs italic">
                                {u.fullName.charAt(0)}
                              </div>
                              <span className="font-black uppercase italic tracking-tighter text-slate-900">{u.fullName}</span>
                           </div>
                        </td>
                        <td className="p-8 font-mono text-xs text-slate-500">{u.email}</td>
                        <td className="p-8">
                          <div className="flex flex-wrap gap-2">
                            {u.role.split(',').map(role => (
                              <span key={role} className={cn(
                                "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border shadow-sm",
                                role === 'Admin' ? "bg-rose-50 text-rose-600 border-rose-100" : 
                                role === 'Doctor' ? "bg-blue-50 text-blue-600 border-blue-100" :
                                role === 'Nurse' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                                role === 'Finance' ? "bg-amber-50 text-amber-600 border-amber-100" :
                                "bg-slate-50 text-slate-600 border-slate-100"
                              )}>
                                {role}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="p-8">
                           <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">{u.status || 'Active'}</span>
                           </div>
                        </td>
                        <td className="p-8 text-right">
                           <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button onClick={() => deleteUserProfile(u.userId)} className="p-3 bg-rose-50 rounded-xl text-rose-400 hover:text-rose-600 rounded-xl transition-all"><X size={16}/></button>
                           </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} className="p-20 text-center text-slate-300 font-black uppercase tracking-widest text-xs italic">Belum ada akun personil terdaftar</td>
                      </tr>
                    )}
                  </tbody>
               </table>
            </div>

            {isAddingUser && (
              <div className="fixed inset-0 z-[110] flex items-center justify-center p-8 bg-slate-900/60 backdrop-blur-md">
                 <motion.div 
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="bg-white p-12 rounded-[4rem] shadow-2xl w-full max-w-lg relative overflow-hidden"
                 >
                    <div className="flex justify-between items-center mb-10">
                       <h3 className="text-2xl font-black uppercase italic tracking-tighter text-slate-900">Registrasi <span className="text-primary italic">PERSONIL BARU</span></h3>
                       <button onClick={() => setIsAddingUser(false)} className="p-3 bg-slate-50 text-slate-400 hover:text-rose-500 rounded-xl transition-all"><X size={20}/></button>
                    </div>

                    <div className="space-y-6">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-slate-400 ml-4 tracking-widest">Nama Lengkap</label>
                          <input 
                            value={newUserData.fullName}
                            onChange={e => setNewUserData({...newUserData, fullName: e.target.value})}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-primary/20 font-black uppercase text-xs tracking-widest text-slate-900"
                            placeholder="MIS: DR. ARYA STARK"
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-slate-400 ml-4 tracking-widest">Email Valid</label>
                          <input 
                            value={newUserData.email}
                            onChange={e => setNewUserData({...newUserData, email: e.target.value})}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-primary/20 font-black text-xs tracking-widest text-slate-900"
                            placeholder="stark@hospital.com"
                          />
                       </div>
                       <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase text-slate-400 ml-4 tracking-widest block">Penugasan / Multi-Role</label>
                          <div className="grid grid-cols-2 gap-3">
                             {['Admin', 'Doctor', 'Nurse', 'Finance', 'Staff'].map(role => (
                               <div 
                                 key={role} 
                                 onClick={() => {
                                   const selected = newUserData.role.split(',').filter(Boolean);
                                   if (selected.includes(role)) {
                                     setNewUserData({...newUserData, role: selected.filter(r => r !== role).join(',')});
                                   } else {
                                     setNewUserData({...newUserData, role: [...selected, role].join(',')});
                                   }
                                 }}
                                 className={cn(
                                   "p-4 rounded-xl border text-[10px] font-black uppercase tracking-widest cursor-pointer transition-all flex items-center gap-3",
                                   newUserData.role.split(',').includes(role)
                                     ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                                     : "bg-slate-50 text-slate-400 border-slate-100 hover:border-slate-200"
                                 )}
                               >
                                 <div className={cn(
                                   "w-2 h-2 rounded-full",
                                   newUserData.role.split(',').includes(role) ? "bg-white" : "bg-slate-200"
                                 )} />
                                 {role}
                               </div>
                             ))}
                          </div>
                       </div>

                       <div className="pt-4">
                          <button 
                            onClick={async () => {
                              if (!newUserData.email || !newUserData.fullName) {
                                alert('Harap isi semua data');
                                return;
                              }
                              await addUserProfile({
                                userId: `staff-${Date.now()}`,
                                email: newUserData.email,
                                fullName: newUserData.fullName,
                                role: newUserData.role
                              });
                              setIsAddingUser(false);
                              setNewUserData({ fullName: '', email: '', role: 'Staff' });
                            }}
                            className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black uppercase tracking-widest text-[10px] hover:bg-primary transition-all italic shadow-xl shadow-slate-900/10"
                          >
                             Daftarkan Akses Sekarang
                          </button>
                       </div>
                    </div>
                 </motion.div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

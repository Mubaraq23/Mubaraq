import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Activity, 
  ShieldCheck, 
  Settings, 
  ChevronLeft,
  ChevronRight,
  Database,
  Ambulance,
  BrainCircuit,
  Radio,
  Scissors,
  Waves,
  Package,
  PieChart,
  CalendarDays,
  FlaskConical,
  Video,
  Siren,
  Bed,
  UserPlus
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../lib/utils';

const menuItems: { id: any; label: string; icon: any }[] = [
  { id: 'dashboard', label: 'Pusat Komando', icon: LayoutDashboard },
  { id: 'registration', label: 'Pendaftaran (FO)', icon: UserPlus },
  { id: 'patients', label: 'Rekam Medis (EMR)', icon: Users },
  { id: 'inpatient', label: 'Rawat Inap', icon: Bed },
  { id: 'emergency', label: 'UGD (ER)', icon: Siren },
  { id: 'management', label: 'Sistem Manajemen', icon: PieChart },
  { id: 'telemedicine', label: 'Tele-Mubaraq AI', icon: Video },
  { id: 'diagnostics', label: 'A Diagnostik', icon: BrainCircuit },
  { id: 'lab', label: 'Laboratorium', icon: FlaskConical },
  { id: 'radiology', label: 'Radiologi', icon: Radio },
  { id: 'pharmacy', label: 'Farmasi Pintar', icon: Database },
  { id: 'surgery', label: 'Bedah & OK', icon: Scissors },
  { id: 'icu', label: 'Smart ICU', icon: Activity },
  { id: 'ambulance', label: 'Ambulans', icon: Ambulance },
];

export const Sidebar = () => {
  const { isSidebarOpen, toggleSidebar, activeModule, setActiveModule, setViewMode } = useAppStore();

  return (
    <motion.aside
      initial={false}
      animate={{ width: isSidebarOpen ? 280 : 80 }}
      className="h-screen bg-white border-r border-slate-200 flex flex-col z-50 relative shadow-sm"
    >
      <div className="p-6 flex items-center justify-between">
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setViewMode('landing')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <Activity className="text-white w-5 h-5" />
            </div>
            <span className="font-black text-lg tracking-tight text-primary uppercase">HOSPITAL MUBARAQ</span>
          </motion.div>
        )}
        <button 
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-slate-50 transition-colors text-slate-500"
        >
          {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto custom-scrollbar italic">
        {menuItems.map((item, idx) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.03 }}
            onClick={() => setActiveModule(item.id)}
            className={cn(
              "w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group relative overflow-hidden",
              activeModule === item.id 
                ? "bg-primary text-white shadow-xl shadow-primary/30 border border-primary" 
                : "text-slate-700 hover:text-primary hover:bg-slate-50 border border-transparent"
            )}
          >
            <item.icon className={cn("w-5 h-5 relative z-10", activeModule === item.id ? "text-white" : "text-slate-400 group-hover:text-primary group-hover:rotate-12 transition-all")} />
            {isSidebarOpen && (
              <span className={cn("font-black text-xs uppercase tracking-[0.2em] whitespace-nowrap relative z-10 italic transition-colors", 
                activeModule === item.id ? "text-white" : "text-slate-700 group-hover:text-primary")}>
                {item.label}
              </span>
            )}
            {activeModule === item.id && (
              <motion.div 
                layoutId="active-pill-bg"
                className="absolute inset-0 bg-primary z-0"
              />
            )}
          </motion.button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 p-3 rounded-xl flex items-center gap-3 border border-slate-200/50">
          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center overflow-hidden">
             <Stethoscope size={16} className="text-primary" />
          </div>
          {isSidebarOpen && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black uppercase text-slate-900 truncate">Dr. Mubaraq AI</p>
              <p className="text-xs font-bold text-slate-500 truncate uppercase tracking-widest">System Chief</p>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
};

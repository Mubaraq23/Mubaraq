import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ambulance, ShieldCheck, Activity } from 'lucide-react';
import { Shell } from './components/layout/Shell';
import { LandingPage } from './components/landing/LandingPage';
import { CommandCenter } from './components/dashboard/CommandCenter';
import { AAssistant } from './components/diagnostics/AAssistant';
import { PatientRecords } from './components/patients/PatientRecords';
import { SmartICU } from './components/icu/SmartICU';
import { InpatientModule } from './components/inpatient/InpatientModule';
import { PharmacyModule } from './components/pharmacy/PharmacyModule';
import { SelfHealingOverlay } from './components/system/SelfHealingOverlay';
import { CustomCursor } from './components/ui/CustomCursor';
import { useAppStore } from './store/useAppStore';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';

const queryClient = new QueryClient();

import { EmergencyModule } from './components/emergency/EmergencyModule';
import { AmbulanceModule } from './components/ambulance/AmbulanceModule';
import { TelemedicineModule } from './components/telemedicine/TelemedicineModule';
import { RadiologyModule } from './components/radiology/RadiologyModule';
import { SurgeryModule } from './components/surgery/SurgeryModule';
import { LaundryModule } from './components/laundry/LaundryModule';
import { AssetManagement } from './components/assets/AssetManagement';
import { ManagementModule } from './components/management/ManagementModule';
import { StaffSchedule } from './components/staff/StaffSchedule';
import { FinanceModule } from './components/finance/FinanceModule';
import { LabModule } from './components/lab/LabModule';
import { RegistrationModule } from './components/registration/RegistrationModule';
import { LoginPage } from './components/auth/LoginPage';

export default function App() {
  const { activeModule, viewMode, hasHydrated, user, syncWithFirestore } = useAppStore();

  useEffect(() => {
    if (user && viewMode === 'app') {
      const unsub = syncWithFirestore();
      return () => unsub();
    }
  }, [user, viewMode, syncWithFirestore]);

  if (!hasHydrated) {
    return (
      <div className="h-screen w-screen bg-slate-50 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center"
        >
          <div className="w-24 h-24 rounded-3xl bg-white border border-slate-200 flex items-center justify-center mb-8 shadow-xl animate-bounce">
            <Activity size={48} className="text-primary" />
          </div>
          <h2 className="text-2xl font-black tracking-tighter text-slate-900 uppercase italic">Mubaraq <span className="text-primary italic">AI</span></h2>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2 italic">Inisialisasi Keamanan & Protokol Medis...</p>
          <div className="mt-8 w-64 h-1.5 bg-slate-200 rounded-full overflow-hidden border border-slate-100 p-0.5">
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-full h-full bg-primary rounded-full shadow-glow"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <CommandCenter />;
      case 'diagnostics':
        return <AAssistant />;
      case 'patients':
        return <PatientRecords />;
      case 'radiology':
        return <RadiologyModule />;
      case 'surgery':
        return <SurgeryModule />;
      case 'icu':
        return <SmartICU />;
      case 'inpatient':
        return <InpatientModule />;
      case 'emergency':
        return <EmergencyModule />;
      case 'ambulance':
        return <AmbulanceModule />;
      case 'management':
        return <ManagementModule />;
      case 'telemedicine':
        return <TelemedicineModule />;
      case 'pharmacy':
        return <PharmacyModule />;
      case 'lab':
        return <LabModule />;
      case 'registration':
        return <RegistrationModule />;
      case 'settings':
        return (
          <div className="glass p-12 rounded-[3.5rem] border border-white/10">
            <h2 className="text-4xl font-black mb-8">PENGATURAN EKOSISTEM</h2>
            <div className="space-y-6">
              {[
                { label: 'Mode Self-Healing A', desc: 'Sistem memperbaiki bug secara otonom' },
                { label: 'Integrasi SATUSEHAT', desc: 'Sinkronisasi data rekam medis nasional' },
                { label: 'Enkripsi AES-256', desc: 'Keamanan data tingkat militer' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-6 glass-accent rounded-3xl border border-white/5">
                  <div>
                    <h4 className="font-bold">{item.label}</h4>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                  <div className="w-12 h-6 bg-primary rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center p-12">
            <div className="w-32 h-32 rounded-[2.5rem] bg-white border border-slate-200 flex items-center justify-center mb-10 shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 animate-pulse" />
              <Activity className="text-primary w-12 h-12 relative z-10" />
            </div>
            <h2 className="text-4xl font-black mb-4 tracking-tighter text-slate-900 uppercase italic">Inisialisasi <span className="text-primary italic">Modul...</span></h2>
            <p className="text-slate-400 max-w-md mx-auto text-xs font-black uppercase tracking-widest leading-loose">
              Sedang menyiapkan mesin {(activeModule as string).toUpperCase()} berperforma tinggi. 
              Sistem Ai Mubaraq sedang memvalidasi gateway HL7/FHIR & Sinkronisasi SATUSEHAT.
            </p>
          </div>
        );
    }
  };

  if (viewMode === 'landing') {
    return (
      <QueryClientProvider client={queryClient}>
        <CustomCursor />
        <LandingPage />
      </QueryClientProvider>
    );
  }

  if (!user) {
    return (
      <QueryClientProvider client={queryClient}>
        <CustomCursor />
        <LoginPage />
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <CustomCursor />
      <Shell>
        {renderModule()}
      </Shell>
      <SelfHealingOverlay />
    </QueryClientProvider>
  );
}

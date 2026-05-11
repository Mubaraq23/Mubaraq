import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged,
  User 
} from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  setDoc, 
  doc, 
  updateDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  Timestamp,
  getDocFromServer,
  writeBatch
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: any;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Global connection test
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'system', 'ping'));
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
}
testConnection();

export interface Treatment {
  id: string;
  name: string;
  date: string;
  provider: string;
  category: 'Medis' | 'Keperawatan' | 'Farmasi' | 'Penunjang' | 'Lainnya';
  notes?: string;
}

export interface Patient {
  id: string;
  name: string;
  dob: string;
  gender: string;
  lastVisit: string;
  status: string;
  doc: string;
  poly: string;
  stage: 'Pendaftaran' | 'Triase' | 'Pemeriksaan' | 'Penunjang' | 'Rawat Inap' | 'Farmasi' | 'Billing' | 'Pulang' | 'Rujukan' | 'Meninggal';
  location?: string;
  treatments?: Treatment[];
  vitals?: {
    hr: number;
    bp: string;
    spo2: number;
    temp: number;
    rr?: number;
    height?: number;
    weight?: number;
    pain?: number;
    fallRisk?: string;
    allergies?: string;
  };
  registration?: {
    path: 'Rawat Jalan' | 'IGD' | 'Rujukan' | 'Ambulans' | 'Telemedicine' | 'VIP';
    idType: 'KTP' | 'BPJS' | 'Asuransi' | 'Fingerprint' | 'Face Recognition' | 'Mobile';
    hasSEP: boolean;
    queueNumber: string;
  };
}

interface Poly {
  id: string;
  name: string;
  room: string;
  head: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  sip: string;
  contact: string;
  email: string;
  status: 'Active' | 'Inactive';
}

interface Queue {
  id: string;
  patientId: string;
  patientName: string;
  poly: string;
  number: number;
  time: string;
  status: 'Waiting' | 'In Progress' | 'Completed';
  updatedAt?: number;
}

interface AppState {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  isSelfHealingActive: boolean;
  setSelfHealing: (active: boolean) => void;
  isAuthenticated: boolean;
  setAuthenticated: (status: boolean) => void;
  viewMode: 'landing' | 'app';
  setViewMode: (mode: 'landing' | 'app') => void;
  activeModule: string;
  setActiveModule: (module: string) => void;
  patients: Patient[];
  addPatient: (patient: Patient) => void;
  polys: Poly[];
  addPoly: (poly: Poly) => void;
  updatePoly: (id: string, updates: Partial<Poly>) => void;
  deletePoly: (id: string) => void;
  doctors: Doctor[];
  addDoctor: (doctor: Doctor) => void;
  updateDoctor: (id: string, updates: Partial<Doctor>) => void;
  deleteDoctor: (id: string) => void;
  queues: Queue[];
  addToQueue: (queue: Queue) => void;
  updateQueueStatus: (id: string, status: Queue['status']) => void;
  shifts: { 
    id: string; 
    name: string; 
    role: string; 
    unit: string; 
    shift: 'Pagi' | 'Siang' | 'Malam' | 'Lembur'; 
    time: string; 
    dayIdx: number; // 0-6 (Mon-Sun)
    status: 'On Duty' | 'Standby' | 'Incoming' | 'Off Duty'
  }[];
  addShift: (shift: any) => void;
  updateShiftStatus: (id: string, status: 'On Duty' | 'Standby' | 'Incoming' | 'Off Duty') => void;
  inventory: { id: string; name: string; stock: number; unit: string; price: number; status: 'Safe' | 'Low' | 'Out' }[];
  addInventoryItem: (item: any) => void;
  updateInventoryStock: (name: string, amount: number) => void;
  deleteInventoryItem: (id: string) => void;
  addDiagnosticResult: (patientId: string, result: { id: string; type: string; url: string; date: string; provider: string }) => void;
  deletePatient: (id: string) => void;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  deleteShift: (id: string) => void;
  updateShift: (id: string, updates: any) => void;
  deleteQueue: (id: string) => void;
  deleteAsset: (id: string) => void;
  deleteBilling: (id: string) => void;
  servicesData: {
    laundry: number;
    nutrition: number;
    parking: number;
    waste: string;
    security: string;
    maintenance: string;
  };
  updateServiceData: (service: 'laundry' | 'nutrition' | 'parking' | 'waste' | 'security' | 'maintenance', amount: any) => void;
  userRole: 'Doctor' | 'Nurse' | 'Admin' | 'Staff' | 'Finance';
  setUserRole: (role: 'Doctor' | 'Nurse' | 'Admin' | 'Staff' | 'Finance') => void;
  billings: { id: string; patientName: string; amount: number; date: string; status: 'Paid' | 'Unpaid'; method?: string }[];
  addBilling: (billing: any) => void;
  updateBillingStatus: (id: string, status: 'Paid', method: string) => void;
  assets: { id: string; name: string; sn: string; loc: string; cond: string; status: 'Ready' | 'Warning' | 'Service' }[];
  addAsset: (asset: any) => void;
  icuBeds: { id: string; name: string; status: 'Occupied' | 'Available' | 'Maintenance' }[];
  updateIcuBedStatus: (id: string, status: 'Occupied' | 'Available' | 'Maintenance') => void;
  user: User | null;
  userProfile: { userId: string; fullName: string; email: string; role: string; status?: string } | null;
  userProfiles: { userId: string; fullName: string; email: string; role: string; status?: string }[];
  addUserProfile: (profile: any) => Promise<void>;
  updateUserProfile: (userId: string, updates: any) => Promise<void>;
  deleteUserProfile: (userId: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  movePatient: (patientId: string, stage: Patient['stage'], location?: Patient['location']) => void;
  inpatient: InpatientRecord[];
  wards: Ward[];
  addWard: (ward: Ward) => void;
  deleteWard: (id: string) => void;
  addInpatientRecord: (record: InpatientRecord) => void;
  updateInpatientRecord: (id: string, updates: Partial<InpatientRecord>) => void;
  transferToInpatient: (patientId: string, wardId: string, bedNumber: string) => void;
  hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
  rehydrate: () => void;
  addTreatment: (patientId: string, treatment: Treatment) => void;
  updateVitals: (patientId: string, vitals: Patient['vitals']) => void;
  syncWithFirestore: () => () => void;
}

export interface InpatientRecord {
  id: string;
  patientId: string;
  patientName: string;
  wardId: string;
  bedNumber: string;
  admissionDate: string;
  doctorInCharge: string;
  status: 'Active' | 'Discharged' | 'Transferred';
  vitals?: { hr: number; bp: string; spo2: number; temp: number };
  notes?: string[];
}

export interface Ward {
  id: string;
  name: string;
  capacity: number;
  occupied: number;
  type: 'General' | 'VIP' | 'VVIP' | 'Isolation';
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isSidebarOpen: true,
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      activeModule: 'dashboard',
      setActiveModule: (module) => set({ activeModule: module }),
      isSelfHealingActive: false,
      setSelfHealing: (active) => set({ isSelfHealingActive: active }),
      isAuthenticated: false,
      setAuthenticated: (status) => set({ isAuthenticated: status }),
      viewMode: 'landing',
      setViewMode: (mode) => set({ viewMode: mode }),
      patients: [],
      queues: [],
      inpatient: [],
      inventory: [],
      addInventoryItem: (item) => {
        set((state) => ({ inventory: [item, ...state.inventory] }));
        const path = `inventory/${item.id}`;
        setDoc(doc(db, path), item).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      updateInventoryStock: (name, amount) => set((state) => {
        const newInventory = state.inventory.map(i => {
          if (i.name.toLowerCase() === name.toLowerCase()) {
            const newStock = Math.max(0, i.stock + amount);
            let status: 'Safe' | 'Low' | 'Out' = 'Safe';
            if (newStock <= 0) status = 'Out';
            else if (newStock < 10) status = 'Low';
            const updated = { ...i, stock: newStock, status };
            const path = `inventory/${i.id}`;
            setDoc(doc(db, path), updated).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
            return updated;
          }
          return i;
        });
        return { inventory: newInventory };
      }),
      deleteInventoryItem: (id) => {
        set((state) => ({ inventory: state.inventory.filter(i => i.id !== id) }));
        const path = `inventory/${id}`;
        setDoc(doc(db, path), { ...useAppStore.getState().inventory.find(i => i.id === id), deleted: true }).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      addDiagnosticResult: (patientId, result) => {
        set((state) => ({
          patients: state.patients.map(p => p.id === patientId ? {
            ...p,
            treatments: [
              { 
                id: result.id, 
                name: `Hasil ${result.type}`, 
                date: result.date, 
                provider: result.provider, 
                category: 'Penunjang', 
                notes: `File: ${result.url}` 
              }, 
              ...(p.treatments || [])
            ]
          } : p)
        }));
        const patient = useAppStore.getState().patients.find(p => p.id === patientId);
        if (patient) {
          const path = `patients/${patientId}`;
          setDoc(doc(db, path), patient).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
        }
      },
      deletePatient: (id) => {
        set((state) => ({ patients: state.patients.filter(p => p.id !== id) }));
        const path = `patients/${id}`;
        setDoc(doc(db, path), { ...useAppStore.getState().patients.find(p => p.id === id), deleted: true }).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      updatePatient: (id, updates) => {
        set((state) => ({
          patients: state.patients.map(p => p.id === id ? { ...p, ...updates } : p)
        }));
        const patient = useAppStore.getState().patients.find(p => p.id === id);
        if (patient) {
          const path = `patients/${id}`;
          setDoc(doc(db, path), patient).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
        }
      },
      deleteShift: (id) => {
        set((state) => ({ shifts: state.shifts.filter(s => s.id !== id) }));
        const path = `shifts/${id}`;
        setDoc(doc(db, path), { ...useAppStore.getState().shifts.find(s => s.id === id), deleted: true }).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      updateShift: (id, updates) => set((state) => ({
        shifts: state.shifts.map(s => s.id === id ? { ...s, ...updates } : s)
      })),
      deleteQueue: (id) => {
        set((state) => ({ queues: state.queues.filter(q => q.id !== id) }));
        const path = `queues/${id}`;
        setDoc(doc(db, path), { ...useAppStore.getState().queues.find(q => q.id === id), deleted: true }).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      deleteAsset: (id) => {
        set((state) => ({ assets: state.assets.filter(a => a.id !== id) }));
        const path = `assets/${id}`;
        setDoc(doc(db, path), { ...useAppStore.getState().assets.find(a => a.id === id), deleted: true }).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      deleteBilling: (id) => {
        set((state) => ({ billings: state.billings.filter(b => b.id !== id) }));
        const path = `billings/${id}`;
        setDoc(doc(db, path), { ...useAppStore.getState().billings.find(b => b.id === id), deleted: true }).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      addWard: (ward) => {
        set((state) => ({ wards: [...state.wards, ward] }));
        const path = `wards/${ward.id}`;
        setDoc(doc(db, path), ward).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      deleteWard: (id) => {
        set((state) => ({ wards: state.wards.filter(w => w.id !== id) }));
        const path = `wards/${id}`;
        setDoc(doc(db, path), { ...useAppStore.getState().wards.find(w => w.id === id), deleted: true }).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      wards: [],
      addPatient: (patient) => {
        set((state) => ({ patients: [patient, ...state.patients] }));
        const path = `patients/${patient.id}`;
        setDoc(doc(db, path), patient).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      addInpatientRecord: (record) => {
        set((state) => ({ inpatient: [...state.inpatient, record] }));
        const path = `inpatient/${record.id}`;
        setDoc(doc(db, path), record).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      updateInpatientRecord: (id, updates) => {
        set((state) => ({
          inpatient: state.inpatient.map(r => r.id === id ? { ...r, ...updates } : r)
        }));
        const record = useAppStore.getState().inpatient.find(r => r.id === id);
        if (record) {
          const path = `inpatient/${id}`;
          setDoc(doc(db, path), record).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
        }
      },
      transferToInpatient: (patientId, wardId, bedNumber) => {
        set((state) => {
          const patient = state.patients.find(p => p.id === patientId);
          if (!patient) return state;
          
          const newRecord: InpatientRecord = {
            id: `INP-${Date.now()}`,
            patientId,
            patientName: patient.name,
            wardId,
            bedNumber,
            admissionDate: new Date().toISOString(),
            doctorInCharge: patient.doc || 'Dr. Mubaraq',
            status: 'Active',
            vitals: { hr: 80, bp: '120/80', spo2: 98, temp: 36.5 }
          };

          const updatedState = {
            inpatient: [...state.inpatient, newRecord],
            patients: state.patients.map(p => p.id === patientId ? { ...p, stage: 'Rawat Inap' as const, location: wardId } : p),
            wards: state.wards.map(w => w.id === wardId ? { ...w, occupied: Math.min(w.capacity, w.occupied + 1) } : w)
          };

          // Sync individual items correctly
          const pathRec = `inpatient/${newRecord.id}`;
          setDoc(doc(db, pathRec), newRecord).catch(e => handleFirestoreError(e, OperationType.WRITE, pathRec));
          
          const ward = updatedState.wards.find(w => w.id === wardId);
          if (ward) {
            const pathWard = `wards/${wardId}`;
            setDoc(doc(db, pathWard), ward).catch(e => handleFirestoreError(e, OperationType.WRITE, pathWard));
          }

          return updatedState;
        });
        
        const updatedPatient = useAppStore.getState().patients.find(p => p.id === patientId);
        if (updatedPatient) {
          const pathPat = `patients/${patientId}`;
          setDoc(doc(db, pathPat), updatedPatient).catch(e => handleFirestoreError(e, OperationType.WRITE, pathPat));
        }
      },
      polys: [],
      addPoly: (poly) => {
        set((state) => ({ polys: [...state.polys, poly] }));
        const path = `polys/${poly.id}`;
        setDoc(doc(db, path), poly).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      updatePoly: (id, updates) => {
        set((state) => ({
          polys: state.polys.map(p => p.id === id ? { ...p, ...updates } : p)
        }));
        const poly = useAppStore.getState().polys.find(p => p.id === id);
        if (poly) {
          const path = `polys/${id}`;
          setDoc(doc(db, path), poly).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
        }
      },
      deletePoly: (id) => {
        set((state) => ({ polys: state.polys.filter(p => p.id !== id) }));
        const path = `polys/${id}`;
        setDoc(doc(db, path), { ...useAppStore.getState().polys.find(p => p.id === id), deleted: true }).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      doctors: [],
      addDoctor: (doctor) => {
        set((state) => ({ doctors: [doctor, ...state.doctors] }));
        const path = `doctors/${doctor.id}`;
        setDoc(doc(db, path), doctor).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      updateDoctor: (id, updates) => {
        set((state) => ({
          doctors: state.doctors.map(d => d.id === id ? { ...d, ...updates } : d)
        }));
        const doctor = useAppStore.getState().doctors.find(d => d.id === id);
        if (doctor) {
          const path = `doctors/${id}`;
          setDoc(doc(db, path), doctor).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
        }
      },
      deleteDoctor: (id) => {
        set((state) => ({ doctors: state.doctors.filter(d => d.id !== id) }));
        const path = `doctors/${id}`;
        setDoc(doc(db, path), { ...useAppStore.getState().doctors.find(d => d.id === id), deleted: true }).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      addToQueue: (queue) => {
        set((state) => ({ queues: [...state.queues, { ...queue, updatedAt: Date.now() }] }));
        const path = `queues/${queue.id}`;
        setDoc(doc(db, path), queue).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      updateQueueStatus: (id, status) => {
        set((state) => ({
          queues: state.queues.map(q => q.id === id ? { ...q, status, updatedAt: Date.now() } : q)
        }));
        const queue = useAppStore.getState().queues.find(q => q.id === id);
        if (queue) {
          const path = `queues/${id}`;
          setDoc(doc(db, path), queue).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
        }
      },
      shifts: [],
      addShift: (shift) => {
        const id = shift.id || `S-${Date.now()}`;
        const newShift = { id, ...shift, dayIdx: shift.dayIdx ?? 0 };
        set((state) => ({ shifts: [newShift, ...state.shifts] }));
        const path = `shifts/${id}`;
        setDoc(doc(db, path), newShift).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      updateShiftStatus: (id, status) => {
        set((state) => ({
          shifts: state.shifts.map(s => s.id === id ? { ...s, status } : s)
        }));
        const shift = useAppStore.getState().shifts.find(s => s.id === id);
        if (shift) {
          const path = `shifts/${id}`;
          setDoc(doc(db, path), shift).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
        }
      },
      servicesData: { 
        laundry: 420, 
        nutrition: 128, 
        parking: 82,
        waste: 'Safe',
        security: '12 Pos',
        maintenance: 'Healthy'
      },
      updateServiceData: (service, amount) => {
        set((state) => {
          const newData = { ...state.servicesData, [service]: typeof amount === 'number' ? state.servicesData[service as 'laundry' | 'nutrition' | 'parking'] + amount : amount };
          const path = `system/services`;
          setDoc(doc(db, path), newData).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
          return { servicesData: newData as any };
        });
      },
      userRole: 'Admin',
      setUserRole: (role) => set({ userRole: role }),
      userProfiles: [],
      addUserProfile: async (profile) => {
        const path = `users/${profile.userId}`;
        await setDoc(doc(db, path), {
          ...profile,
          createdAt: new Date().toISOString(),
          status: 'Active'
        }).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      updateUserProfile: async (userId, updates) => {
        const path = `users/${userId}`;
        await updateDoc(doc(db, path), updates).catch(e => handleFirestoreError(e, OperationType.UPDATE, path));
      },
      deleteUserProfile: async (userId) => {
        const path = `users/${userId}`;
        await updateDoc(doc(db, path), { deleted: true }).catch(e => handleFirestoreError(e, OperationType.UPDATE, path));
      },
      billings: [],
      addBilling: (billing) => {
        set((state) => ({ billings: [...state.billings, billing] }));
        const path = `billings/${billing.id}`;
        setDoc(doc(db, path), billing).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      updateBillingStatus: (id, status, method) => {
        set((state) => ({
          billings: state.billings.map(b => b.id === id ? { ...b, status, method } : b)
        }));
        const billing = useAppStore.getState().billings.find(b => b.id === id);
        if (billing) {
          const path = `billings/${id}`;
          setDoc(doc(db, path), billing).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
        }
      },
      assets: [],
      icuBeds: [],
      addAsset: (asset) => {
        const id = asset.id || Math.random().toString(36).substr(2, 9);
        const newAsset = { ...asset, id };
        set((state) => ({ assets: [newAsset, ...state.assets] }));
        const path = `assets/${id}`;
        setDoc(doc(db, path), newAsset).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
      },
      updateIcuBedStatus: (id, status) => {
        set((state) => ({
          icuBeds: state.icuBeds.map(b => b.id === id ? { ...b, status } : b)
        }));
        const bed = useAppStore.getState().icuBeds.find(b => b.id === id);
        if (bed) {
          const path = `icuBeds/${id}`;
          setDoc(doc(db, path), bed).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
        }
      },
      user: null,
      userProfile: null,
      loginWithGoogle: async () => {
        const provider = new GoogleAuthProvider();
        try {
          await signInWithPopup(auth, provider);
        } catch (error) {
          console.error("Login failed:", error);
        }
      },
      logout: async () => {
        await signOut(auth);
        set({ viewMode: 'landing' });
      },
      movePatient: (patientId, stage, location) => {
        set((state) => ({
          patients: state.patients.map(p => {
            if (p.id === patientId) {
              const prevStage = p.stage;
              const treatment: Treatment = {
                id: `TR-MOVE-${Date.now()}`,
                name: `Perubahan Tahap: ${stage}`,
                date: new Date().toLocaleString(),
                provider: 'System Admin',
                category: 'Lainnya',
                notes: `Pasien dipindahkan dari ${prevStage} ke ${stage}. Lokasi: ${location || p.location || 'N/A'}`
              };
              return { 
                ...p, 
                stage, 
                location: location || p.location,
                treatments: [treatment, ...(p.treatments || [])]
              };
            }
            return p;
          })
        }));
        
        const state = useAppStore.getState();
        const patient = state.patients.find(p => p.id === patientId);
        if (patient) {
          const path = `patients/${patientId}`;
          setDoc(doc(db, path), patient).catch(e => handleFirestoreError(e, OperationType.WRITE, path));

          // Automatically create billing record if moving to Billing stage
          if (stage === 'Billing') {
            const billingId = `INV-${Date.now()}`;
            const amount = Math.floor(Math.random() * 5000000) + 500000;
            const billingData = {
              id: billingId,
              patientId: patientId,
              patientName: patient.name,
              amount: amount,
              status: 'Unpaid' as const,
              createdAt: new Date().toISOString()
            };
            setDoc(doc(db, 'billings', billingId), billingData).catch(e => handleFirestoreError(e, OperationType.WRITE, `billings/${billingId}`));
          }
        }
      },
      addTreatment: (patientId, treatment) => {
        set((state) => ({
          patients: state.patients.map(p => p.id === patientId ? { 
            ...p, 
            treatments: [treatment, ...(p.treatments || [])] 
          } : p)
        }));
        const patient = useAppStore.getState().patients.find(p => p.id === patientId);
        if (patient) {
          const path = `patients/${patientId}`;
          setDoc(doc(db, path), patient).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
        }
      },
      updateVitals: (patientId, vitals) => {
        set((state) => ({
          patients: state.patients.map(p => p.id === patientId ? { ...p, vitals } : p)
        }));
        const patient = useAppStore.getState().patients.find(p => p.id === patientId);
        if (patient) {
          const path = `patients/${patientId}`;
          setDoc(doc(db, path), patient).catch(e => handleFirestoreError(e, OperationType.WRITE, path));
        }
      },
      hasHydrated: false,
      setHasHydrated: (state) => set({ hasHydrated: state }),
      rehydrate: () => {
        // Option to manually trigger re-sync or something if needed
      },
      syncWithFirestore: () => {
        const currentUser = auth.currentUser;
        if (!currentUser) return () => {};

        // Async check/create profile
        const setupProfile = async () => {
          const profileRef = doc(db, 'users', currentUser.uid);
          try {
            const snap = await getDocFromServer(profileRef);
            if (!snap.exists()) {
              // Check if there's a pre-defined profile with this email
              const usersRef = collection(db, 'users');
              const q = query(usersRef); // We can't use where on server-only easily here without indexes, so we just check manually or by ID if we used email-id
              
              // For now, simple check:
              const newProfile = {
                userId: currentUser.uid,
                fullName: currentUser.displayName || 'Staff Member',
                email: currentUser.email || '',
                role: currentUser.email === 'abdurrahman.muh23@gmail.com' ? 'Admin' : 'Staff',
                status: 'Active',
                createdAt: new Date().toISOString()
              };
              await setDoc(profileRef, newProfile);
            } else {
              // If profile exists, ensure userRole is updated in state
              const profile = snap.data() as any;
              set({ userProfile: profile, userRole: profile.role });
            }
          } catch (e) {
            console.error("Profile auto-setup failed:", e);
          }
        };
        setupProfile();

        const unsubPatients = onSnapshot(collection(db, 'patients'), (snapshot) => {
          const patients = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as Patient))
            .filter(p => !(p as any).deleted);
          set({ patients });
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'patients'));

        const unsubShifts = onSnapshot(collection(db, 'shifts'), (snapshot) => {
          const shifts = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as any))
            .filter(s => !s.deleted);
          set({ shifts });
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'shifts'));

        const unsubQueues = onSnapshot(collection(db, 'queues'), (snapshot) => {
          const queues = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as Queue))
            .filter(q => !(q as any).deleted);
          set({ queues });
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'queues'));

        const unsubPolys = onSnapshot(collection(db, 'polys'), (snapshot) => {
          const polys = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as Poly))
            .filter(p => !(p as any).deleted);
          set({ polys });
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'polys'));

        const unsubInventory = onSnapshot(collection(db, 'inventory'), (snapshot) => {
          const inventory = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as any))
            .filter(i => !i.deleted);
          set({ inventory });
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'inventory'));

        const unsubDoctors = onSnapshot(collection(db, 'doctors'), (snapshot) => {
          const doctors = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as Doctor))
            .filter(d => !(d as any).deleted);
          set({ doctors });
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'doctors'));

        const unsubWards = onSnapshot(collection(db, 'wards'), (snapshot) => {
          const wards = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as Ward))
            .filter(w => !(w as any).deleted);
          set({ wards });
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'wards'));

        const unsubInpatient = onSnapshot(collection(db, 'inpatient'), (snapshot) => {
          const inpatient = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as InpatientRecord))
            .filter(r => !(r as any).deleted);
          set({ inpatient });
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'inpatient'));

        const unsubBillings = onSnapshot(collection(db, 'billings'), (snapshot) => {
          const billings = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as any))
            .filter(b => !b.deleted);
          set({ billings });
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'billings'));

        const unsubAssets = onSnapshot(collection(db, 'assets'), (snapshot) => {
          const assets = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as any))
            .filter(a => !a.deleted);
          set({ assets });
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'assets'));

        const unsubIcuBeds = onSnapshot(collection(db, 'icuBeds'), (snapshot) => {
          const icuBeds = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as any))
            .filter(b => !b.deleted);
          set({ icuBeds });
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'icuBeds'));

        const unsubServices = onSnapshot(doc(db, 'system', 'services'), (snapshot) => {
          if (snapshot.exists()) {
            set({ servicesData: snapshot.data() as any });
          }
        }, (error) => handleFirestoreError(error, OperationType.GET, 'system/services'));

        const unsubUser = onSnapshot(doc(db, 'users', currentUser.uid), (snapshot) => {
          if (snapshot.exists()) {
            const profile = snapshot.data() as any;
            set({ userProfile: profile, userRole: profile.role });
          }
        }, (error) => handleFirestoreError(error, OperationType.GET, `users/${currentUser.uid}`));

        const unsubAllUsers = onSnapshot(collection(db, 'users'), (snapshot) => {
          const profiles = snapshot.docs
            .map(doc => ({ userId: doc.id, ...doc.data() } as any))
            .filter(u => !u.deleted);
          set({ userProfiles: profiles });
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'users'));

        return () => {
          unsubPatients();
          unsubShifts();
          unsubQueues();
          unsubPolys();
          unsubInventory();
          unsubDoctors();
          unsubWards();
          unsubInpatient();
          unsubBillings();
          unsubAssets();
          unsubIcuBeds();
          unsubServices();
          unsubUser();
          unsubAllUsers();
        };
      }
    }),
    {
      name: 'suwiti-hospital-storage',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.setHasHydrated(true);
          console.log('Hydration complete');
        }
      }
    }
  )
);

// Auth listener should be outside to avoid multiple bindings or state sync issues during hydration
onAuthStateChanged(auth, (user) => {
  useAppStore.setState({ user, isAuthenticated: !!user });
});


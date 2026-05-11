import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars, Float, Text, MeshDistortMaterial, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion-3d';

const HospitalHub = () => {
  return (
    <group>
      {/* Central Core */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2, 2, 2]} />
          <MeshDistortMaterial color="#0ea5e9" speed={3} distort={0.4} />
        </mesh>
      </Float>

      {/* Floating Nodes */}
      {[
        { pos: [4, 2, -2], label: "ICU", color: "#ef4444" },
        { pos: [-4, -1, 3], label: "LAB", color: "#10b981" },
        { pos: [3, -3, 4], label: "OK", color: "#8b5cf6" },
        { pos: [-5, 3, -4], label: "EMR", color: "#f59e0b" },
      ].map((node, i) => (
        <group key={i} position={node.pos as any}>
          <Float speed={3} rotationIntensity={2}>
            <mesh>
              <sphereGeometry args={[0.5, 32, 32]} />
              <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={2} />
            </mesh>
            <Text
              position={[0, 1, 0]}
              fontSize={0.4}
              color="white"
              anchorX="center"
              anchorY="middle"
            >
              {node.label}
            </Text>
          </Float>
        </group>
      ))}

      {/* Floor Grid */}
      <gridHelper args={[20, 20, 0x0ea5e9, 0x1e293b]} position={[0, -5, 0]} />
      <ContactShadows position={[0, -4.9, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
    </group>
  );
};

export const VirtualTour = () => {
  return (
    <div className="w-full h-[600px] glass rounded-[4rem] border border-white/10 overflow-hidden relative">
      <div className="absolute top-8 left-8 z-10">
        <h3 className="text-2xl font-black tracking-tighter">NAVIGASI OTONOM 3D</h3>
        <p className="text-[10px] font-bold text-primary uppercase tracking-[0.3em]">Gunakan Mouse untuk Eksplorasi</p>
      </div>
      
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[10, 10, 15]} fov={50} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <Suspense fallback={null}>
          <HospitalHub />
        </Suspense>

        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          minDistance={10} 
          maxDistance={30}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>

      <div className="absolute bottom-8 right-8 z-10 glass-accent px-6 py-3 rounded-full border border-primary/30">
        <span className="text-[10px] font-black text-primary uppercase tracking-widest">Digital Twin Active</span>
      </div>
    </div>
  );
};

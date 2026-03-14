import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, PerspectiveCamera, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';

// Mock Truck Component (placeholder for real .glb)
const MockTruck = () => {
  const groupRef = useRef();

  useFrame((state) => {
    // Subtle hover effect
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 2) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Chassis/Body */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[3, 3, 8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} metalness={0.7} />
      </mesh>
      
      {/* Cab */}
      <mesh position={[0, 1, 5]} castShadow>
        <boxGeometry args={[2.8, 2, 2]} />
        <meshStandardMaterial color="#FF6A00" roughness={0.2} metalness={0.8} />
      </mesh>
      
      {/* Windshield */}
      <mesh position={[0, 1.5, 6.01]} castShadow>
        <boxGeometry args={[2.6, 0.8, 0.1]} />
        <meshStandardMaterial color="#0A0F1D" roughness={0.1} metalness={0.9} />
      </mesh>
      
      {/* Wheels */}
      {[-1.6, 1.6].map((x, i) =>
        [-3, 1.5, 5].map((z, j) => (
          <mesh key={`${i}-${j}`} position={[x, 0.5, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.6, 0.6, 0.4, 32]} />
            <meshStandardMaterial color="#111" roughness={0.8} />
          </mesh>
        ))
      )}
    </group>
  );
};

// Moving Road
const Road = () => {
  const gridRef = useRef();

  useFrame((state) => {
    // Move road backward to simulate driving forward
    const t = state.clock.getElapsedTime();
    if (gridRef.current) {
      gridRef.current.position.z = (t * 5) % 10;
    }
  });

  return (
    <group>
      <group ref={gridRef}>
        <gridHelper args={[200, 200, '#0F172A', '#0F172A']} position={[0, 0, -50]} />
        <gridHelper args={[200, 200, '#FF6A00', '#FF6A00']} position={[0, -0.05, -50]} />
      </group>
      
      {/* Literal Road Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, -50]} receiveShadow>
        <planeGeometry args={[12, 200]} />
        <meshStandardMaterial color="#0A0F1D" roughness={0.8} metalness={0.1} />
      </mesh>
      
      {/* Road lines (glow) */}
      {[[-6, 0], [6, 0]].map((pos, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[pos[0], -0.05, -50]} receiveShadow>
          <planeGeometry args={[0.2, 200]} />
          <meshBasicMaterial color="#FF6A00" />
        </mesh>
      ))}
    </group>
  );
};

const Hero3D = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center pt-20">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-navy-dark via-navy to-navy-dark">
        <Canvas shadows dpr={[1, 2]}>
          <PerspectiveCamera makeDefault position={[5, 4, 15]} fov={50} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} castShadow />
          <directionalLight position={[-5, 5, -5]} intensity={0.5} color="#FF6A00" />
          
          <MockTruck />
          <Road />
          
          {/* Subtle moving stars/particles for speed effect */}
          <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={2} />
          
          <Environment preset="night" />
        </Canvas>
        
        {/* Overlay gradient to blend bottom edge */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-navy-dark to-transparent z-10 pointers-events-none"></div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-start justify-center h-full pointer-events-none pb-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl pointer-events-auto relative"
        >
          {/* Glowing orb behind text */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-32 h-32 bg-[#FF6A00] blur-[100px] opacity-20 rounded-full"></div>
          
          <span className="inline-block py-1 px-3 rounded-full border border-[#FF6A00]/30 bg-[#FF6A00]/10 text-[#FF6A00] text-sm font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm">
            Next-Gen Logistics
          </span>
          
          <h1 className="text-5xl md:text-7xl font-outfit font-bold text-white leading-tight mb-6">
            Your One-Stop <br/>
            <span className="text-gradient-orange border-b-2 border-[#FF6A00]/30 pb-2">Truck Booking Hub</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-xl font-light leading-relaxed">
            Compare truck rental prices instantly and book the best truck for your move with our AI-powered interactive platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 rounded-full orange-gradient text-white font-semibold text-lg flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(255,106,0,0.5)] transition-all transform hover:-translate-y-1">
              Get Rates Now
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <button className="px-8 py-4 rounded-full glass hover:bg-white/10 text-white font-medium text-lg border border-white/20 transition-all flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Watch Demo
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating 3D Elements indicator (optional/decorative) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-sm text-slate-400 font-medium tracking-widest uppercase">Scroll to drive</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#FF6A00] to-transparent animate-pulse"></div>
      </motion.div>
    </section>
  );
};

export default Hero3D;

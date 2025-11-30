'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

// Robot Head Component
function RobotHead() {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      // Subtle head bob
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={groupRef} position={[0, 0, 0]} scale={1.2}>
        {/* Main Head */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[1.2, 1.2, 1]} />
          <meshStandardMaterial 
            color="#00f5d4"
            metalness={0.8}
            roughness={0.2}
            emissive="#3b82f6"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Face Plate */}
        <mesh position={[0, 0.5, 0.51]} castShadow>
          <planeGeometry args={[0.8, 0.8]} />
          <meshStandardMaterial 
            color="#1e3a8a"
            transparent
            opacity={0.9}
            metalness={1}
            roughness={0.1}
          />
        </mesh>

        {/* Eyes */}
        <mesh position={[-0.25, 0.6, 0.52]} castShadow>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial 
            color="#00f3ff"
            emissive="#00f3ff"
            emissiveIntensity={0.5}
          />
        </mesh>
        <mesh position={[0.25, 0.6, 0.52]} castShadow>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial 
            color="#00f3ff"
            emissive="#00f3ff"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Antenna */}
        <mesh position={[0, 1.3, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
          <meshStandardMaterial 
            color="#f472b6"
            emissive="#ec4899"
            emissiveIntensity={0.3}
          />
        </mesh>
        <mesh position={[0, 1.5, 0]} castShadow>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial 
            color="#ec4899"
            emissive="#ec4899"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Neck */}
        <mesh position={[0, -0.3, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.4, 0.4, 8]} />
          <meshStandardMaterial 
           color="#475569"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Shoulders */}
        <mesh position={[-0.8, -0.2, 0]} castShadow>
          <boxGeometry args={[0.3, 0.3, 0.8]} />
          <meshStandardMaterial 
            color="#4f46e5"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0.8, -0.2, 0]} castShadow>
          <boxGeometry args={[0.3, 0.3, 0.8]} />
          <meshStandardMaterial 
            color="#4f46e5"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Arms */}
        <mesh position={[-1.1, -0.8, 0]} rotation={[0, 0, 0.3]} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 1, 8]} />
          <meshStandardMaterial 
            color="#60a5fa"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[1.1, -0.8, 0]} rotation={[0, 0, -0.3]} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 1, 8]} />
          <meshStandardMaterial 
            color="#60a5fa"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Body */}
        <mesh position={[0, -1.2, 0]} castShadow>
          <boxGeometry args={[1.5, 1.2, 0.6]} />
          <meshStandardMaterial 
            color="#1e40af"
            metalness={0.8}
            roughness={0.2}
            emissive="#1e40af"
            emissiveIntensity={0.1}
          />
        </mesh>

        {/* Chest Panel */}
        <mesh position={[0, -1.2, 0.31]} castShadow>
          <boxGeometry args={[1, 0.8, 0.1]} />
          <meshStandardMaterial 
            color="#00f3ff"
            emissive="#00f3ff"
            emissiveIntensity={0.2}
            transparent
            opacity={0.8}
          />
        </mesh>

        {/* Legs */}
        <mesh position={[-0.4, -2.3, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 1.2, 8]} />
          <meshStandardMaterial 
            color="#374151"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0.4, -2.3, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 1.2, 8]} />
          <meshStandardMaterial 
            color="#374151"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Base */}
        <mesh position={[0, -3, 0]} castShadow>
          <cylinderGeometry args={[1, 1.2, 0.3, 8]} />
          <meshStandardMaterial 
            color="#334155"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </group>
    </Float>
  );
}

// Floating Tech Orbs
function TechOrbs() {
  const orbsRef = useRef([]);
  
  useFrame((state) => {
    orbsRef.current.forEach((orb, index) => {
      if (orb) {
        const time = state.clock.elapsedTime;
        const angle = time * 0.5 + (index * Math.PI * 2) / 4;
        const radius = 3 + Math.sin(time * 0.8 + index) * 0.5;
        
        orb.position.x = Math.cos(angle) * radius;
        orb.position.z = Math.sin(angle) * radius;
        orb.position.y = Math.sin(time * 1 + index) * 0.5;
        
        orb.rotation.x = time * 0.3;
        orb.rotation.y = time * 0.4;
      }
    });
  });

  const orbColors = ['#00f3ff', '#8b5cf6', '#ec4899', '#00f5d4'];

  return (
    <>
      {orbColors.map((color, index) => (
        <mesh
          key={index}
          ref={el => orbsRef.current[index] = el}
          castShadow
        >
          <icosahedronGeometry args={[0.3, 1]} />
          <meshStandardMaterial 
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </>
  );
}

// Data Stream Particles
function DataStream() {
  const particlesRef = useRef();
  const count = 50;
  
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  
  for (let i = 0; i < count * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 10;
    positions[i + 1] = (Math.random() - 0.5) * 10;
    positions[i + 2] = (Math.random() - 0.5) * 10;
    
    colors[i] = Math.random() * 0.5 + 0.5;     // R
    colors[i + 1] = Math.random() * 0.8 + 0.2; // G
    colors[i + 2] = Math.random() + 0.5;       // B
  }

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Quantum-Powered AI Automation";

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typing);
      }
    }, 100);

    return () => clearInterval(typing);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Elements */}
<div className="absolute inset-0">
  <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#60a5fa] rounded-full filter blur-3xl opacity-20 animate-float"></div>
  <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#00f5d4] rounded-full filter blur-3xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
  <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#f472b6] rounded-full filter blur-3xl opacity-20 animate-float" style={{animationDelay: '4s'}}></div>
</div>

{/* Floating Particles */}
<div className="absolute inset-0">
  {[...Array(30)].map((_, i) => (
    <div
      key={i}
      className="absolute w-1 h-1 bg-[#00f5d4] rounded-full animate-float"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 6}s`,
        animationDuration: `${3 + Math.random() * 4}s`,
      }}
    />
  ))}
</div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <div className="inline-block mb-6 px-4 py-2 glass-morphism rounded-full border border-[#8b5cf6]/30">
              <span className="text-[#00f3ff] text-sm font-semibold font-rajdhani">🤖 AI ROBOT ASSISTANT ACTIVE</span>
            </div>
            
            <h1 className="text-7xl lg:text-9xl font-black font-orbitron mb-6 leading-tight">
              <span className="text-gradient">DRAVEN</span>
              <br />
              <span className="text-white">AI</span>
            </h1>
            
            <div className="h-12 mb-8">
              <p className="text-2xl lg:text-3xl text-[#00f3ff] font-bold font-rajdhani">
                {displayText}
                <span className="animate-pulse">|</span>
              </p>
            </div>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed font-rajdhani">
              Meet your AI assistant - a sophisticated robot powered by quantum computing. 
              Designed to automate, optimize, and transform your digital workflow with intelligent precision.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <button className="group relative bg-gradient-to-r from-[#00f3ff] to-[#00f5d4] text-black px-10 py-5 rounded-2xl font-bold text-lg font-rajdhani transition-all duration-300 hover:scale-105 hover:neon-glow">
                <span className="relative z-10">🤖 ACTIVATE ASSISTANT</span>
                <div className="absolute inset-0 bg-white rounded-2xl transform scale-105 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>
              </button>
              
              <button className="group glass-morphism text-white px-10 py-5 rounded-2xl font-bold text-lg font-rajdhani transition-all duration-300 hover:scale-105 border-2 border-[#8b5cf6]/50 hover:border-[#00f3ff]">
                <span className="text-gradient">🎥 WATCH DEMO</span>
              </button>
            </div>

            {/* Robot Stats */}
            <div className="flex justify-center lg:justify-start gap-12 mt-12">
              {[
                { number: '99.9%', label: 'Accuracy' },
                { number: '24/7', label: 'Availability' },
                { number: '0.2s', label: 'Response Time' },
                { number: 'AI', label: 'Powered' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-[#00f3ff] mb-1 font-orbitron">{stat.number}</div>
                  <div className="text-gray-400 text-sm font-semibold font-rajdhani">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Robot Model */}
          <div className="relative h-96 lg:h-[700px]">
            <Canvas 
              className="rounded-3xl cursor-grab active:cursor-grabbing"
              shadows
              camera={{ position: [5, 2, 5], fov: 50 }}
            >
              {/* Lighting */}
<ambientLight intensity={0.4} />
<directionalLight
  position={[5, 5, 5]}
  intensity={1}
  color="#00f5d4"
  castShadow
  shadow-mapSize-width={1024}
  shadow-mapSize-height={1024}
/>
<pointLight position={[-5, -5, -5]} intensity={0.5} color="#f472b6" />
<pointLight position={[0, 3, 0]} intensity={0.3} color="#60a5fa" />
              
              {/* Robot and Effects */}
              <RobotHead />
              <TechOrbs />
              <DataStream />
              
              {/* Controls */}
              <OrbitControls 
                enableZoom={true}
                enablePan={false}
                autoRotate={true}
                autoRotateSpeed={0.5}
                minDistance={3}
                maxDistance={10}
                minPolarAngle={Math.PI / 6}
                maxPolarAngle={Math.PI / 1.5}
              />
            </Canvas>
            
            {/* Hologram Effect */}
            <div className="absolute inset-0 rounded-3xl border-2 border-[#8b5cf6]/40 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#8b5cf6]/5 to-transparent animate-pulse rounded-3xl"></div>
              <div className="absolute inset-0 hologram-effect rounded-3xl"></div>
            </div>
            
            {/* Status Indicators */}
<div className="absolute -top-4 -right-4 w-8 h-8 bg-[#00f5d4] rounded-full animate-pulse-glow"></div>
<div className="absolute -bottom-4 -left-4 w-6 h-6 bg-[#f472b6] rounded-full animate-pulse-glow" style={{animationDelay: '1.5s'}}></div>

{/* Robot Status */}
<div className="absolute bottom-4 left-4 glass-morphism rounded-xl px-3 py-2 border border-[#00f5d4]/30">
  <div className="flex items-center space-x-2">
    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
    <span className="text-[#00f5d4] text-sm font-exo">AI ACTIVE</span>
  </div>
</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#00f3ff] rounded-full flex justify-center">
          <div className="w-1 h-3 bg-[#00f3ff] rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
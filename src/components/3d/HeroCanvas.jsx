import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, MeshWobbleMaterial, Sphere, Box, Torus, Cylinder, Text, Html } from '@react-three/drei';
import * as THREE from 'three';

// Interactive Laptop Model built with 3D primitives
function Laptop3D({ isHovered, setIsHovered }) {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.15;
      groupRef.current.position.y = Math.sin(t * 1.2) * 0.1;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setIsHovered(true)}
      onPointerOut={() => setIsHovered(false)}
      scale={isHovered ? 1.05 : 1}
    >
      {/* Laptop Base */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[2.4, 0.1, 1.6]} />
        <meshStandardMaterial color="#E9D5FF" metalness={0.6} roughness={0.2} />
      </mesh>
      
      {/* Keyboard trackpad detail */}
      <mesh position={[0, -0.04, 0.4]}>
        <boxGeometry args={[0.7, 0.02, 0.5]} />
        <meshStandardMaterial color="#C084FC" metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Screen Frame */}
      <group position={[0, 0.7, -0.75]} rotation={[0.15, 0, 0]}>
        <mesh>
          <boxGeometry args={[2.3, 1.5, 0.08]} />
          <meshStandardMaterial color="#2E1065" metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* Screen Display */}
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.1, 1.3]} />
          <meshBasicMaterial color="#0F0919" />
        </mesh>

        {/* Code Content HTML inside Screen */}
        <Html transform distanceFactor={1.6} position={[0, 0, 0.05]} className="pointer-events-none select-none">
          <div className="w-[200px] h-[120px] bg-slate-950/90 text-pink-300 font-mono text-[8px] p-2 rounded border border-purple-500/40 shadow-inner overflow-hidden">
            <div className="flex items-center space-x-1 mb-1 border-b border-purple-800/40 pb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
              <span className="text-[7px] text-purple-400 ml-1">Renuka.java</span>
            </div>
            <p className="text-purple-300"><span className="text-pink-400">public class</span> <span className="text-cyan-300">Renuka</span> &#123;</p>
            <p className="pl-2 text-cyan-200">String role = <span className="text-green-300">"Developer"</span>;</p>
            <p className="pl-2 text-cyan-200">String focus = <span className="text-green-300">"Build & Learn"</span>;</p>
            <p className="pl-2 text-yellow-300">void <span className="text-pink-300">solve</span>() &#123;</p>
            <p className="pl-4 text-emerald-400">System.out.println("🚀");</p>
            <p className="pl-2">&#125;</p>
            <p>&#125;</p>
          </div>
        </Html>
      </group>
    </group>
  );
}

// 3D Floating Tech Badges (Java, React, DB, AI)
function FloatingTechBadges() {
  const javaRef = useRef();
  const reactRef = useRef();
  const dbRef = useRef();
  const aiRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (javaRef.current) javaRef.current.rotation.y = t * 0.8;
    if (reactRef.current) reactRef.current.rotation.z = t * 0.5;
    if (dbRef.current) dbRef.current.rotation.y = t * 0.6;
    if (aiRef.current) {
      aiRef.current.rotation.x = t * 0.4;
      aiRef.current.rotation.y = t * 0.7;
    }
  });

  return (
    <>
      {/* Floating Java Badge */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1.5} position={[-2.2, 1.2, 0.5]}>
        <group ref={javaRef}>
          <Box args={[0.7, 0.7, 0.7]}>
            <MeshWobbleMaterial color="#F472B6" speed={1.5} factor={0.3} factorSpeed={0.5} roughness={0.2} metalness={0.3} />
          </Box>
          <Text position={[0, 0, 0.36]} fontSize={0.25} color="#FFFFFF">
            ☕ Java
          </Text>
        </group>
      </Float>

      {/* Floating React Atom Badge */}
      <Float speed={2.5} rotationIntensity={1.2} floatIntensity={2} position={[2.2, 1.5, -0.2]}>
        <group ref={reactRef}>
          <Torus args={[0.6, 0.08, 16, 100]}>
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.4} />
          </Torus>
          <Torus args={[0.6, 0.08, 16, 100]} rotation={[Math.PI / 3, 0, 0]}>
            <meshStandardMaterial color="#C084FC" emissive="#C084FC" emissiveIntensity={0.4} />
          </Torus>
          <Sphere args={[0.2, 16, 16]}>
            <meshStandardMaterial color="#FFFFFF" />
          </Sphere>
        </group>
      </Float>

      {/* Floating Database Cylinder */}
      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.2} position={[-1.8, -1.2, 0.8]}>
        <group ref={dbRef}>
          <Cylinder args={[0.4, 0.4, 0.6, 32]}>
            <meshStandardMaterial color="#DDD6FE" metalness={0.5} roughness={0.2} />
          </Cylinder>
          <Text position={[0, 0, 0.42]} fontSize={0.2} color="#2E1065">
            🛢️ DB
          </Text>
        </group>
      </Float>

      {/* Floating AI Octahedron */}
      <Float speed={2.2} rotationIntensity={1.5} floatIntensity={1.8} position={[1.9, -1.0, 0.6]}>
        <group ref={aiRef}>
          <mesh>
            <octahedronGeometry args={[0.5, 0]} />
            <meshStandardMaterial color="#FBCFE8" wireframe color1="#F472B6" />
          </mesh>
          <Text position={[0, 0, 0.55]} fontSize={0.22} color="#F472B6">
            🤖 AI
          </Text>
        </group>
      </Float>
    </>
  );
}

// Pastel Floating Cubes and Glowing Particles
function ParticleField() {
  const particlesRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.05;
    }
  });

  // Create array of random floating elements
  const items = Array.from({ length: 18 }, (_, i) => ({
    pos: [
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 6,
      (Math.random() - 0.5) * 4
    ],
    scale: Math.random() * 0.2 + 0.1,
    color: ['#F472B6', '#C084FC', '#38BDF8', '#FFD6A5', '#DDD6FE'][i % 5]
  }));

  return (
    <group ref={particlesRef}>
      {items.map((item, index) => (
        <Float key={index} speed={1.5 + (index % 3) * 0.5} floatIntensity={2}>
          <Sphere args={[item.scale, 16, 16]} position={item.pos}>
            <meshStandardMaterial
              color={item.color}
              transparent
              opacity={0.7}
              emissive={item.color}
              emissiveIntensity={0.3}
            />
          </Sphere>
        </Float>
      ))}
    </group>
  );
}

export default function HeroCanvas() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="w-full h-[380px] sm:h-[450px] lg:h-[520px] relative rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#F472B6" />
        <directionalLight position={[-5, -5, 2]} intensity={0.8} color="#38BDF8" />
        <pointLight position={[0, 2, 2]} intensity={1.5} color="#C084FC" />

        <Laptop3D isHovered={isHovered} setIsHovered={setIsHovered} />
        <FloatingTechBadges />
        <ParticleField />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 2.5}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}

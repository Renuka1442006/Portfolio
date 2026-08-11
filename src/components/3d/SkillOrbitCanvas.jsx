import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Sphere, Line } from '@react-three/drei';
import * as THREE from 'three';

const ORBIT_ITEMS = [
  { name: "☕ Java", color: "#F472B6", radius: 2.2, speed: 0.7, offset: 0 },
  { name: "⚛️ React", color: "#38BDF8", radius: 2.2, speed: 0.7, offset: Math.PI / 4 },
  { name: "⚡ Node.js", color: "#4ADE80", radius: 2.2, speed: 0.7, offset: (2 * Math.PI) / 4 },
  { name: "🛢️ MongoDB", color: "#A7F3D0", radius: 2.2, speed: 0.7, offset: (3 * Math.PI) / 4 },
  { name: "📊 SQL", color: "#FDBA74", radius: 3.2, speed: 0.5, offset: 0 },
  { name: "🧠 DSA", color: "#F472B6", radius: 3.2, speed: 0.5, offset: Math.PI / 3 },
  { name: "🤖 AI", color: "#C084FC", radius: 3.2, speed: 0.5, offset: (2 * Math.PI) / 3 },
  { name: "🔀 Git", color: "#FB7185", radius: 3.2, speed: 0.5, offset: (4 * Math.PI) / 3 }
];

function CentralCore() {
  const coreRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <group ref={coreRef}>
      {/* Central Pulsing Sphere */}
      <Sphere args={[0.85, 32, 32]}>
        <meshStandardMaterial
          color="#C084FC"
          emissive="#A855F7"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.4}
        />
      </Sphere>

      {/* Central Brand Label */}
      <Text
        position={[0, 0, 0.9]}
        fontSize={0.28}
        color="#FFFFFF"
        anchorX="center"
        anchorY="middle"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        RENuka
      </Text>
    </group>
  );
}

function OrbitingNode({ item }) {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * item.speed + item.offset;
    const x = Math.cos(t) * item.radius;
    const z = Math.sin(t) * item.radius;
    const y = Math.sin(t * 2) * 0.4;

    if (meshRef.current) {
      meshRef.current.position.set(x, y, z);
    }
  });

  return (
    <group ref={meshRef}>
      <Sphere args={[0.32, 16, 16]}>
        <meshStandardMaterial
          color={item.color}
          emissive={item.color}
          emissiveIntensity={0.4}
          roughness={0.3}
        />
      </Sphere>
      <Text
        position={[0, 0.45, 0]}
        fontSize={0.22}
        color="#F3E8FF"
        anchorX="center"
        anchorY="middle"
      >
        {item.name}
      </Text>
    </group>
  );
}

// Visual Orbit Rings
function OrbitRings() {
  const points1 = [];
  const points2 = [];
  const radius1 = 2.2;
  const radius2 = 3.2;
  const segments = 64;

  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    points1.push(new THREE.Vector3(Math.cos(theta) * radius1, 0, Math.sin(theta) * radius1));
    points2.push(new THREE.Vector3(Math.cos(theta) * radius2, 0, Math.sin(theta) * radius2));
  }

  return (
    <>
      <Line points={points1} color="#C084FC" lineWidth={1} transparent opacity={0.3} />
      <Line points={points2} color="#38BDF8" lineWidth={1} transparent opacity={0.3} />
    </>
  );
}

export default function SkillOrbitCanvas() {
  return (
    <div className="w-full h-[360px] sm:h-[420px] relative rounded-3xl overflow-hidden glass-panel border border-purple-300/40 dark:border-purple-800/40">
      <div className="absolute top-4 left-4 z-10 text-xs font-semibold px-3 py-1.5 rounded-full bg-purple-500/20 text-purple-700 dark:text-purple-300 backdrop-blur-md">
        💡 Drag to rotate 3D Orbit
      </div>
      
      <Canvas camera={{ position: [0, 2.5, 6], fov: 45 }}>
        <ambientLight intensity={0.9} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#F472B6" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#38BDF8" />

        <CentralCore />
        <OrbitRings />

        {ORBIT_ITEMS.map((item, idx) => (
          <OrbitingNode key={idx} item={item} />
        ))}

        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
}

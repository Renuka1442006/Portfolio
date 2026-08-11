import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

function MailEnvelope() {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(t * 0.8) * 0.3;
      meshRef.current.rotation.x = Math.cos(t * 0.5) * 0.1;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Envelope Back Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 1.4, 0.1]} />
        <meshStandardMaterial color="#F472B6" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Envelope Front Flap */}
      <mesh position={[0, 0.1, 0.06]} rotation={[0.4, 0, 0]}>
        <coneGeometry args={[1.3, 0.9, 3]} />
        <meshStandardMaterial color="#C084FC" roughness={0.3} />
      </mesh>

      {/* Glowing Mail Heart / Send Badge */}
      <mesh position={[0, 0, 0.12]}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.6} />
      </mesh>

      <Text position={[0, 0, 0.36]} fontSize={0.2} color="#FFFFFF">
        ✉️ Let's Connect!
      </Text>
    </group>
  );
}

export default function Mail3DCanvas() {
  return (
    <div className="w-full h-[220px] sm:h-[260px] relative">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }}>
        <ambientLight intensity={0.9} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#F472B6" />
        <pointLight position={[-5, -5, -5]} intensity={1} color="#38BDF8" />

        <Float speed={2} floatIntensity={1.5} rotationIntensity={0.5}>
          <MailEnvelope />
        </Float>

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}

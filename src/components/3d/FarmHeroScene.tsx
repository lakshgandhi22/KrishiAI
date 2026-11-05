/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * 3D Farm Hero Scene
 * Features: Rotating low-poly farm field, crop rows, sun, cloud, animated rain droplets,
 * OrbitControls with zoom disabled to prevent scroll hijacking.
 */

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { SceneErrorBoundary } from './ErrorBoundary';

function RainDroplets({ count = 28 }: { count?: number }) {
  const dropsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Pre-generate drop initial positions
  const dropsData = useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 2.8,
      y: 1.5 + Math.random() * 2.0,
      z: (Math.random() - 0.5) * 2.8,
      speed: 0.04 + Math.random() * 0.03,
    }));
  }, [count]);

  useFrame((_, delta) => {
    if (!dropsRef.current) return;
    const boundedDelta = Math.min(delta, 0.1);

    dropsData.forEach((drop, i) => {
      drop.y -= drop.speed * (boundedDelta * 60);
      if (drop.y < 0.2) {
        drop.y = 2.8 + Math.random() * 0.5;
      }
      dummy.position.set(drop.x, drop.y, drop.z);
      dummy.scale.set(0.04, 0.15, 0.04);
      dummy.updateMatrix();
      dropsRef.current!.setMatrixAt(i, dummy.matrix);
    });
    dropsRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={dropsRef} args={[undefined, undefined, count]}>
      <cylinderGeometry args={[0.03, 0.03, 0.2, 4]} />
      <meshBasicMaterial color="#60A5FA" transparent opacity={0.65} />
    </instancedMesh>
  );
}

function FarmModel() {
  const groupRef = useRef<THREE.Group>(null);
  const cloudRef = useRef<THREE.Group>(null);
  const sunRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const boundedDelta = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += boundedDelta * 0.2;
    }
    if (sunRef.current) {
      sunRef.current.rotation.y += boundedDelta * 0.4;
    }
    if (cloudRef.current) {
      cloudRef.current.position.x = Math.sin(Date.now() * 0.001) * 0.3;
    }
  });

  // Generate crop plants in 4 rows
  const cropRows = useMemo(() => {
    const rows = [];
    const rowZ = [-1.2, -0.4, 0.4, 1.2];
    for (const z of rowZ) {
      for (let x = -1.5; x <= 1.5; x += 0.6) {
        rows.push({
          x: x + (Math.random() - 0.5) * 0.1,
          z: z,
          scale: 0.8 + Math.random() * 0.4,
          rotY: Math.random() * Math.PI,
        });
      }
    }
    return rows;
  }, []);

  return (
    <group ref={groupRef} position={[0, -0.4, 0]}>
      {/* Farm Soil Base Block */}
      <mesh position={[0, -0.3, 0]} receiveShadow>
        <boxGeometry args={[4.2, 0.6, 4.2]} />
        <meshStandardMaterial color="#5D4037" roughness={0.9} />
      </mesh>

      {/* Raised Crop Furrows */}
      {[-1.2, -0.4, 0.4, 1.2].map((z, idx) => (
        <mesh key={idx} position={[0, 0.05, z]} receiveShadow>
          <boxGeometry args={[3.8, 0.14, 0.5]} />
          <meshStandardMaterial color="#6D4C41" roughness={0.85} />
        </mesh>
      ))}

      {/* Crop Plants */}
      {cropRows.map((crop, idx) => (
        <group key={idx} position={[crop.x, 0.12, crop.z]} rotation={[0, crop.rotY, 0]} scale={crop.scale}>
          {/* Stem */}
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.02, 0.03, 0.3, 4]} />
            <meshStandardMaterial color="#2E7D32" roughness={0.6} />
          </mesh>
          {/* Left Leaf */}
          <mesh position={[-0.1, 0.22, 0]} rotation={[0, 0, -0.6]}>
            <sphereGeometry args={[0.09, 5, 4]} />
            <meshStandardMaterial color="#388E3C" roughness={0.5} />
          </mesh>
          {/* Right Leaf */}
          <mesh position={[0.1, 0.26, 0]} rotation={[0, 0, 0.6]}>
            <sphereGeometry args={[0.09, 5, 4]} />
            <meshStandardMaterial color="#4CAF50" roughness={0.5} />
          </mesh>
          {/* Small Top Bloom / Pod */}
          <mesh position={[0, 0.33, 0]}>
            <sphereGeometry args={[0.05, 5, 5]} />
            <meshStandardMaterial color="#F59E0B" roughness={0.4} />
          </mesh>
        </group>
      ))}

      {/* Sun */}
      <mesh ref={sunRef} position={[1.8, 2.5, -1.5]}>
        <sphereGeometry args={[0.42, 12, 12]} />
        <meshStandardMaterial color="#FBBF24" emissive="#F59E0B" emissiveIntensity={0.6} roughness={0.3} />
      </mesh>

      {/* Cloud */}
      <group ref={cloudRef} position={[-0.4, 2.3, 0.2]}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.38, 8, 8]} />
          <meshStandardMaterial color="#F1F5F9" roughness={0.8} />
        </mesh>
        <mesh position={[0.32, -0.05, 0.1]}>
          <sphereGeometry args={[0.28, 8, 8]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.8} />
        </mesh>
        <mesh position={[-0.3, -0.08, -0.05]}>
          <sphereGeometry args={[0.26, 8, 8]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.8} />
        </mesh>
      </group>

      {/* Rain Droplets */}
      <RainDroplets count={24} />
    </group>
  );
}

export const FarmHeroScene: React.FC = () => {
  return (
    <SceneErrorBoundary fallbackType="farm">
      <div className="w-full h-[340px] md:h-[400px] relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#E0F2FE]/60 via-[#F0FDF4]/70 to-[#FAF8F5] border border-stone-200 shadow-sm cursor-grab active:cursor-grabbing">
        <Canvas
          camera={{ position: [3.8, 3.2, 4.2], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 8, 4]} intensity={1.2} castShadow />
          <hemisphereLight args={['#BAE6FD', '#5D4037', 0.6]} />
          
          <FarmModel />

          {/* OrbitControls with zoom completely disabled so page scrolling is never intercepted */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2.3}
            rotateSpeed={0.8}
            dampingFactor={0.08}
          />
        </Canvas>

        {/* Interaction Hint Overlay */}
        <div className="absolute bottom-3 right-3 pointer-events-none bg-stone-900/60 backdrop-blur-sm text-stone-100 text-[11px] font-medium px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
          <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>Drag to rotate 3D farm</span>
        </div>
      </div>
    </SceneErrorBoundary>
  );
};

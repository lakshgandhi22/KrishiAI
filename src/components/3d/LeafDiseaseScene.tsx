/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * 3D Leaf Disease Scene
 * Features: 3D rotating crop leaf displaying necrotic lesion spots
 * where pathogen infection is detected upon diagnostic analysis.
 */

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { SceneErrorBoundary } from './ErrorBoundary';

interface LeafDiseaseSceneProps {
  showSpots?: boolean;
  diseaseName?: string;
  isAnalysing?: boolean;
}

function LeafModel({ showSpots = true, isAnalysing = false }: { showSpots?: boolean; isAnalysing?: boolean }) {
  const leafGroupRef = useRef<THREE.Group>(null);
  const scanRingRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const boundedDelta = Math.min(delta, 0.05);
    if (leafGroupRef.current) {
      leafGroupRef.current.rotation.y += boundedDelta * (isAnalysing ? 1.2 : 0.4);
    }
    if (scanRingRef.current && isAnalysing) {
      scanRingRef.current.position.y = Math.sin(Date.now() * 0.006) * 1.2;
    }
  });

  // Coordinates of lesion spots across leaf lamina
  const spots = [
    { x: 0.35, y: 0.35, z: 0.04, radius: 0.16 },
    { x: -0.4, y: 0.1, z: 0.04, radius: 0.14 },
    { x: 0.2, y: -0.3, z: 0.03, radius: 0.18 },
    { x: -0.25, y: -0.5, z: 0.03, radius: 0.12 },
    { x: 0.45, y: -0.15, z: 0.04, radius: 0.15 },
  ];

  return (
    <group ref={leafGroupRef} position={[0, 0, 0]}>
      {/* Petiole / Stem */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[0.04, 0.05, 0.8, 6]} />
        <meshStandardMaterial color="#33691E" roughness={0.7} />
      </mesh>

      {/* Main Leaf Lamina (Organic Oval Leaf) */}
      <group position={[0, 0, 0]}>
        {/* Leaf Upper Blade (Left Half) */}
        <mesh position={[-0.4, 0, 0]} rotation={[0, -0.15, 0.05]} castShadow receiveShadow>
          <cylinderGeometry args={[0.7, 0.5, 1.8, 12, 1, false, 0, Math.PI]} />
          <meshStandardMaterial
            color={showSpots ? "#43A047" : "#2E7D32"}
            roughness={0.6}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Leaf Upper Blade (Right Half) */}
        <mesh position={[0.4, 0, 0]} rotation={[0, 0.15, -0.05]} castShadow receiveShadow>
          <cylinderGeometry args={[0.7, 0.5, 1.8, 12, 1, false, Math.PI, Math.PI]} />
          <meshStandardMaterial
            color={showSpots ? "#43A047" : "#2E7D32"}
            roughness={0.6}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Central Midrib Vein */}
        <mesh position={[0, 0, 0.03]}>
          <cylinderGeometry args={[0.035, 0.05, 2.0, 6]} />
          <meshStandardMaterial color="#689F38" roughness={0.5} />
        </mesh>

        {/* Lateral Veins */}
        {[-0.6, -0.2, 0.2, 0.6].map((y, idx) => (
          <group key={idx} position={[0, y, 0.02]}>
            {/* Left lateral vein */}
            <mesh position={[-0.32, 0.08, 0]} rotation={[0, 0, -0.4]}>
              <boxGeometry args={[0.6, 0.018, 0.015]} />
              <meshStandardMaterial color="#689F38" roughness={0.6} />
            </mesh>
            {/* Right lateral vein */}
            <mesh position={[0.32, 0.08, 0]} rotation={[0, 0, 0.4]}>
              <boxGeometry args={[0.6, 0.018, 0.015]} />
              <meshStandardMaterial color="#689F38" roughness={0.6} />
            </mesh>
          </group>
        ))}

        {/* Pathogen Lesion Spots (Cercospora Fungal Spots) */}
        {showSpots && spots.map((spot, idx) => (
          <group key={idx} position={[spot.x, spot.y, spot.z]}>
            {/* Chlorotic Outer Yellow Halo */}
            <mesh position={[0, 0, 0.005]}>
              <circleGeometry args={[spot.radius * 1.45, 12]} />
              <meshBasicMaterial color="#FACC15" side={THREE.DoubleSide} transparent opacity={0.85} />
            </mesh>
            {/* Necrotic Brown Spot Core */}
            <mesh position={[0, 0, 0.01]}>
              <circleGeometry args={[spot.radius, 12]} />
              <meshStandardMaterial color="#5D4037" roughness={0.9} side={THREE.DoubleSide} />
            </mesh>
            {/* Ashy Gray Fungal Center */}
            <mesh position={[0, 0, 0.015]}>
              <circleGeometry args={[spot.radius * 0.45, 8]} />
              <meshStandardMaterial color="#D7CCC8" roughness={0.95} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Active Laser Scan Ring during analysis animation */}
      {isAnalysing && (
        <mesh ref={scanRingRef} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.3, 0.03, 8, 24]} />
          <meshBasicMaterial color="#10B981" />
        </mesh>
      )}
    </group>
  );
}

export const LeafDiseaseScene: React.FC<LeafDiseaseSceneProps> = ({
  showSpots = true,
  diseaseName = "Cercospora Leaf Spot",
  isAnalysing = false,
}) => {
  return (
    <SceneErrorBoundary fallbackType="leaf">
      <div className="w-full h-[320px] md:h-[360px] relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#F0FDF4]/60 via-[#FAF8F5] to-[#F5F1EA] border border-stone-200 shadow-sm cursor-grab active:cursor-grabbing">
        {/* Status HUD Header */}
        <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-sm border border-stone-200 px-3 py-1.5 rounded-lg shadow-xs flex items-center gap-2">
          <span className="text-xs font-semibold text-stone-800">3D Leaf Model</span>
          <span className="text-stone-300">·</span>
          {isAnalysing ? (
            <span className="text-[11px] px-2 py-0.5 rounded-md font-semibold bg-emerald-100 text-emerald-900 flex items-center gap-1.5">
              <span>Scanning foliar surface...</span>
            </span>
          ) : showSpots ? (
            <span className="text-[11px] px-2 py-0.5 rounded-md font-semibold bg-amber-100 text-amber-900 flex items-center gap-1.5">
              <span>{diseaseName}</span>
            </span>
          ) : (
            <span className="text-[11px] px-2 py-0.5 rounded-md font-semibold bg-emerald-100 text-emerald-800">
              Healthy Reference Leaf
            </span>
          )}
        </div>

        <Canvas
          camera={{ position: [0, 0, 3.4], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.9} />
          <directionalLight position={[3, 5, 4]} intensity={1.2} />
          <directionalLight position={[-3, -3, -2]} intensity={0.5} />

          <LeafModel showSpots={showSpots} isAnalysing={isAnalysing} />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.5}
            rotateSpeed={0.8}
            dampingFactor={0.08}
          />
        </Canvas>

        <div className="absolute bottom-2.5 right-3 pointer-events-none bg-stone-900/60 backdrop-blur-sm text-stone-100 text-[11px] px-2.5 py-1 rounded-full flex items-center gap-1.5">
          <span>Rotate 3D leaf</span>
        </div>
      </div>
    </SceneErrorBoundary>
  );
};

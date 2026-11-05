/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * 3D Irrigation Scene
 * Features: 3D soil profile block, interactive water table level,
 * dynamic plant color and turgidity reflecting moisture recommendation.
 */

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { SceneErrorBoundary } from './ErrorBoundary';

interface IrrigationSceneProps {
  soilType?: 'sandy' | 'loamy' | 'clay';
  waterLevel?: number; // 0.0 to 1.0
  soilStatus?: 'dry' | 'optimal' | 'saturated';
  plantVisualState?: 'wilted' | 'healthy' | 'stressed';
}

function SoilProfileModel({
  soilType = 'loamy',
  waterLevel = 0.5,
  soilStatus = 'optimal',
  plantVisualState = 'healthy',
}: IrrigationSceneProps) {
  const waterMeshRef = useRef<THREE.Mesh>(null);
  const plantGroupRef = useRef<THREE.Group>(null);

  // Soil color based on type and moisture
  const soilColor = React.useMemo(() => {
    if (soilType === 'sandy') {
      return soilStatus === 'dry' ? '#D7CCC8' : '#BCAAA4';
    }
    if (soilType === 'clay') {
      return soilStatus === 'dry' ? '#A1887F' : '#6D4C41';
    }
    // loamy default
    return soilStatus === 'dry' ? '#795548' : '#4E342E';
  }, [soilType, soilStatus]);

  // Plant colors based on visual state
  const plantColor = React.useMemo(() => {
    if (plantVisualState === 'wilted') return '#C0CA33'; // yellowish wilting
    if (plantVisualState === 'stressed') return '#8BC34A'; // pale green
    return '#2E7D32'; // vibrant rich green
  }, [plantVisualState]);

  // Leaf droop angle (radians)
  const leafDroop = plantVisualState === 'wilted' ? 0.95 : plantVisualState === 'stressed' ? 0.7 : 0.45;

  useFrame((_, delta) => {
    if (waterMeshRef.current) {
      // Subtle water shimmer
      const targetY = -0.6 + waterLevel * 0.9;
      waterMeshRef.current.position.y = THREE.MathUtils.damp(
        waterMeshRef.current.position.y,
        targetY,
        4,
        delta
      );
    }
  });

  return (
    <group position={[0, -0.2, 0]}>
      {/* Soil Cross-Section Block */}
      <mesh position={[0, -0.4, 0]} receiveShadow>
        <boxGeometry args={[2.8, 1.4, 2.8]} />
        <meshStandardMaterial color={soilColor} roughness={0.92} />
      </mesh>

      {/* Soil Top Crust Layer */}
      <mesh position={[0, 0.31, 0]}>
        <boxGeometry args={[2.82, 0.04, 2.82]} />
        <meshStandardMaterial
          color={soilStatus === 'saturated' ? '#3E2723' : soilColor}
          roughness={0.95}
        />
      </mesh>

      {/* Internal Cutaway Water Table Indicator Plane */}
      <mesh ref={waterMeshRef} position={[0, -0.6 + waterLevel * 0.9, 0]}>
        <boxGeometry args={[2.84, 0.06, 2.84]} />
        <meshStandardMaterial
          color="#0284C7"
          transparent
          opacity={0.65}
          roughness={0.1}
          metalness={0.4}
        />
      </mesh>

      {/* Root System inside soil (semi-visible near cutaway edges) */}
      <group position={[0, 0.2, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.04, 0.01, 0.6, 5]} />
          <meshStandardMaterial color="#EFEBE9" roughness={0.8} />
        </mesh>
        <mesh position={[0.2, -0.35, 0.1]} rotation={[0, 0, -0.4]}>
          <cylinderGeometry args={[0.02, 0.005, 0.4, 4]} />
          <meshStandardMaterial color="#EFEBE9" roughness={0.8} />
        </mesh>
        <mesh position={[-0.2, -0.35, -0.1]} rotation={[0, 0, 0.4]}>
          <cylinderGeometry args={[0.02, 0.005, 0.4, 4]} />
          <meshStandardMaterial color="#EFEBE9" roughness={0.8} />
        </mesh>
      </group>

      {/* Above-Ground Crop Plant */}
      <group ref={plantGroupRef} position={[0, 0.32, 0]}>
        {/* Main Stem */}
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.035, 0.05, 0.8, 6]} />
          <meshStandardMaterial color={plantColor} roughness={0.6} />
        </mesh>

        {/* Lower Leaves (Droop based on moisture) */}
        <group position={[0, 0.3, 0]}>
          <mesh position={[0.3, -leafDroop * 0.15, 0]} rotation={[0, 0, leafDroop]}>
            <boxGeometry args={[0.5, 0.03, 0.18]} />
            <meshStandardMaterial color={plantColor} roughness={0.5} />
          </mesh>
          <mesh position={[-0.3, -leafDroop * 0.15, 0]} rotation={[0, 0, -leafDroop]}>
            <boxGeometry args={[0.5, 0.03, 0.18]} />
            <meshStandardMaterial color={plantColor} roughness={0.5} />
          </mesh>
        </group>

        {/* Mid Leaves */}
        <group position={[0, 0.55, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh position={[0.28, -leafDroop * 0.12, 0]} rotation={[0, 0, leafDroop * 0.8]}>
            <boxGeometry args={[0.45, 0.03, 0.16]} />
            <meshStandardMaterial color={plantColor} roughness={0.5} />
          </mesh>
          <mesh position={[-0.28, -leafDroop * 0.12, 0]} rotation={[0, 0, -leafDroop * 0.8]}>
            <boxGeometry args={[0.45, 0.03, 0.16]} />
            <meshStandardMaterial color={plantColor} roughness={0.5} />
          </mesh>
        </group>

        {/* Top Canopy Sprout */}
        <group position={[0, 0.8, 0]}>
          <mesh position={[0.12, 0.1, 0]} rotation={[0, 0, 0.3]}>
            <boxGeometry args={[0.28, 0.02, 0.12]} />
            <meshStandardMaterial color={plantVisualState === 'wilted' ? '#AFB42B' : '#66BB6A'} roughness={0.5} />
          </mesh>
          <mesh position={[-0.12, 0.1, 0]} rotation={[0, 0, -0.3]}>
            <boxGeometry args={[0.28, 0.02, 0.12]} />
            <meshStandardMaterial color={plantVisualState === 'wilted' ? '#AFB42B' : '#66BB6A'} roughness={0.5} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export const IrrigationScene: React.FC<IrrigationSceneProps> = (props) => {
  return (
    <SceneErrorBoundary fallbackType="irrigation">
      <div className="w-full h-[320px] md:h-[360px] relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#F0FDF4]/70 via-[#FAF8F5] to-[#F5F1EA] border border-stone-200 shadow-sm cursor-grab active:cursor-grabbing">
        {/* Status HUD Header */}
        <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-sm border border-stone-200 px-3 py-1.5 rounded-lg shadow-xs flex items-center gap-2">
          <span className="text-xs font-semibold text-stone-800 capitalize">
            {props.soilType || 'Loamy'} Soil
          </span>
          <span className="text-stone-300">·</span>
          <span className={`text-[11px] px-2 py-0.5 rounded-md font-semibold ${
            props.soilStatus === 'dry'
              ? 'bg-amber-100 text-amber-900'
              : props.soilStatus === 'saturated'
              ? 'bg-blue-100 text-blue-900'
              : 'bg-emerald-100 text-emerald-900'
          }`}>
            Moisture: {props.soilStatus || 'Optimal'}
          </span>
          <span className="text-stone-300">·</span>
          <span className="text-[11px] text-stone-600">
            Plant: {props.plantVisualState || 'Healthy'}
          </span>
        </div>

        <Canvas
          camera={{ position: [3.4, 2.6, 3.6], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[4, 7, 3]} intensity={1.2} castShadow />
          <hemisphereLight args={['#F0FDF4', '#5D4037', 0.6]} />

          <SoilProfileModel {...props} />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2.3}
            rotateSpeed={0.8}
            dampingFactor={0.08}
          />
        </Canvas>

        <div className="absolute bottom-2.5 right-3 pointer-events-none bg-stone-900/60 backdrop-blur-sm text-stone-100 text-[11px] px-2.5 py-1 rounded-full flex items-center gap-1.5">
          <span>Rotate 3D soil core</span>
        </div>
      </div>
    </SceneErrorBoundary>
  );
};

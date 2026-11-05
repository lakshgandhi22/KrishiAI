/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * 3D Weather Scene
 * Changes dynamically based on selected day from 5-day forecast:
 * 'Sunny' | 'Cloudy' | 'Rain' | 'Heatwave' | 'Breeze'
 */

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { SceneErrorBoundary } from './ErrorBoundary';

interface WeatherSceneProps {
  condition: string; // 'Sunny' | 'Cloudy' | 'Rain' | 'Heatwave' | 'Breeze'
  temperature?: number;
  dayLabel?: string;
}

function WeatherRain({ active = true }: { active: boolean }) {
  const dropsRef = useRef<THREE.InstancedMesh>(null);
  const count = 48;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const dropsData = useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 3.5,
      y: 0.5 + Math.random() * 3.0,
      z: (Math.random() - 0.5) * 3.5,
      speed: 0.08 + Math.random() * 0.05,
    }));
  }, [count]);

  useFrame((_, delta) => {
    if (!active || !dropsRef.current) return;
    const boundedDelta = Math.min(delta, 0.1);

    dropsData.forEach((drop, i) => {
      drop.y -= drop.speed * (boundedDelta * 60);
      if (drop.y < -0.2) {
        drop.y = 3.2 + Math.random() * 0.4;
      }
      dummy.position.set(drop.x, drop.y, drop.z);
      dummy.scale.set(0.03, 0.25, 0.03);
      dummy.updateMatrix();
      dropsRef.current!.setMatrixAt(i, dummy.matrix);
    });
    dropsRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!active) return null;

  return (
    <instancedMesh ref={dropsRef} args={[undefined, undefined, count]}>
      <cylinderGeometry args={[0.02, 0.02, 0.3, 4]} />
      <meshBasicMaterial color="#38BDF8" transparent opacity={0.7} />
    </instancedMesh>
  );
}

function WeatherEnvironment({ condition }: { condition: string }) {
  const sunGroupRef = useRef<THREE.Group>(null);
  const cloudGroupRef = useRef<THREE.Group>(null);
  const breezeGroupRef = useRef<THREE.Group>(null);
  const groundRef = useRef<THREE.Mesh>(null);

  const isRain = condition.toLowerCase().includes('rain');
  const isCloudy = condition.toLowerCase().includes('cloud');
  const isHeatwave = condition.toLowerCase().includes('heat');
  const isBreeze = condition.toLowerCase().includes('breeze');
  const isSunny = !isRain && !isCloudy && !isHeatwave;

  useFrame((_, delta) => {
    const boundedDelta = Math.min(delta, 0.05);

    if (sunGroupRef.current) {
      sunGroupRef.current.rotation.y += boundedDelta * (isHeatwave ? 0.8 : 0.3);
      if (isHeatwave) {
        const pulse = 1 + Math.sin(Date.now() * 0.005) * 0.08;
        sunGroupRef.current.scale.set(pulse, pulse, pulse);
      }
    }

    if (cloudGroupRef.current) {
      cloudGroupRef.current.position.x = Math.sin(Date.now() * 0.0008) * 0.4;
    }

    if (breezeGroupRef.current) {
      breezeGroupRef.current.rotation.y += boundedDelta * 0.5;
    }
  });

  return (
    <group position={[0, -0.4, 0]}>
      {/* Base Terrain Hill */}
      <mesh ref={groundRef} position={[0, -0.2, 0]} receiveShadow>
        <cylinderGeometry args={[2.0, 2.3, 0.4, 16]} />
        <meshStandardMaterial
          color={isHeatwave ? "#A1887F" : isRain ? "#3E2723" : "#558B2F"}
          roughness={isRain ? 0.3 : 0.9}
          metalness={isRain ? 0.2 : 0}
        />
      </mesh>

      {/* Small farm crop patches on the terrain */}
      {[-0.8, 0, 0.8].map((x, i) => (
        <group key={i} position={[x, 0.05, 0]}>
          <mesh position={[0, 0.15, 0]}>
            <coneGeometry args={[0.18, 0.35, 5]} />
            <meshStandardMaterial
              color={isHeatwave ? "#9E9D24" : isRain ? "#2E7D32" : "#43A047"}
              roughness={0.7}
            />
          </mesh>
        </group>
      ))}

      {/* Puddle when raining */}
      {isRain && (
        <mesh position={[0.4, 0.01, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.5, 16]} />
          <meshStandardMaterial color="#0284C7" roughness={0.1} metalness={0.8} opacity={0.8} transparent />
        </mesh>
      )}

      {/* Sun (Prominent in Sunny & Heatwave) */}
      {(isSunny || isHeatwave) && (
        <group ref={sunGroupRef} position={[isHeatwave ? 0 : 1.4, 2.0, isHeatwave ? 0 : -1.0]}>
          <mesh>
            <sphereGeometry args={[isHeatwave ? 0.6 : 0.45, 16, 16]} />
            <meshStandardMaterial
              color={isHeatwave ? "#EA580C" : "#F59E0B"}
              emissive={isHeatwave ? "#EF4444" : "#FBBF24"}
              emissiveIntensity={isHeatwave ? 0.9 : 0.6}
            />
          </mesh>
          {/* Sun Rays / Corona */}
          {Array.from({ length: 8 }).map((_, idx) => {
            const angle = (idx / 8) * Math.PI * 2;
            return (
              <mesh key={idx} position={[Math.cos(angle) * (isHeatwave ? 0.9 : 0.7), Math.sin(angle) * (isHeatwave ? 0.9 : 0.7), 0]}>
                <boxGeometry args={[0.08, 0.2, 0.04]} />
                <meshBasicMaterial color={isHeatwave ? "#F97316" : "#FDE047"} />
              </mesh>
            );
          })}
        </group>
      )}

      {/* Clouds (Prominent in Cloudy & Rain & Breeze) */}
      {(isCloudy || isRain || isBreeze) && (
        <group ref={cloudGroupRef} position={[0, isRain ? 1.8 : 2.1, 0]}>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[isRain ? 0.55 : 0.48, 10, 10]} />
            <meshStandardMaterial color={isRain ? "#475569" : "#F1F5F9"} roughness={0.9} />
          </mesh>
          <mesh position={[0.45, -0.05, 0.1]}>
            <sphereGeometry args={[isRain ? 0.42 : 0.38, 8, 8]} />
            <meshStandardMaterial color={isRain ? "#334155" : "#E2E8F0"} roughness={0.9} />
          </mesh>
          <mesh position={[-0.42, -0.05, -0.1]}>
            <sphereGeometry args={[isRain ? 0.4 : 0.35, 8, 8]} />
            <meshStandardMaterial color={isRain ? "#334155" : "#CBD5E1"} roughness={0.9} />
          </mesh>
        </group>
      )}

      {/* Rain animation */}
      <WeatherRain active={isRain} />

      {/* Breeze Streamers */}
      {isBreeze && (
        <group ref={breezeGroupRef} position={[0, 1.2, 0]}>
          {[-0.6, 0.1, 0.7].map((y, i) => (
            <mesh key={i} position={[Math.sin(i) * 0.8, y, Math.cos(i) * 0.8]}>
              <torusGeometry args={[1.2, 0.02, 4, 16, Math.PI / 1.5]} />
              <meshBasicMaterial color="#BAE6FD" transparent opacity={0.5} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

export const WeatherScene: React.FC<WeatherSceneProps> = ({ condition, temperature = 28, dayLabel = "Today" }) => {
  return (
    <SceneErrorBoundary fallbackType="weather">
      <div className="w-full h-[300px] md:h-[340px] relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#E0F2FE]/70 via-[#F8FAFC] to-[#FAF8F5] border border-stone-200 shadow-sm cursor-grab active:cursor-grabbing">
        {/* Dynamic Condition Indicator Tag */}
        <div className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-sm border border-stone-200 px-3 py-1.5 rounded-lg shadow-xs flex items-center gap-2">
          <span className="text-xs font-semibold text-stone-800">{dayLabel}</span>
          <span className="text-xs font-bold text-emerald-800">{temperature}°C</span>
          <span className="text-[11px] px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-medium">
            {condition}
          </span>
        </div>

        <Canvas
          camera={{ position: [3.2, 2.8, 3.6], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={condition.toLowerCase().includes('rain') ? 0.5 : 0.8} />
          <directionalLight
            position={[4, 6, 3]}
            intensity={condition.toLowerCase().includes('heat') ? 1.6 : 1.1}
            castShadow
          />
          <hemisphereLight args={['#E0F2FE', '#558B2F', 0.6]} />

          <WeatherEnvironment condition={condition} />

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
          <span>Rotate 3D climate view</span>
        </div>
      </div>
    </SceneErrorBoundary>
  );
};

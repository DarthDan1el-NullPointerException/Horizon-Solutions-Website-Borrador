'use client';
import { useRef, useMemo, useState, useEffect } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

function Particles({ count = 2000, startAnimating }: { count?: number; startAnimating: boolean }) {
  const mesh = useRef<THREE.Points>(null!);
  
  // 1. Generar posiciones iniciales aleatorias y posiciones finales (forma)
  const [positions, finalPositions] = useMemo(() => {
    const pos = new Float32Array(count * 3); // Inicial aleatoria
    const final = new Float32Array(count * 3); // Final (Disco)
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Inicial: Muy disperso
      pos[i3] = (Math.random() - 0.5) * 50;
      pos[i3 + 1] = (Math.random() - 0.5) * 50;
      pos[i3 + 2] = (Math.random() - 0.5) * 50;

      // Final: Forma de disco/nebulosa plana
      const angle = Math.random() * Math.PI * 2;
      const radius = 2 + Math.random() * 4; // Entre radio 2 y 6
      final[i3] = Math.cos(angle) * radius;
      final[i3 + 1] = Math.sin(angle) * radius;
      final[i3 + 2] = (Math.random() - 0.5) * 1; // Un poco de grosor
    }
    return [pos, final];
  }, [count]);

  // 2. Animación cada frame
  useFrame((state, delta) => {
    if (!startAnimating) return;

    const currentPos = mesh.current.geometry.attributes.position.array as Float32Array;
    let particlesAtDestination = 0;
    const speed = 2 * delta; // Velocidad de formación

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Mover X, Y, Z hacia su destino
      for (let j = 0; j < 3; j++) {
        const index = i3 + j;
        const diff = finalPositions[index] - currentPos[index];
        
        if (Math.abs(diff) > 0.01) {
          currentPos[index] += diff * speed; // Movimiento suave (Lerp-like)
        } else {
          particlesAtDestination++;
        }
      }
    }

    // Avisar a la GPU que las posiciones han cambiado
    if (particlesAtDestination < count * 3) {
        mesh.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <Points ref={mesh} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#fff" // Color base bolitas
        size={0.08}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending} // Efecto brillo al superponerse
      />
    </Points>
  );
}

export default function NebulaFormation({ isActive }: { isActive: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 60 }}
      className="w-full h-full"
    >
      <color attach="background" args={['#000']} /> {/* Fondo Canvas Negro */}
      <ambientLight intensity={0.5} />
      <Particles startAnimating={isActive} />
    </Canvas>
  );
}
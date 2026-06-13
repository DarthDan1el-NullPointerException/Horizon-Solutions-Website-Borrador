'use client';
import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function NebulaParticles() {
  const ref = useRef<THREE.Points>(null!);
  
  // Subimos a 12,000 para que la página se vea poblada pero sin saturar el rendimiento
  const count = 12000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Expandimos el rango a 30 para que cubra más pantalla y no se vea una "línea"
      pos[i * 3] = (Math.random() - 0.5) * 35; 
      pos[i * 3 + 1] = (Math.random() - 0.5) * 35; 
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30; 
    }
    return pos;
  }, [count]);

  // ROTACIÓN REFINADA: Bajamos la velocidad para evitar mareos
  useFrame((state, delta) => {
    if (!ref.current) return;
    // Movimiento sutil y elegante
    ref.current.rotation.x += delta * 0.008; 
    ref.current.rotation.y += delta * 0.005;
  });

  useEffect(() => {
    // GSAP: Escalado suave
    gsap.to(ref.current.scale, {
      x: 1.3,
      y: 1.3,
      z: 1.3,
      scrollTrigger: {
        trigger: "main",
        start: "top top",
        end: "bottom bottom",
        scrub: 2, // Más alto el scrub para que sea más fluido
      }
    });

    // Desplazamiento en Z suave
    gsap.to(ref.current.position, {
      z: 4,
      scrollTrigger: {
        trigger: "main",
        start: "top top",
        end: "bottom bottom",
        scrub: 2.5,
      }
    });
  }, []);

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors={false}
        color="#22D3EE"
        size={0.045} // Tamaño ajustado para elegancia
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.5} // "Un poquitititito más de opacidad" (antes era invisible/muy baja)
      />
    </Points>
  );
}

export default function NebulaScene() {
  return (
    <div className="fixed inset-0 z-[1] pointer-events-none">
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <color attach="background" args={['#050505']} />
        {/* Ajustamos el fog para que las estrellas lejanas no "corten" de golpe */}
        <fog attach="fog" args={['#050505', 10, 40]} />
        <ambientLight intensity={0.8} />
        <NebulaParticles />
      </Canvas>
    </div>
  );
}
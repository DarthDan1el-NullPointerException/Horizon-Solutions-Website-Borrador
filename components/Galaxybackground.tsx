'use client';
import { useRef, useMemo, useEffect, useState, FC } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Html } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';

// Asegurar que GSAP solo se registre en el cliente
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// --- CONFIGURACIÓN DE LOS NODOS (Añadimos las rutas de imágenes) ---
const TECH_DETAILS = [
  { 
    name: 'Meta', 
    pos: [6, 1, 4], 
    color: '#0668E1',
    image: '/images/meta.jpg',
    description: 'Plataforma de Meta Business que nos permite conectar con Instagram y WhatsApp para automatizar mensajes directos, respuestas automáticas y flujos de conversación con clientes.',
    tags: ['Instagram', 'WhatsApp', 'Mensajería'],
  },
  { 
    name: 'n8n', 
    pos: [-5, -1, -6], 
    color: '#FF6D5B',
    image: '/images/n8n.jpg',
    description: 'Motor de automatización de flujos de trabajo. Conecta todas las herramientas entre sí, ejecuta lógica condicional y orquesta cada proceso sin necesidad de código manual.',
    tags: ['Automatización', 'Flujos', 'Integraciones'],
  },
  { 
    name: 'OpenAI', 
    pos: [7, 2, -4], 
    color: '#74aa9c',
    image: '/images/openai.jpg',
    description: 'La inteligencia artificial detrás de nuestros agentes. Entiende el contexto de cada conversación, genera respuestas naturales y toma decisiones inteligentes en tiempo real.',
    tags: ['IA', 'GPT-4', 'Agentes'],
  },
  { 
    name: 'Chatwoot', 
    pos: [-7, 1, 5], 
    color: '#1F93FF',
    image: '/images/chatwoot.jpg',
    description: 'Centro de comunicación unificado. Centraliza todos los canales de atención en un solo lugar, permitiendo que tu equipo vea y gestione cada conversación con total visibilidad.',
    tags: ['Soporte', 'Omnicanal', 'CRM'],
  },
];

// --- COMPONENTE INTERNO: ETIQUETA CON IMAGEN Y TEXTO ---
const TechLabelNode: FC<{ 
  position: [number, number, number];
  visible: boolean; 
  name: string; 
  color: string;
  image: string;
  onClick: () => void;
}> = ({ position, visible, name, color, image, onClick }) => {
  return (
    <group position={position}>
      <Html 
        center 
        distanceFactor={25} 
        className={visible ? "pointer-events-auto" : "pointer-events-none"}
        style={{
          transition: 'opacity(0.8s) ease',
          opacity: visible ? 1 : 0,
        }}
      >
        <AnimatePresence>
          {visible && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col items-center cursor-pointer group" 
              onClick={onClick}
            >
              {/* RESTAURADO: El tamaño de la bolita que te gustó (w-10 h-10) */}
              <div 
                className="w-10 h-10 rounded-full mb-2 flex items-center justify-center overflow-hidden 
                           border-2 shadow-[0_0_20px_0_rgba(255,255,255,0.3)] 
                           transition-all duration-300 group-hover:scale-110"
                style={{ 
                  borderColor: color, 
                  backgroundColor: 'white',
                  boxShadow: `0 0 15px ${color}` 
                }} 
              >
                <img 
                  src={image} 
                  alt={name} 
                  className="w-7 h-7 object-contain" 
                />
              </div>

              {/* AJUSTADO: Solo el título más pequeño y elegante */}
              <span className="text-white text-[9px] md:text-[10px] font-extralight uppercase tracking-[0.6em] bg-black/40 backdrop-blur-md px-3 py-1 rounded border border-white/5 group-hover:border-white/20 transition-all select-none">
                {name}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </Html>
    </group>
  );
};

// --- COMPONENTE DE PARTÍCULAS (Mantenemos la galaxia tal cual) ---
function GalaxyParticles({ onNodeClick }: { onNodeClick: (tech: any) => void }) {
  const meshRef = useRef<THREE.Points>(null!);
  const groupRef = useRef<THREE.Group>(null!);
  const formProgress = useRef(0);
  const [showTech, setShowTech] = useState(false);
  const { size } = useThree();
  const count = 18000;

  const responsiveFactor = size.width < 768 ? 0.6 : 1;

  const { scattered, galaxy, colors } = useMemo(() => {
    const scattered = new Float32Array(count * 3);
    const galaxy = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c1 = new THREE.Color('#22D3EE');
    const c2 = new THREE.Color('#6366F1');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const t = i / count;

      const r_init = 15 + Math.random() * 20;
      const theta_init = Math.random() * Math.PI * 2;
      const phi_init = Math.acos(2 * Math.random() - 1);
      scattered[i3] = r_init * Math.sin(phi_init) * Math.cos(theta_init);
      scattered[i3 + 1] = r_init * Math.sin(phi_init) * Math.sin(theta_init);
      scattered[i3 + 2] = r_init * Math.cos(phi_init);

      if (t < 0.7) {
        const arm = t < 0.35 ? 0 : Math.PI;
        const radius = Math.pow(Math.random(), 1.2) * 28;
        const angle = radius * 0.45 + arm; 
        const scatterX = Math.pow(Math.random(), 1.5) * (Math.random() < 0.5 ? -1 : 1) * (radius * 0.15);
        const scatterZ = Math.pow(Math.random(), 1.5) * (Math.random() < 0.5 ? -1 : 1) * (radius * 0.15);
        galaxy[i3] = Math.cos(angle) * radius + scatterX;
        galaxy[i3 + 1] = (Math.random() - 0.5) * (radius * 0.05);
        galaxy[i3 + 2] = Math.sin(angle) * radius + scatterZ;
      } else {
        const r_core = Math.pow(Math.random(), 2) * 6;
        const a_core = Math.random() * Math.PI * 2;
        galaxy[i3] = Math.cos(a_core) * r_core;
        galaxy[i3 + 1] = (Math.random() - 0.5) * 2.5;
        galaxy[i3 + 2] = Math.sin(a_core) * r_core;
      }
      const dist = Math.sqrt(galaxy[i3]**2 + galaxy[i3+2]**2);
      const col = dist < 4 ? new THREE.Color('#ffffff').lerp(c1, dist/4) : c1.clone().lerp(c2, Math.min(1, dist/25));
      colors[i3] = col.r; colors[i3 + 1] = col.g; colors[i3 + 2] = col.b;
    }
    return { scattered, galaxy, colors };
  }, [count]);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: '#servicios',
      start: 'top 90%',
      end: 'center 30%',
      scrub: 2,
      onUpdate: (self) => {
        formProgress.current = self.progress;
        setShowTech(self.progress > 0.55);
      },
    });
    return () => trigger.kill();
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current || !groupRef.current) return;
    const pos = meshRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count * 3; i++) {
        const target = scattered[i] + (galaxy[i] - scattered[i]) * formProgress.current;
        pos[i] += (target - pos[i]) * 0.06;
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
    groupRef.current.rotation.y += delta * 0.03; 
  });

  return (
    <group ref={groupRef}>
      <Points ref={meshRef} positions={scattered} colors={colors} stride={3} frustumCulled={false}>
        <PointMaterial transparent vertexColors size={0.04} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.6} />
      </Points>

      {TECH_DETAILS.map((tech) => (
        <TechLabelNode 
          key={tech.name}
          // Posición dinámica con responsiveFactor
          position={[tech.pos[0] * responsiveFactor, tech.pos[1], tech.pos[2] * responsiveFactor]}
          name={tech.name}
          color={tech.color}
          image={tech.image} // Pasamos la nueva prop de imagen
          visible={showTech}
          onClick={() => onNodeClick(tech)}
        />
      ))}
    </group>
  );
}

export default function GalaxyBackground({ onNodeClick }: { onNodeClick: (tech: any) => void }) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 12, 22], fov: 60 }} gl={{ alpha: true }}>
        <GalaxyParticles onNodeClick={onNodeClick} />
      </Canvas>
    </div>
  );
}
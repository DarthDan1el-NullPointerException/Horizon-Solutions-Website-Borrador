// 'use client';
// import { useRef, useMemo, useEffect, useState } from 'react';
// import { Canvas, useFrame, useThree } from '@react-three/fiber';
// import * as THREE from 'three';

// // ─── Samplear imagen → partículas planas XY ───────────────────────────────────
// // Para JPGs: detectamos el fondo (esquinas) y filtramos esos píxeles.
// // Resultado: nube de partículas en plano XY con la silueta del logo.
// function sampleImageToPlane(
//   img: HTMLImageElement,
//   count: number,
//   scale: number,   // tamaño en unidades 3D
//   depth: number,   // variación Z para dar volumen suave
// ): { positions: Float32Array; colors: Float32Array } {
//   const S = 300;
//   const c = document.createElement('canvas');
//   c.width = S; c.height = S;
//   const ctx = c.getContext('2d')!;
//   ctx.drawImage(img, 0, 0, S, S);
//   const data = ctx.getImageData(0, 0, S, S).data;

//   // Detectar color de fondo (media de las 4 esquinas)
//   const corners = [0, (S - 1), S * (S - 1), S * S - 1];
//   let bgR = 0, bgG = 0, bgB = 0;
//   for (const ci of corners) {
//     bgR += data[ci * 4];
//     bgG += data[ci * 4 + 1];
//     bgB += data[ci * 4 + 2];
//   }
//   bgR /= 4; bgG /= 4; bgB /= 4;

//   // Threshold: si un píxel es "parecido al fondo" lo descartamos
//   const THRESH = 28;
//   function isBg(r: number, g: number, b: number) {
//     return Math.abs(r - bgR) < THRESH && Math.abs(g - bgG) < THRESH && Math.abs(b - bgB) < THRESH;
//   }

//   type Px = { x: number; y: number; r: number; g: number; b: number };
//   const pts: Px[] = [];

//   for (let py = 0; py < S; py++) {
//     for (let px = 0; px < S; px++) {
//       const idx = (py * S + px) * 4;
//       const r = data[idx], g = data[idx + 1], b = data[idx + 2], a = data[idx + 3];
//       if (a < 30) continue;
//       if (isBg(r, g, b)) continue;
//       // normalizar a [-0.5, 0.5]
//       pts.push({ x: px / S - 0.5, y: py / S - 0.5, r, g, b });
//     }
//   }

//   const positions = new Float32Array(count * 3);
//   const colors    = new Float32Array(count * 3);

//   if (pts.length === 0) {
//     // Fallback esfera si no encontramos píxeles
//     for (let i = 0; i < count; i++) {
//       const theta = Math.random() * Math.PI * 2;
//       const phi   = Math.acos(2 * Math.random() - 1);
//       const r     = scale * 0.4 * Math.cbrt(Math.random());
//       positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
//       positions[i * 3 + 1] = r * Math.cos(phi);
//       positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
//       colors[i * 3] = 1; colors[i * 3 + 1] = 1; colors[i * 3 + 2] = 1;
//     }
//     return { positions, colors };
//   }

//   const jitter = 1 / S * 0.8; // jitter sub-píxel

//   for (let i = 0; i < count; i++) {
//     const p  = pts[i % pts.length];
//     const i3 = i * 3;

//     positions[i3]     = (p.x + (Math.random() - 0.5) * jitter) * scale;
//     positions[i3 + 1] = -(p.y + (Math.random() - 0.5) * jitter) * scale; // Y invertido
//     positions[i3 + 2] = (Math.random() - 0.5) * depth;

//     // Color del pixel, amplificado para que brille en negro
//     const boost = bgR > 128 ? 1.3 : 1.7; // si fondo claro boost menor
//     colors[i3]     = Math.min((p.r / 255) * boost, 1);
//     colors[i3 + 1] = Math.min((p.g / 255) * boost, 1);
//     colors[i3 + 2] = Math.min((p.b / 255) * boost, 1);
//   }

//   return { positions, colors };
// }

// // ─── Hook: carga imagen (JPG/PNG/WebP con fallback) ──────────────────────────
// function useLogoImage(base: string): HTMLImageElement | null {
//   const [img, setImg] = useState<HTMLImageElement | null>(null);

//   useEffect(() => {
//     let cancelled = false;
//     const exts = ['jpg', 'jpeg', 'png', 'webp'];
//     // Quitar extensión si ya tiene y probar todas
//     const stem = base.replace(/\.\w+$/, '');
//     const urls  = [base, ...exts.map(e => `${stem}.${e}`)];
//     const seen  = new Set<string>();
//     const queue = urls.filter(u => { if (seen.has(u)) return false; seen.add(u); return true; });

//     let idx = 0;
//     function tryNext() {
//       if (cancelled || idx >= queue.length) return;
//       const el      = new Image();
//       el.crossOrigin = 'anonymous';
//       el.src        = queue[idx];
//       el.onload     = () => { if (!cancelled) setImg(el); };
//       el.onerror    = () => { idx++; tryNext(); };
//     }
//     tryNext();
//     return () => { cancelled = true; };
//   }, [base]);

//   return img;
// }

// // ─── Config planetas ──────────────────────────────────────────────────────────
// const PLANET_CONFIGS = [
//   {
//     name: 'OpenAI',
//     logoBase: '/images/openai',
//     orbitRadius: 5.5,
//     speed: 0.28,
//     fallbackColor: new THREE.Color('#10a37f'),
//     phase: 0,
//     particleCount: 7000,
//     scale: 3.0,
//     depth: 0.3,
//   },
//   {
//     name: 'Meta',
//     logoBase: '/images/meta',
//     orbitRadius: 9.2,
//     speed: 0.18,
//     fallbackColor: new THREE.Color('#0082fb'),
//     phase: Math.PI * 0.7,
//     particleCount: 7000,
//     scale: 3.4,
//     depth: 0.3,
//   },
//   {
//     name: 'n8n',
//     logoBase: '/images/n8n',
//     orbitRadius: 13.2,
//     speed: 0.11,
//     fallbackColor: new THREE.Color('#ea4b71'),
//     phase: Math.PI * 1.4,
//     particleCount: 6500,
//     scale: 2.8,
//     depth: 0.28,
//   },
//   {
//     name: 'Chatwoot',
//     logoBase: '/images/chatwoot',
//     orbitRadius: 17.8,
//     speed: 0.07,
//     fallbackColor: new THREE.Color('#1f93ff'),
//     phase: Math.PI * 0.3,
//     particleCount: 7000,
//     scale: 3.2,
//     depth: 0.3,
//   },
// ] as const;

// // ─── Fallback: partículas esféricas del color del planeta ─────────────────────
// function makeFallbackSphere(color: THREE.Color, count: number, radius: number) {
//   const positions = new Float32Array(count * 3);
//   const colors    = new Float32Array(count * 3);
//   const white     = new THREE.Color('#ffffff');
//   for (let i = 0; i < count; i++) {
//     const i3    = i * 3;
//     const theta = Math.random() * Math.PI * 2;
//     const phi   = Math.acos(2 * Math.random() - 1);
//     const r     = radius * Math.cbrt(Math.random());
//     positions[i3]     = r * Math.sin(phi) * Math.cos(theta);
//     positions[i3 + 1] = r * Math.cos(phi);
//     positions[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
//     const c = color.clone().lerp(white, Math.random() * 0.4);
//     colors[i3] = c.r; colors[i3 + 1] = c.g; colors[i3 + 2] = c.b;
//   }
//   return { positions, colors };
// }

// // ─── Label ─────────────────────────────────────────────────────────────────────
// function PlanetLabel({ name, color, yOffset }: { name: string; color: string; yOffset: number }) {
//   const texture = useMemo(() => {
//     const W = 640, H = 72;
//     const c = document.createElement('canvas');
//     c.width = W; c.height = H;
//     const ctx = c.getContext('2d')!;
//     ctx.clearRect(0, 0, W, H);

//     const bg = ctx.createLinearGradient(0, 0, W, 0);
//     bg.addColorStop(0,    'rgba(0,0,0,0)');
//     bg.addColorStop(0.18, 'rgba(2,2,8,0.72)');
//     bg.addColorStop(0.82, 'rgba(2,2,8,0.72)');
//     bg.addColorStop(1,    'rgba(0,0,0,0)');
//     ctx.fillStyle = bg;
//     ctx.fillRect(0, 8, W, H - 16);

//     const lineG = ctx.createLinearGradient(0, 0, W, 0);
//     lineG.addColorStop(0,   'rgba(0,0,0,0)');
//     lineG.addColorStop(0.2, color + 'dd');
//     lineG.addColorStop(0.8, color + 'dd');
//     lineG.addColorStop(1,   'rgba(0,0,0,0)');
//     ctx.strokeStyle = lineG; ctx.lineWidth = 0.8;
//     ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(W, 10); ctx.stroke();

//     ctx.font = '200 24px "Helvetica Neue", Arial, sans-serif';
//     ctx.textBaseline = 'middle';
//     const letters = name.toUpperCase().split('');
//     const sp      = 10;
//     const tw      = letters.reduce((a, l) => a + ctx.measureText(l).width + sp, -sp);
//     let x         = (W - tw) / 2;
//     ctx.shadowColor = color; ctx.shadowBlur = 16;
//     ctx.fillStyle   = 'rgba(255,255,255,0.92)';
//     for (const l of letters) {
//       const lw = ctx.measureText(l).width;
//       ctx.fillText(l, x + lw / 2, H / 2 + 3);
//       x += lw + sp;
//     }
//     ctx.shadowBlur  = 0;
//     ctx.strokeStyle = lineG; ctx.lineWidth = 0.8;
//     ctx.beginPath(); ctx.moveTo(0, H - 10); ctx.lineTo(W, H - 10); ctx.stroke();

//     const tex = new THREE.CanvasTexture(c);
//     tex.needsUpdate = true;
//     return tex;
//   }, [name, color]);

//   return (
//     <sprite position={[0, yOffset, 0]} scale={[5.8, 0.95, 1]}>
//       <spriteMaterial map={texture} transparent depthWrite={false} />
//     </sprite>
//   );
// }

// // ─── Planeta ───────────────────────────────────────────────────────────────────
// function ParticlePlanet({ cfg }: { cfg: typeof PLANET_CONFIGS[number] }) {
//   const groupRef   = useRef<THREE.Group>(null!);
//   const pointsRef  = useRef<THREE.Points>(null!);
//   const angleRef   = useRef(cfg.phase);
//   const img        = useLogoImage(cfg.logoBase);

//   // Fallback inmediato con esfera de color
//   const fallback = useMemo(
//     () => makeFallbackSphere(cfg.fallbackColor, cfg.particleCount, cfg.scale * 0.48),
//     [cfg]
//   );

//   // Cuando carga la imagen, samplear
//   const imageData = useMemo(() => {
//     if (!img) return null;
//     return sampleImageToPlane(img, cfg.particleCount, cfg.scale, cfg.depth);
//   }, [img, cfg]);

//   // Datos activos
//   const { positions, colors } = imageData ?? fallback;

//   // Actualizar geometría cuando cambian los datos
//   useEffect(() => {
//     if (!pointsRef.current) return;
//     const geo = pointsRef.current.geometry;
//     geo.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3));
//     geo.setAttribute('color',    new THREE.BufferAttribute(colors.slice(), 3));
//     geo.attributes.position.needsUpdate = true;
//     geo.attributes.color.needsUpdate    = true;
//   }, [positions, colors]);

//   useFrame((s, delta) => {
//     if (!groupRef.current) return;
//     angleRef.current += delta * cfg.speed * 0.55;
//     groupRef.current.position.set(
//       Math.cos(angleRef.current) * cfg.orbitRadius,
//       0,
//       Math.sin(angleRef.current) * cfg.orbitRadius,
//     );
//     if (pointsRef.current) {
//       // Rotación muy lenta para que el logo se vea de frente
//       pointsRef.current.rotation.y += delta * 0.08;
//       // Leve balanceo
//       pointsRef.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.3 + cfg.phase) * 0.12;
//     }
//   });

//   const labelY = cfg.scale * 0.56 + 1.0;

//   return (
//     <group ref={groupRef}>
//       <points ref={pointsRef}>
//         <bufferGeometry>
//           <bufferAttribute attach="attributes-position" args={[positions, 3]} />
//           <bufferAttribute attach="attributes-color"    args={[colors, 3]} />
//         </bufferGeometry>
//         <pointsMaterial
//           vertexColors
//           size={0.045}
//           sizeAttenuation
//           transparent
//           opacity={0.97}
//           depthWrite={false}
//           blending={THREE.AdditiveBlending}
//         />
//       </points>
//       <PlanetLabel
//         name={cfg.name}
//         color={`#${cfg.fallbackColor.getHexString()}`}
//         yOffset={labelY}
//       />
//     </group>
//   );
// }

// // ─── Sol ───────────────────────────────────────────────────────────────────────
// function SunParticles() {
//   const ref   = useRef<THREE.Points>(null!);
//   const count = 5500;
//   const { positions, colors } = useMemo(() => {
//     const positions = new Float32Array(count * 3);
//     const colors    = new Float32Array(count * 3);
//     const c1 = new THREE.Color('#fff8c0');
//     const c2 = new THREE.Color('#ff7700');
//     const c3 = new THREE.Color('#ffcc44');
//     for (let i = 0; i < count; i++) {
//       const i3 = i * 3;
//       const theta = Math.random() * Math.PI * 2;
//       const phi   = Math.acos(2 * Math.random() - 1);
//       const r     = Math.pow(Math.random(), 0.45) * 1.9;
//       positions[i3]     = r * Math.sin(phi) * Math.cos(theta);
//       positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
//       positions[i3 + 2] = r * Math.cos(phi);
//       const col = (r < 0.7 ? c1 : r < 1.3 ? c3 : c2).clone().lerp(c2, Math.random() * 0.25);
//       colors[i3] = col.r; colors[i3 + 1] = col.g; colors[i3 + 2] = col.b;
//     }
//     return { positions, colors };
//   }, []);
//   useFrame((s) => {
//     if (!ref.current) return;
//     ref.current.rotation.y += 0.0018;
//     ref.current.scale.setScalar(1 + Math.sin(s.clock.elapsedTime * 1.1) * 0.04);
//   });
//   return (
//     <points ref={ref}>
//       <bufferGeometry>
//         <bufferAttribute attach="attributes-position" args={[positions, 3]} />
//         <bufferAttribute attach="attributes-color"    args={[colors, 3]} />
//       </bufferGeometry>
//       <pointsMaterial vertexColors size={0.055} sizeAttenuation transparent opacity={0.92}
//         depthWrite={false} blending={THREE.AdditiveBlending} />
//     </points>
//   );
// }

// function OrbitRing({ radius }: { radius: number }) {
//   const geometry = useMemo(() => {
//     const pts = [];
//     for (let i = 0; i <= 160; i++) {
//       const a = (i / 160) * Math.PI * 2;
//       pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
//     }
//     return new THREE.BufferGeometry().setFromPoints(pts);
//   }, [radius]);
//   return (
//     <lineLoop geometry={geometry}>
//       <lineBasicMaterial color="#ffffff" transparent opacity={0.055} />
//     </lineLoop>
//   );
// }

// function StarField() {
//   const ref = useRef<THREE.Points>(null!);
//   const positions = useMemo(() => {
//     const arr = new Float32Array(3500 * 3);
//     for (let i = 0; i < 3500; i++) {
//       const theta = Math.random() * Math.PI * 2;
//       const phi   = Math.acos(2 * Math.random() - 1);
//       const r     = 60 + Math.random() * 65;
//       arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
//       arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
//       arr[i * 3 + 2] = r * Math.cos(phi);
//     }
//     return arr;
//   }, []);
//   useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.003; });
//   return (
//     <points ref={ref}>
//       <bufferGeometry>
//         <bufferAttribute attach="attributes-position" args={[positions, 3]} />
//       </bufferGeometry>
//       <pointsMaterial color="#ffffff" size={0.038} sizeAttenuation transparent opacity={0.30} depthWrite={false} />
//     </points>
//   );
// }

// // ─── Escena ────────────────────────────────────────────────────────────────────
// function SolarScene({ isMobile }: { isMobile: boolean }) {
//   const { camera } = useThree();
//   const sceneRef   = useRef<THREE.Group>(null!);

//   useEffect(() => {
//     const cam = camera as THREE.PerspectiveCamera;
//     if (isMobile) {
//       cam.position.set(0, 20, 32);
//       cam.lookAt(0, 0, 0);
//       cam.fov = 74;
//     } else {
//       cam.position.set(-10, 14, 26);
//       cam.lookAt(6, 0, 0);
//       cam.fov = 58;
//     }
//     cam.updateProjectionMatrix();
//   }, [camera, isMobile]);

//   useFrame((_, delta) => {
//     if (sceneRef.current) sceneRef.current.rotation.y += delta * 0.007;
//   });

//   return (
//     <group ref={sceneRef} position={[isMobile ? 0 : 7, 0, 0]}>
//       <ambientLight intensity={0.08} />
//       <pointLight position={[0, 0, 0]} color="#fff8e0" intensity={3.5} distance={90} decay={1.3} />
//       <StarField />
//       <SunParticles />
//       {PLANET_CONFIGS.map((p) => <OrbitRing key={p.name + '-o'} radius={p.orbitRadius} />)}
//       {PLANET_CONFIGS.map((p) => <ParticlePlanet key={p.name} cfg={p} />)}
//     </group>
//   );
// }

// // ─── Export ────────────────────────────────────────────────────────────────────
// export default function SolarSystemScene() {
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const check = () => setIsMobile(window.innerWidth < 768);
//     check();
//     window.addEventListener('resize', check);
//     return () => window.removeEventListener('resize', check);
//   }, []);

//   return (
//     <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
//       <Canvas
//         camera={{ position: [-10, 14, 26], fov: 58 }}
//         gl={{ antialias: false, alpha: true }}
//         dpr={[1, 1.5]}
//       >
//         <SolarScene isMobile={isMobile} />
//       </Canvas>
//     </div>
//   );
// }
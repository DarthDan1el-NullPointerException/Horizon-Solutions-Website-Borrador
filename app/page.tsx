'use client';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import GreetingSparkles from "../components/GreetingSparkles";
import { useEffect, useState, useRef } from 'react';

const NebulaScene = dynamic(() => import("../components/NebulaScene"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-[#050505]" />,
});

const GalaxyBackground = dynamic(() => import("../components/Galaxybackground"), {
  ssr: false,
});

// ── Redes sociales — edita aquí ───────────────────────────────────────────────
const socialLinks = {
  tiktok: "https://www.tiktok.com/@horizonsolutions",
  instagram: "https://www.instagram.com/horizonsolutions",
  email: "mailto:contacto@horizonsolutions.com",
};

const problems = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-5 h-5 md:w-7 md:h-7">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    stat: "67%",
    title: "Ventas perdidas por demora",
    desc: "La mayoría de los interesados se van con la competencia si no reciben respuesta en los primeros 5 minutos.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-5 h-5 md:w-7 md:h-7">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    stat: "+40h",
    title: "Nuevas horas de productividad",
    desc: "Recupera el tiempo que tu equipo invierte en tareas manuales y enfócalo en actividades que generen ingresos reales.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-5 h-5 md:w-7 md:h-7">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    stat: "3x",
    title: "Atención 24/7",
    desc: "Un sistema automático nunca olvida un prospecto, asegurando que cada contacto tenga el seguimiento que merece.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-5 h-5 md:w-7 md:h-7">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    stat: "100%",
    title: "Calidad impecable y constante",
    desc: "Garantiza que cada proceso se ejecute con total precisión, brindando a tus clientes una experiencia profesional y sin fisuras.",
  },
];

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-8 h-8">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        <path d="M8 10h8M8 14h5"/>
      </svg>
    ),
    tag: null,
    title: "Plan Inicio",
    subtitle: "PYMEs comenzando con automatización",
    desc: "DMs y comentarios básicos automatizados, ideal para dar tus primeros pasos en automatización sin complicarte.",
    benefits: ["Hasta 1,500 conversaciones/mes", "Entrega en 7 días hábiles", "DMs + Comentarios básicos"],
    price: "130",
    setup: "400",
    glowFrom: "#6366F1",
    glowTo: "#818CF8",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-8 h-8">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    tag: "Más popular",
    title: "Plan Crecimiento",
    subtitle: "Negocios con volumen medio en redes",
    desc: "DMs, comentarios avanzados y una integración para llevar tu atención al cliente al siguiente nivel.",
    benefits: ["Hasta 5,000 conversaciones/mes", "Entrega en 10 días hábiles", "DMs + Comentarios avanzados + 1 integración"],
    price: "200",
    setup: "600",
    glowFrom: "#22D3EE",
    glowTo: "#06B6D4",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-8 h-8">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.72 16z"/>
      </svg>
    ),
    tag: null,
    title: "Plan Pro",
    subtitle: "Empresas con alto volumen y necesidades complejas",
    desc: "DMs, comentarios, publicaciones y tres integraciones para una operación completamente automatizada.",
    benefits: ["Hasta 15,000 conversaciones/mes", "Entrega en 14 días hábiles", "DMs + Comentarios + Publicaciones + 3 integraciones"],
    price: "320",
    setup: "900",
    glowFrom: "#A78BFA",
    glowTo: "#6366F1",
  },
];

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  businessName: "",
  service: "",
  message: "",
};

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  // Nota: Asegúrate de que 'socialLinks' llegue por props o esté definido globalmente.
  const socialLinks = {
    tiktok: "https://www.tiktok.com/@horizonsolutions.ai",
    instagram: "https://www.instagram.com/horizonsolutionsai?igsh=MXRycG80OXV1eGpvZA==",
    email: "horizonssolutions@gmail.com"
  };

  return (
    <div id="contacto" className="flex flex-col items-center gap-8">

      {/* Frase */}
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="text-white/70 text-lg md:text-xl font-extralight tracking-wide leading-relaxed">
          Tu talento creó el negocio. Nuestra tecnología lo hace escalable.
        </p>
        <p className="text-2xl md:text-3xl font-extralight tracking-tight bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent">
          Automatizamos tu negocio para que tu única tarea sea liderar el futuro.
        </p>
      </div>

      {/* Línea decorativa */}
<div className="w-24 h-[1px] mx-auto bg-gradient-to-r from-transparent via-[#6366F1]/50 to-transparent" />
      {/* Íconos de redes */}
      <div className="flex items-center gap-10">

        {/* TikTok */}
        <a 
          href={socialLinks.tiktok}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
          className="flex flex-col items-center gap-2 text-white/35 hover:text-white/80 transition-colors duration-300 group"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 md:w-7 md:h-7 transition-transform duration-300 group-hover:scale-110">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
          </svg>
          <span className="text-[9px] uppercase tracking-[0.3em] font-light">TikTok</span>
        </a>

        {/* Separador */}
        <div className="w-[1px] h-8 bg-white/10" />

        {/* Instagram */}
        <a 
          href={socialLinks.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="flex flex-col items-center gap-2 text-white/35 hover:text-white/80 transition-colors duration-300 group"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 md:w-7 md:h-7 transition-transform duration-300 group-hover:scale-110">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
          </svg>
          <span className="text-[9px] uppercase tracking-[0.3em] font-light">Instagram</span>
        </a>

        {/* Separador */}
        <div className="w-[1px] h-8 bg-white/10" />

        {/* Email */}
        <a 
          href={socialLinks.email}
          aria-label="Email"
          className="flex flex-col items-center gap-2 text-white/35 hover:text-white/80 transition-colors duration-300 group"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 md:w-7 md:h-7 transition-transform duration-300 group-hover:scale-110">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="M2 7l10 7 10-7"/>
          </svg>
          <span className="text-[9px] uppercase tracking-[0.3em] font-light">Escríbenos</span>
        </a>
      </div>

      {/* Copyright */}
      <div className="flex flex-col items-center gap-3 mt-2">
        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <p className="text-[8px] md:text-[9px] uppercase tracking-[0.4em] text-white/20 font-light select-none">
          © {new Date().getFullYear()} Horizon Solutions
        </p>
      </div>

    </div>
  );
}

// ── Servicios: cards con scroll ──────────────────────────────────────────────

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: '-60px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl p-7 flex flex-col gap-5 overflow-hidden cursor-default"
      style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(16px)' }}
    >
      <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.06)' }} />
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{
          boxShadow: hovered
            ? `inset 0 0 0 1px ${service.glowFrom}55`
            : 'inset 0 0 0 1px rgba(255,255,255,0)',
        }}
        transition={{ duration: 0.35 }}
      />
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-500"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(circle at ${mouse.x}% ${mouse.y}%, ${service.glowFrom}20, transparent 55%)`,
        }}
      />
      {service.tag && (
        <span className="absolute top-4 right-4 text-[8px] uppercase tracking-[0.3em] text-[#22D3EE]/70 border border-[#22D3EE]/20 rounded-full px-2.5 py-1">
          {service.tag}
        </span>
      )}
      <div className="transition-colors duration-500" style={{ color: hovered ? service.glowFrom : 'rgba(34,211,238,0.35)' }}>
        {service.icon}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-white text-lg md:text-xl font-light tracking-tight">{service.title}</h3>
        <p className="text-[#22D3EE]/50 text-[10px] uppercase tracking-[0.3em] font-light">{service.subtitle}</p>
      </div>
      <p className="text-white/30 text-xs md:text-sm leading-relaxed font-light flex-1">{service.desc}</p>
      <ul className="flex flex-col gap-2">
        {service.benefits.map((b, j) => (
          <li key={j} className="flex items-center gap-2 text-white/40 text-[11px] font-light">
            <span className="w-1 h-1 rounded-full shrink-0" style={{ background: service.glowFrom }} />
            {b}
          </li>
        ))}
      </ul>
      <div className="h-[1px] bg-white/[0.05]" />
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-0.5">
          <p className="text-[9px] uppercase tracking-[0.3em] text-white/25 font-light">Desde</p>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-extralight" style={{ background: `linear-gradient(to right, ${service.glowFrom}, ${service.glowTo})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              ${service.price}
            </span>
            <span className="text-white/25 text-[10px] font-light">/mes</span>
          </div>
        </div>
        <a href="#contacto" className="text-[9px] uppercase tracking-[0.3em] text-white/30 hover:text-white/70 transition-colors duration-300 flex items-center gap-1.5 group/cta">
          Empezar
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3 h-3 group-hover/cta:translate-x-0.5 transition-transform">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </motion.div>
  );
}
const aboutCards = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 5v5l3 3"/>
      </svg>
    ),
    title: "Entendemos tu negocio",
    subtitle: "No plantillas, no scripts sueltos",
    desc: "Diseñamos asistentes de inteligencia artificial entrenados con la información de tu empresa para que respondan con contexto, precisión y utilidad real.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
    title: "Menos promesas, más resultados",
    subtitle: "Hecho para durar",
    desc: "Nos enfocamos en crear herramientas que funcionen en el mundo real, ayudando a automatizar procesos y mejorar la atención a tus clientes.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: "Comprometidos con tu éxito",
    subtitle: "Equipo joven, técnico, cercano",
    desc: "La tecnología es solo una parte de la ecuación. Nuestro equipo te acompaña, optimiza y mejora cada solución para que evolucione junto a tu negocio.",
  },
];

function AboutCarousel() {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const prev = () => setCurrent((c) => (c - 1 + aboutCards.length) % aboutCards.length);
  const next = () => setCurrent((c) => (c + 1) % aboutCards.length);

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchMove  = (e: React.TouchEvent) => { touchEndX.current = e.touches[0].clientX; };
  const handleTouchEnd   = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const c = aboutCards[current];

  return (
    <div className="flex flex-col gap-4 w-full">
      <div onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd} className="overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-2xl border border-white/[0.10] bg-black/60 backdrop-blur-xl p-6 flex flex-col gap-3 text-center items-center"
          >
            <div className="text-[#22D3EE]/70 mb-1">{c.icon}</div>
            <p className="text-xl font-extralight bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent leading-snug">{c.title}</p>
            <p className="text-white/90 text-[10px] uppercase tracking-[0.2em] font-light leading-tight">{c.subtitle}</p>
            <p className="text-white/60 text-xs font-light leading-relaxed">{c.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-center gap-5">
        <button onClick={prev} className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-white/40 active:scale-90 transition-transform">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        </button>
        <div className="flex items-center gap-2">
          {aboutCards.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} className="h-[6px] rounded-full transition-all duration-300"
              style={{ width: i === current ? '18px' : '6px', background: i === current ? 'linear-gradient(to right, #6366F1, #22D3EE)' : 'rgba(255,255,255,0.15)' }} />
          ))}
        </div>
        <button onClick={next} className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-white/40 active:scale-90 transition-transform">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  );
}

function MobileCarousel({ onStart }: { onStart: (serviceTitle: string) => void }) {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const prev = () => setCurrent((c) => (c - 1 + services.length) % services.length);
  const next = () => setCurrent((c) => (c + 1) % services.length);

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchMove  = (e: React.TouchEvent) => { touchEndX.current = e.touches[0].clientX; };
  const handleTouchEnd   = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const s = services[current];

  return (
    <div className="flex flex-col gap-4">
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-2xl p-5 flex flex-col gap-3"
            style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(16px)', boxShadow: `inset 0 0 0 1px ${s.glowFrom}33` }}
          >
            {s.tag && (
              <span className="absolute top-4 right-4 text-[8px] uppercase tracking-[0.3em] text-[#22D3EE]/70 border border-[#22D3EE]/20 rounded-full px-2.5 py-1">
                {s.tag}
              </span>
            )}
            <div style={{ color: 'rgba(34,211,238,0.35)' }}>{s.icon}</div>
            <div>
              <h3 className="text-white text-lg font-light tracking-tight">{s.title}</h3>
              <p className="text-[#22D3EE]/50 text-[9px] uppercase tracking-[0.3em] font-light mt-0.5">{s.subtitle}</p>
            </div>
            <p className="text-white/30 text-xs leading-relaxed font-light">{s.desc}</p>
            <ul className="flex flex-col gap-1.5">
              {s.benefits.map((b, j) => (
                <li key={j} className="flex items-center gap-2 text-white/35 text-[10px] font-light">
                  <span className="w-1 h-1 rounded-full shrink-0" style={{ background: s.glowFrom }} />
                  {b}
                </li>
              ))}
            </ul>
            <div className="h-[1px] bg-white/[0.05]" />
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[8px] uppercase tracking-[0.3em] text-white/25 font-light">Desde</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extralight" style={{ background: `linear-gradient(to right, ${s.glowFrom}, ${s.glowTo})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    ${s.price}
                  </span>
                  <span className="text-white/25 text-[10px] font-light">/mes</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onStart(s.title)}
                className="text-[8px] uppercase tracking-[0.3em] text-white/30 hover:text-white/70 transition-colors duration-300 flex items-center gap-1"
              >
                Empezar
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3 h-3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-center gap-5">
        <button onClick={prev} className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-white/40 active:scale-90 transition-transform">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        </button>
        <div className="flex items-center gap-2">
          {services.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className="h-[6px] rounded-full transition-all duration-300"
              style={{
                width: i === current ? '18px' : '6px',
                background: i === current
                  ? `linear-gradient(to right, ${services[current].glowFrom}, ${services[current].glowTo})`
                  : 'rgba(255,255,255,0.15)',
              }}
            />
          ))}
        </div>
        <button onClick={next} className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-white/40 active:scale-90 transition-transform">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  );
}

function ServicesToast({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (visible && !dismissed) {
      const t = setTimeout(() => setShow(true), 400);
      return () => clearTimeout(t);
    } else {
      setShow(false);
    }
  }, [visible, dismissed]);

  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setShow(false), 25500);
    return () => clearTimeout(t);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, x: -30, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-8 left-8 z-[200] w-[90vw] max-w-sm md:max-w-md pointer-events-auto"

        >
          <div
            className="relative rounded-2xl px-7 py-6 flex flex-col gap-3 overflow-hidden"
            style={{
              background: 'rgba(8,8,14,0.85)',
              backdropFilter: 'blur(24px)',
              boxShadow: 'inset 0 0 0 1px rgba(99,102,241,0.25), 0 8px 32px rgba(0,0,0,0.5)',
            }}
          >
            {/* Glow top */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#6366F1]/60 to-transparent" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366F1]/20 to-[#22D3EE]/20 border border-[#6366F1]/30 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 text-[#22D3EE]">
                    <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>
                  </svg>
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="text-white/80 text-sm font-light tracking-wide">Precios orientativos</p>
                  <p className="text-white/35 text-xs font-light leading-relaxed">
                  Los precios mostrados son una base referencial.{" "}
                  <span className="text-[#22D3EE]/70 font-normal">Tu plan puede costar menos</span>{" "}
                   si tus necesidades son menores, o ajustarse si requieres más alcance.
                  </p>
                </div>
              </div>
              <button
                onClick={() => { setShow(false); setDismissed(true); }}
                className="text-white/20 hover:text-white/60 transition-colors shrink-0 mt-0.5"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </div>

            {/* Barra de progreso */}
            <motion.div
              className="absolute bottom-0 left-0 h-[2px] rounded-full"
              style={{ background: 'linear-gradient(to right, #6366F1, #22D3EE)' }}
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 25, ease: 'linear' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


// ── Home ──────────────────────────────────────────────────────────────────────
export default function Home() {
  const { scrollYProgress } = useScroll();
  const [isMounted, setIsMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedTech, setSelectedTech] = useState<any>(null);
  const [servicesVisible, setServicesVisible] = useState(false);
  const [isServiceFormOpen, setIsServiceFormOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  const resetServiceForm = () => {
    setFormData(initialFormData);
    setFormStatus("");
    setIsSubmitting(false);
    setIsSubmitSuccessful(false);
  };

  const openServiceForm = (serviceTitle: string) => {
    setFormStatus("");
    setIsSubmitting(false);
    setIsSubmitSuccessful(false);
    setFormData({
      ...initialFormData,
      service: serviceTitle,
    });
    setIsServiceFormOpen(true);
  };

  const closeServiceForm = () => {
    setIsServiceFormOpen(false);
    resetServiceForm();
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (formStatus || isSubmitSuccessful) {
      setFormStatus("");
      setIsSubmitSuccessful(false);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleServiceSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setIsSubmitSuccessful(false);
    setFormStatus("");

    const selectedService = services.find((service) => service.title === formData.service);

    const serviceRequestPayload = {
      ...formData,
      planPriceMonthly: selectedService?.price || "",
      submittedAt: new Date().toISOString(),
      source: "Horizon Solutions Website",
    };

    try {
      const response = await fetch("https://n8n.srv961452.hstgr.cloud/webhook/8eb91817-1a0a-4f4d-b06f-1a4b8d482e3a", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(serviceRequestPayload),
      });

      if (!response.ok) {
        throw new Error("Error al enviar la solicitud al webhook de n8n");
      }

      setIsSubmitSuccessful(true);
      setFormStatus("Solicitud enviada correctamente. Nuestro equipo revisará la información y se pondrá en contacto próximamente.");
    } catch (error) {
      console.error("Error al enviar la solicitud:", error);
      setIsSubmitSuccessful(false);
      setFormStatus("No se pudo enviar la solicitud. Inténtalo nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  };


  
  useEffect(() => {
    setIsMounted(true);
    if (window.scrollY === 0) window.scrollTo(0, 0.1);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % problems.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);


  

  const mobileHeroLinksOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const mobileHeroLinksDisplay = useTransform(scrollYProgress, [0, 0.05, 0.06], ['flex', 'flex', 'none']);
  const mobileBtnOpacity = useTransform(scrollYProgress, [0.06, 0.09], [0, 1]);
  const mobileBtnDisplay = useTransform(scrollYProgress, [0, 0.06, 0.07], ['none', 'none', 'flex']);
  const desktopNavOpacity = useTransform(scrollYProgress, [0, 0.07], [1, 0]);
  const desktopNavDisplay = useTransform(scrollYProgress, [0, 0.07, 0.08], ['flex', 'flex', 'none']);

  const heroOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.05], [1, 0.9]);
  const heroDisplay = useTransform(scrollYProgress, [0, 0.05, 0.06], ['flex', 'flex', 'none']);

  // Quiénes Somos
  const aboutOpacity = useTransform(scrollYProgress, [0.06, 0.10, 0.17, 0.19], [0, 1, 1, 0]);
  const aboutY = useTransform(scrollYProgress, [0.06, 0.10], [50, 0]);
  const aboutDisplay = useTransform(scrollYProgress, [0, 0.059, 0.06, 0.191, 0.192], ['none', 'none', 'flex', 'flex', 'none']);

  const galaxyOpacity = useTransform(scrollYProgress, [0.20, 0.28, 0.55, 0.62], [0, 1, 1, 0]);
  const techTextOpacity = useTransform(scrollYProgress, [0.25, 0.35, 0.50, 0.58], [0, 1, 1, 0]);
  const techMovement = useTransform(scrollYProgress, [0.25, 0.35], [-20, 0]);

// Competencia — que desaparezca más rápido
const problemOpacity = useTransform(scrollYProgress, [0.62, 0.68, 0.75, 0.80], [0, 1, 1, 0]);
const problemY = useTransform(scrollYProgress, [0.62, 0.68], [60, 0]);
const problemDisplay = useTransform(scrollYProgress, [0, 0.619, 0.62, 0.801, 0.802], ['none', 'none', 'flex', 'flex', 'none']);

// Servicios que empiece DESPUES de que competencia ya se fue
const servicesOpacity = useTransform(scrollYProgress, [0.85, 0.90, 0.94, 0.96], [0, 1, 1, 0]);
const servicesY = useTransform(scrollYProgress, [0.85, 0.90], [40, 0]);
const servicesDisplay = useTransform(scrollYProgress, [0, 0.84, 0.85, 0.961, 0.962], ['none', 'none', 'flex', 'flex', 'none']);

// Footer
const footerOpacity = useTransform(scrollYProgress, [0.97, 1.0], [0, 1]);
const footerDisplay = useTransform(scrollYProgress, [0, 0.969, 0.97], ['none', 'none', 'flex']);

useEffect(() => {
  return servicesOpacity.on("change", (v) => {
    setServicesVisible(v > 0.5);
  });
}, [servicesOpacity])

  const scrollToProgress = (progress: number) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    window.scrollTo({
      top: maxScroll * progress,
      behavior: "smooth",
    });
  };

  const navLinks = [
    { name: 'Inicio', progress: 0 },
    { name: 'Servicios', progress: 0.90 },
    { name: 'Quiénes Somos', progress: 0.10 },
    { name: 'Contáctanos', progress: 1 },
  ];

  const currentService = services.find((service) => service.title === formData.service);
  const formGlowFrom = currentService?.glowFrom || "#22D3EE";
  const formGlowTo = currentService?.glowTo || "#6366F1";

  if (!isMounted) return <div className="bg-[#050505] min-h-screen" />;

  return (
    <main className="relative bg-[#050505] overflow-x-hidden font-sans antialiased text-white selection:bg-[#6366F1]/30">
      <style>{`
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus,
        textarea:-webkit-autofill,
        textarea:-webkit-autofill:hover,
        textarea:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(8, 8, 12, 0.96) inset !important;
          -webkit-text-fill-color: #ffffff !important;
          caret-color: #ffffff !important;
          border-color: var(--form-glow-from, rgba(255, 255, 255, 0.1)) !important;
          transition: background-color 9999s ease-in-out 0s !important;
        }
      `}</style>
      <NebulaScene />

      {/* NAV BAR */}
      <nav className="fixed top-0 w-full z-[300] pt-10 px-6 pointer-events-none">
        <div className="md:hidden w-full flex justify-center items-center pointer-events-auto">
          <motion.div style={{ opacity: mobileHeroLinksOpacity, display: mobileHeroLinksDisplay }} className="flex items-center gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollToProgress(link.progress)}
                className="text-[6px] uppercase tracking-[0.2em] font-light text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
              >
                {link.name}
              </button>
            ))}
          </motion.div>
          <motion.button style={{ opacity: mobileBtnOpacity, display: mobileBtnDisplay }} className="absolute left-0 text-white/70 hover:text-white p-2 flex flex-col gap-1.5" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen
              ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
              : <><div className="w-6 h-[1px] bg-current" /><div className="w-6 h-[1px] bg-current" /><div className="w-4 h-[1px] bg-current" /></>
            }
          </motion.button>
        </div>

        <div className="hidden md:flex max-w-4xl mx-auto justify-center pointer-events-auto">
          <motion.div style={{ opacity: desktopNavOpacity, display: desktopNavDisplay }} className="flex items-center gap-12">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollToProgress(link.progress)}
                className="text-[9px] uppercase tracking-[0.4em] text-white/40 hover:text-white transition-all duration-300"
              >
                {link.name}
              </button>
            ))}
          </motion.div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="md:hidden absolute left-6 top-24 w-48 bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 flex flex-col gap-6 pointer-events-auto"
            >
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => {
                    scrollToProgress(link.progress);
                    setIsMenuOpen(false);
                  }}
                  className="text-left text-[10px] uppercase tracking-[0.4em] text-white/60 hover:text-white transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* BLOQUE FIXED */}
      <div className="relative min-h-[1400vh] z-[10]">

        <motion.div style={{ opacity: galaxyOpacity }} className="fixed inset-0 z-10 pointer-events-none">
          <GalaxyBackground onNodeClick={(tech) => setSelectedTech(tech)} />
        </motion.div>

        {/* HERO */}
        <motion.section style={{ opacity: heroOpacity, scale: heroScale, display: heroDisplay }} className="fixed inset-0 flex flex-col items-center justify-center z-20 px-4">
          <div className="flex flex-col items-center text-center mb-16 select-none">
            <div className="relative h-[40px] md:h-[60px]">
              <h1 className="text-white/5 text-3xl md:text-5xl font-extralight tracking-[0.2em] uppercase">Horizon</h1>
              <motion.h1 initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.3 }} className="absolute inset-0 text-3xl md:text-5xl font-extralight tracking-[0.2em] uppercase bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent">Horizon</motion.h1>
            </div>
            <div className="relative h-[40px] md:h-[60px] -mt-2 md:-mt-4">
              <h2 className="text-white/5 text-3xl md:text-5xl font-extralight tracking-[0.2em] uppercase">Solutions</h2>
              <motion.h2 initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.8 }} className="absolute inset-0 text-3xl md:text-5xl font-extralight tracking-[0.2em] uppercase bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent">Solutions</motion.h2>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 1 }}>
            <button
              type="button"
              onClick={() => scrollToProgress(0.10)}
              className="relative px-12 py-4 rounded-full active:scale-95 transition-transform overflow-visible pointer-events-auto"
            >
              <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-[#6366F1]/30 via-[#22D3EE]/30 to-[#6366F1]/30 blur-2xl animate-pulse" />
              <div className="absolute inset-0 rounded-full bg-white/5 backdrop-blur-xl border border-white/10" />
              <span className="relative z-10 text-[10px] md:text-xs font-light tracking-[0.4em] uppercase text-white/90">Empieza ya</span>
            </button>
          </motion.div>
        </motion.section>

         <section id="about-anchor" className="relative h-[1vh] pointer-events-none" />

         {/* QUIÉNES SOMOS */}
        <motion.section
          style={{ opacity: aboutOpacity, y: aboutY, display: aboutDisplay }}
          className="fixed inset-0 z-[55] flex items-center justify-center px-6 overflow-y-auto"
        >
          <div className="w-full max-w-5xl mx-auto px-4 md:px-6 flex flex-col items-center justify-center text-center">

            <div className="text-center mb-8 md:mb-12 select-none">
              <p className="text-[8px] md:text-[9px] uppercase tracking-[0.5em] text-[#22D3EE]/50 mb-4">Quiénes Somos</p>
              <h3 className="text-white text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-extralight tracking-tight leading-[1.2] max-w-3xl mx-auto px-2">
                Tecnología que trabaja<br className="hidden md:block"/>
                <span className="bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent font-light italic"> para tu negocio, no al revés</span>
              </h3>
            </div>

            {/* Móvil: carrusel */}
            <div className="md:hidden w-full pointer-events-auto">
              <AboutCarousel />
            </div>

            {/* Desktop: grid */}
            <div className="hidden md:grid md:grid-cols-3 gap-4 md:gap-5 pointer-events-auto">

              {/* Card 1 */}
              <div className="relative rounded-2xl border border-white/[0.10] bg-black/60 backdrop-blur-xl p-6 flex flex-col gap-3 text-center items-center">
                <div className="text-[#22D3EE]/70 mb-1">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 5v5l3 3"/>
                  </svg>
                </div>
                <p className="text-xl md:text-2xl font-extralight bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent leading-snug">Entendemos tu negocio</p>
                <p className="text-white/90 text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-light leading-tight">No plantillas, no scripts sueltos</p>
                <p className="text-white/60 text-xs md:text-sm font-light leading-relaxed">
                  Diseñamos asistentes de inteligencia artificial entrenados con la información de tu empresa para que respondan con contexto, precisión y utilidad real.
                </p>
              </div>

              {/* Card 2 */}
              <div className="relative rounded-2xl border border-white/[0.10] bg-black/60 backdrop-blur-xl p-6 flex flex-col gap-3 text-center items-center">
                <div className="text-[#22D3EE]/70 mb-1">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                  </svg>
                </div>
                <p className="text-xl md:text-2xl font-extralight bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent leading-snug">Menos promesas, más resultados</p>
                <p className="text-white/90 text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-light leading-tight">Hecho para durar</p>
                <p className="text-white/60 text-xs md:text-sm font-light leading-relaxed">
                  Nos enfocamos en crear herramientas que funcionen en el mundo real, ayudando a automatizar procesos y mejorar la atención a tus clientes.
                </p>
              </div>

              {/* Card 3 */}
              <div className="relative rounded-2xl border border-white/[0.10] bg-black/60 backdrop-blur-xl p-6 flex flex-col gap-3 text-center items-center">
                <div className="text-[#22D3EE]/70 mb-1">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <p className="text-xl md:text-2xl font-extralight bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent leading-snug">Comprometidos con tu éxito</p>
                <p className="text-white/90 text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-light leading-tight">Equipo joven, técnico, cercano</p>
                <p className="text-white/60 text-xs md:text-sm font-light leading-relaxed">
                  La tecnología es solo una parte de la ecuación. Nuestro equipo te acompaña, optimiza y mejora cada solución para que evolucione junto a tu negocio.
                </p>
              </div>

            </div>

            <p className="text-center text-white/65 text-sm md:text-base font-light leading-relaxed max-w-xl mx-auto mt-8 md:mt-10">
              Ayudamos a empresas en República Dominicana y Latinoamérica a automatizar su atención al cliente con tecnología que entiende el contexto real de cada conversación.
            </p>

            {/* Frase de cierre emocional */}
            <p className="text-center text-white/40 text-sm md:text-base font-extralight italic leading-relaxed mt-4 max-w-md mx-auto">
              "No vendemos tecnología. Resolvemos lo que te quita el sueño."
            </p>

            {/* CTA */}
            <button
              type="button"
              onClick={() => scrollToProgress(0.90)}
              className="mt-8 inline-flex items-center gap-3 px-8 py-3 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] text-white/50 hover:text-white/90 text-[10px] uppercase tracking-[0.4em] transition-all duration-300 pointer-events-auto"
            >
              Conoce nuestros servicios
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-4 h-4">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>

          </div>
        </motion.section>



        {/* TECNOLOGÍAS */}
        <section id="servicios" className="relative h-[150vh] w-full">
          <motion.div style={{ opacity: techTextOpacity, x: techMovement }} className="fixed z-50 flex flex-col pointer-events-none select-none px-6 top-[15%] md:top-[18%] xl:top-[35%] inset-x-0 items-center text-center md:inset-x-auto md:left-10 md:items-start md:text-left md:max-w-[800px]">
            <h3 className="text-white text-4xl sm:text-5xl xl:text-7xl font-extralight tracking-tight leading-[1.1]">
              Tecnologías<br/>
              <span className="bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent font-light">que utilizamos</span>
            </h3>
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 1.5, delay: 0.5 }} className="h-[1px] md:h-[2px] w-16 md:w-32 bg-gradient-to-r from-[#6366F1] via-[#22D3EE] to-transparent mt-6 origin-left opacity-60" />
          </motion.div>
        </section>

        <section className="relative h-[100vh] pointer-events-none" />

        {/* COMPETENCIA */}
        <motion.section id="nosotros" style={{ opacity: problemOpacity, y: problemY, display: problemDisplay }} className="fixed inset-0 z-[60] items-center justify-center px-6">
          <div className="w-full max-w-6xl mx-auto px-4 md:px-6">
            <div className="text-center mb-8 md:mb-16 select-none">
              <p className="text-[8px] md:text-[9px] uppercase tracking-[0.5em] text-[#22D3EE]/50 mb-4">Lo que nadie te dice</p>
              <h3 className="text-white text-4xl sm:text-5xl xl:text-6xl font-extralight tracking-tight leading-[1.1]">
                Tu competencia ya<br/>
                <span className="bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent font-light italic">se está automatizando</span>
              </h3>
            </div>
            <div className="md:hidden w-full pointer-events-auto">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-md px-7 py-10 min-h-[260px] flex flex-col justify-center text-center">
                <AnimatePresence mode="wait">
                  <motion.div key={activeIndex} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5 }} className="flex flex-col gap-4 items-center">
                    <div className="text-[#22D3EE]/40">{problems[activeIndex].icon}</div>
                    <p className="text-6xl font-extralight bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent leading-none">{problems[activeIndex].stat}</p>
                    <p className="text-white/80 text-[11px] uppercase tracking-widest font-medium">{problems[activeIndex].title}</p>
                    <p className="text-white/30 text-xs font-light leading-relaxed px-2">{problems[activeIndex].desc}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <div className="hidden md:grid md:grid-cols-4 gap-5 pointer-events-auto">
              {problems.map((item, i) => (
                <div key={i} className="relative rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-md p-6 flex flex-col gap-4 group">
                  <div className="text-[#22D3EE]/50 group-hover:text-[#22D3EE] transition-colors duration-500">{item.icon}</div>
                  <p className="text-4xl font-extralight bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent">{item.stat}</p>
                  <p className="text-white/80 text-[11px] uppercase tracking-[0.2em] font-light leading-tight">{item.title}</p>
                  <p className="text-white/30 text-xs font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <section className="relative h-[160vh] pointer-events-none" />

        {/* SERVICIOS */}
        <motion.section
          id="servicios-detalle"
          style={{ opacity: servicesOpacity, y: servicesY, display: servicesDisplay }}
          className="fixed inset-0 z-[65] flex items-center justify-center px-6"
        >
          <div id="servicios-detalle-anchor" className="absolute top-0 w-full h-1" />
          <div className="w-full max-w-6xl mx-auto flex flex-col">
            <div className="text-center mb-6 md:mb-10 select-none pointer-events-none">
              <p className="text-[8px] md:text-[9px] uppercase tracking-[0.5em] text-[#22D3EE]/50 mb-3">Lo que hacemos</p>
              <h2 className="text-white text-4xl md:text-5xl xl:text-6xl font-extralight tracking-tight leading-[1.1]">
                Automatización que<br/>
                <span className="bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent font-light italic">trabaja por ti</span>
              </h2>
            </div>
            <div className="md:hidden pointer-events-auto">
              <MobileCarousel onStart={openServiceForm} />
            </div>
            <div className="hidden md:grid md:grid-cols-3 gap-5 pointer-events-auto">
              {services.map((service, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="relative rounded-2xl p-6 flex flex-col gap-4 overflow-hidden cursor-default group"
                  style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(16px)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.06)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `inset 0 0 0 1px ${service.glowFrom}55`; }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'inset 0 0 0 1px rgba(255,255,255,0.06)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                  }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    e.currentTarget.style.background = `radial-gradient(circle at ${x}% ${y}%, ${service.glowFrom}18, rgba(255,255,255,0.02) 60%)`;
                  }}
                >
                  {service.tag && (
                    <span className="absolute top-4 right-4 text-[8px] uppercase tracking-[0.3em] text-[#22D3EE]/70 border border-[#22D3EE]/20 rounded-full px-2.5 py-1">
                      {service.tag}
                    </span>
                  )}
                  <div style={{ color: 'rgba(34,211,238,0.35)' }}>{service.icon}</div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-white text-base md:text-lg font-light tracking-tight">{service.title}</h3>
                    <p className="text-[#22D3EE]/50 text-[9px] uppercase tracking-[0.3em] font-light">{service.subtitle}</p>
                  </div>
                  <p className="text-white/30 text-xs leading-relaxed font-light flex-1">{service.desc}</p>
                  <ul className="flex flex-col gap-1.5">
                    {service.benefits.map((b, j) => (
                      <li key={j} className="flex items-center gap-2 text-white/35 text-[10px] font-light">
                        <span className="w-1 h-1 rounded-full shrink-0" style={{ background: service.glowFrom }} />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="h-[1px] bg-white/[0.05]" />
                  <div className="flex items-end justify-between">
                    <div className="flex flex-col gap-0.5">
                      <p className="text-[8px] uppercase tracking-[0.3em] text-white/25 font-light">Desde</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl md:text-3xl font-extralight" style={{ background: `linear-gradient(to right, ${service.glowFrom}, ${service.glowTo})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                          ${service.price}
                        </span>
                        <span className="text-white/25 text-[10px] font-light">/mes</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openServiceForm(service.title)}
                      className="text-[8px] uppercase tracking-[0.3em] text-white/30 hover:text-white/70 transition-colors duration-300 flex items-center gap-1"
                    >
                      Empezar
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3 h-3">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>


        {/* FOOTER */}
        <motion.footer
          style={{ opacity: footerOpacity, display: footerDisplay }}
          className="fixed inset-0 z-[70] items-center justify-center px-6 pointer-events-auto"
        >
          <Footer />
        </motion.footer>

        {/* Spacer final */}
        <section className="relative h-[350vh] pointer-events-none" />
      </div>

      {/* MODAL TECNOLOGÍA */}
      <AnimatePresence>
        {selectedTech && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[400] bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedTech(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-[401] flex items-center justify-center px-6 pointer-events-none"
            >
              <div
                className="relative w-full max-w-sm rounded-3xl p-7 flex flex-col gap-5 pointer-events-auto"
                style={{
                  background: 'rgba(8,8,12,0.85)',
                  backdropFilter: 'blur(32px)',
                  boxShadow: `inset 0 0 0 1px ${selectedTech.color}33, 0 0 60px ${selectedTech.color}15`,
                }}
              >
                <div
                  className="absolute inset-0 rounded-3xl pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at top left, ${selectedTech.color}12, transparent 60%)` }}
                />
                <button
                  onClick={() => setSelectedTech(null)}
                  className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/40 hover:text-white/80 hover:border-white/20 transition-all duration-200 active:scale-90"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5">
                    <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
                </button>
                <div className="flex items-center gap-4 relative z-10">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden shrink-0"
                    style={{
                      background: 'white',
                      boxShadow: `0 0 24px ${selectedTech.color}55`,
                      border: `1.5px solid ${selectedTech.color}66`,
                    }}
                  >
                    <img src={selectedTech.image} alt={selectedTech.name} className="w-10 h-10 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-white text-xl font-extralight tracking-wide">{selectedTech.name}</h3>
                    <div className="flex gap-1.5 mt-1.5 flex-wrap">
                      {selectedTech.tags?.map((tag: string) => (
                        <span
                          key={tag}
                          className="text-[8px] uppercase tracking-[0.25em] px-2 py-0.5 rounded-full font-light"
                          style={{
                            color: selectedTech.color,
                            background: `${selectedTech.color}18`,
                            border: `1px solid ${selectedTech.color}33`,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div
                  className="h-[1px] relative z-10"
                  style={{ background: `linear-gradient(to right, ${selectedTech.color}40, transparent)` }}
                />
                <p className="text-white/45 text-sm font-light leading-relaxed relative z-10">
                  {selectedTech.description}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* MODAL FORMULARIO DE SERVICIO */}
      <AnimatePresence>
        {isServiceFormOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[500] bg-black/70 backdrop-blur-md"
              onClick={closeServiceForm}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-[501] flex items-center justify-center px-4 py-8 pointer-events-none"
            >
              <div
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 md:p-8 pointer-events-auto"
                style={{
                  "--form-glow-from": formGlowFrom,
                  "--form-glow-to": formGlowTo,
                  background: "rgba(8,8,12,0.88)",
                  backdropFilter: "blur(32px)",
                  boxShadow: `inset 0 0 0 1px ${formGlowFrom}45, 0 0 80px ${formGlowFrom}24`,
                } as React.CSSProperties}
              >
                <div
                  className="absolute inset-0 rounded-3xl pointer-events-none"
                  style={{ background: `linear-gradient(135deg, ${formGlowFrom}18, transparent 45%, ${formGlowTo}14)` }}
                />

                <button
                  type="button"
                  onClick={closeServiceForm}
                  className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/45 hover:text-white/90 hover:border-white/20 transition-all duration-200 active:scale-90"
                  aria-label="Cerrar formulario"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>

                <div className="relative z-10 flex flex-col gap-6">
                  <div className="flex flex-col gap-3 pr-10">
                    <p
                      className="text-[8px] md:text-[9px] uppercase tracking-[0.5em]"
                      style={{ color: formGlowFrom }}
                    >
                      Solicitud de servicio
                    </p>
                    <h2 className="text-white text-3xl md:text-4xl font-extralight tracking-tight leading-tight">
                      Cuéntanos qué necesitas
                    </h2>
                    <p className="text-white/40 text-sm md:text-base font-light leading-relaxed">
                      Completa tu información y nuestro equipo revisará tu solicitud para identificar la mejor solución.
                    </p>

                    {formData.service && (
                      <div className="flex flex-col gap-3">
                        <div
                          className="w-fit rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.25em]"
                          style={{
                            borderColor: `${formGlowFrom}33`,
                            background: `${formGlowFrom}18`,
                            color: formGlowFrom,
                          }}
                        >
                          Plan elegido: {formData.service}
                        </div>

                        {currentService && (
                          <div
                            className="w-fit max-w-full rounded-2xl border px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3"
                            style={{
                              borderColor: `${formGlowFrom}26`,
                              background: `${formGlowFrom}10`,
                            }}
                          >
                            <div className="flex items-baseline gap-1.5 shrink-0">
                              <span className="text-[9px] uppercase tracking-[0.3em] text-white/35">
                                Desde
                              </span>
                              <span
                                className="text-xl font-light"
                                style={{ color: formGlowFrom }}
                              >
                                ${currentService.price}
                              </span>
                              <span className="text-white/30 text-[10px] font-light">/mes</span>
                            </div>

                            <div className="hidden sm:block w-[1px] h-6 bg-white/10" />

                            <p className="text-white/35 text-xs font-light leading-relaxed">
                              Precio referencial según las necesidades del proyecto.
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <form onSubmit={handleServiceSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase tracking-[0.3em] text-white/35">Nombre completo</label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleFormChange}
                        required
                        disabled={isSubmitting}
                        placeholder="Ej: Juan Pérez"
                        className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/20 outline-none focus:border-[var(--form-glow-from)] focus:bg-white/[0.06] transition-all disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase tracking-[0.3em] text-white/35">Correo</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleFormChange}
                        required
                        disabled={isSubmitting}
                        placeholder="cliente@email.com"
                        className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/20 outline-none focus:border-[var(--form-glow-from)] focus:bg-white/[0.06] transition-all disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase tracking-[0.3em] text-white/35">WhatsApp / Teléfono</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormChange}
                        required
                        disabled={isSubmitting}
                        placeholder="Ej: +1 809 000 0000"
                        className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/20 outline-none focus:border-[var(--form-glow-from)] focus:bg-white/[0.06] transition-all disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase tracking-[0.3em] text-white/35">Nombre del negocio</label>
                      <input
                        type="text"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleFormChange}
                        placeholder="Ej: Horizon Store"
                        className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/20 outline-none focus:border-[var(--form-glow-from)] focus:bg-white/[0.06] transition-all disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-[9px] uppercase tracking-[0.3em] text-white/35">Plan seleccionado</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleFormChange}
                        required
                        disabled={isSubmitting}
                        className="rounded-2xl border border-white/10 bg-[#08080c] px-4 py-3 text-sm text-white outline-none focus:border-[var(--form-glow-from)] focus:bg-[#0d0d14] transition-all disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <option value="">Selecciona un plan</option>
                        {services.map((service) => (
                          <option key={service.title} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-[9px] uppercase tracking-[0.3em] text-white/35">Mensaje</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleFormChange}
                        required
                        disabled={isSubmitting}
                        rows={5}
                        placeholder="Cuéntanos qué proceso deseas automatizar, qué necesitas mejorar y qué resultado esperas lograr..."
                        className="resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/20 outline-none focus:border-[var(--form-glow-from)] focus:bg-white/[0.06] transition-all disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    {formStatus && (
                      <div
                        className="md:col-span-2 rounded-2xl border px-4 py-3 text-xs font-light"
                        style={{
                          borderColor: `${formGlowFrom}33`,
                          background: `${formGlowFrom}18`,
                          color: formGlowFrom,
                        }}
                      >
                        {formStatus}
                      </div>
                    )}

                    <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between pt-2">
                      <p className="text-white/25 text-[11px] font-light leading-relaxed">
                        Usaremos esta información para entender mejor tu negocio y preparar una recomendación inicial.
                      </p>

                      <button
                        type="submit"
                        disabled={isSubmitting || isSubmitSuccessful}
                        className="relative shrink-0 px-8 py-3 rounded-full overflow-hidden active:scale-95 transition-transform disabled:cursor-not-allowed disabled:opacity-80"
                      >
                        <div className="absolute inset-0 rounded-full opacity-90" style={{ background: `linear-gradient(to right, ${formGlowFrom}, ${formGlowTo})` }} />
                        <span className="relative z-10 whitespace-nowrap text-[10px] uppercase tracking-[0.3em] text-white font-light">
                          {isSubmitting ? "Enviando..." : isSubmitSuccessful ? "Solicitud enviada" : "Enviar solicitud"}
                        </span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <ServicesToast visible={servicesVisible} />
    </main>
  );
}

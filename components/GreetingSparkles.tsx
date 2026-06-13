'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GREETINGS = ['Hola', 'Hello', 'Bonjour', 'Ciao', 'Olá', '안녕하세요', 'こんにちは', 'Aloha', 'Salut', 'Hej', '你好'];

export default function GreetingSparkles() {
  const [currentGreeting, setCurrentGreeting] = useState<{ id: number; x: number; y: number; text: string } | null>(null);
  const [isActive, setIsActive] = useState(true);
  const lastPos = useRef({ x: 0, y: 0 });
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const checkStatus = () => {
      const isPC = window.innerWidth > 768;
      const isHero = window.scrollY < 600;
      setIsActive(isPC && isHero);
    };

    window.addEventListener('scroll', checkStatus);
    window.addEventListener('resize', checkStatus);
    checkStatus();

    return () => {
      window.removeEventListener('scroll', checkStatus);
      window.removeEventListener('resize', checkStatus);
    };
  }, []);

  const addSparkle = (e: React.MouseEvent) => {
    if (!isActive) return;

    // --- LÓGICA DE EXCLUSIÓN CENTRAL ---
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    // Definimos un radio de "paz" alrededor del centro (Logo y Botón)
    // 300px de ancho y 400px de alto aprox.
    const deadzoneWidth = 350; 
    const deadzoneHeight = 450;

    const isInDeadzone = 
      Math.abs(e.clientX - centerX) < (deadzoneWidth / 2) && 
      Math.abs(e.clientY - centerY) < (deadzoneHeight / 2);

    if (isInDeadzone) return; 
    // -----------------------------------

    const dist = Math.hypot(e.clientX - lastPos.current.x, e.clientY - lastPos.current.y);
    if (dist < 35) return; 

    lastPos.current = { x: e.clientX, y: e.clientY };

    if (timerRef.current) clearTimeout(timerRef.current);

    setCurrentGreeting({
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
      text: GREETINGS[Math.floor(Math.random() * GREETINGS.length)],
    });

    timerRef.current = setTimeout(() => {
      setCurrentGreeting(null);
    }, 1200); 
  };

  return (
    <div 
      onMouseMove={addSparkle} 
      className={`fixed inset-0 z-[9999] overflow-hidden bg-transparent transition-opacity duration-500 ${
        isActive ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <AnimatePresence mode="popLayout"> 
        {currentGreeting && (
          <motion.span
            key={currentGreeting.id}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: -40 }}
            exit={{ 
              opacity: 0, 
              scale: 1.1, 
              y: -70, 
              filter: 'blur(10px)',
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{
              left: currentGreeting.x,
              top: currentGreeting.y,
              position: 'absolute',
              transform: 'translate(-50%, -50%)',
            }}
            className="text-white font-extralight text-[10px] md:text-[11px] tracking-[1.2em] uppercase pointer-events-none drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]"
          >
            {currentGreeting.text}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
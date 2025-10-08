import { motion } from "framer-motion";

import { useEffect, useState } from 'react';

interface Dot {
  id: number;
  x: number;
  y: number;
  opacity: number;
  delay: number;
}

export function MatrixBackground() {
  const [dots, setDots] = useState<Dot[]>([]);

  useEffect(() => {
    const generateDots = () => {
      const newDots: Dot[] = [];
      const spacing = window.innerWidth < 768 ? 60 : 50;
      const rows = Math.floor(window.innerHeight / spacing);
      const cols = Math.floor(window.innerWidth / spacing);

      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          newDots.push({
            id: i * cols + j,
            x: j * spacing + spacing / 2,
            y: i * spacing + spacing / 2,
            opacity: Math.random() * 0.5 + 0.1,
            delay: Math.random() * 2
          });
        }
      }
      setDots(newDots);
    };

    generateDots();
    window.addEventListener('resize', generateDots);
    return () => window.removeEventListener('resize', generateDots);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <svg className="w-full h-full">
        {dots.map((dot) => (
          <motion.circle
            key={dot.id}
            cx={dot.x}
            cy={dot.y}
            r="2"
            fill="currentColor"
            className="text-primary/20 dark:text-primary-foreground/20"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [dot.opacity, dot.opacity * 0.3, dot.opacity],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: dot.delay,
              ease: "easeInOut"
            }}
          />
        ))}
      </svg>
      
      {Array.from({ length: window.innerWidth < 768 ? 5 : 10 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent"
          style={{
            left: `${Math.random() * 100}%`,
            height: '200px'
          }}
          initial={{ y: -200, opacity: 0 }}
          animate={{ 
            y: window.innerHeight + 200,
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
}
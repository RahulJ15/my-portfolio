import { motion } from "framer-motion";

import {
   useEffect, useState } from 'react';

interface FloatingCard {
  image: string;
  text: string;
  onClick?: () => void;
}

interface FloatingCardsProps {
  items: FloatingCard[];
  textColor?: string;
  font?: string;
  disabled?: boolean;
}

const FONT_FAMILY = "'Apple Garamond ITC', Georgia, serif";

export default function FloatingCards({ 
  items, 
  textColor = '#000000', 
  font = `bold 32px ${FONT_FAMILY}`,
  disabled = false 
}: FloatingCardsProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const displayItems = items.slice(0, 3);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="flex gap-8 md:gap-12 lg:gap-16 items-center justify-center flex-wrap">
        {displayItems.map((item, index) => (
          <motion.div
            key={index}
            className="relative cursor-pointer group"
            initial={{ opacity: 0, y: 100, rotateY: -15 }}
            animate={{ 
              opacity: 1, 
              y: [0, -15, 0],
              x: [0, Math.sin(index * 2) * 8, 0],
              rotateY: 0,
              rotateZ: [0, Math.sin(index) * 1.5, 0],
              scale: hoveredIndex === index ? 1.08 : 1
            }}
            transition={{ 
              duration: 0.8, 
              delay: index * 0.2,
              scale: { duration: 0.3 },
              y: { duration: 3 + index * 0.5, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 4 + index * 0.3, repeat: Infinity, ease: "easeInOut" },
              rotateZ: { duration: 5 + index * 0.4, repeat: Infinity, ease: "easeInOut" }
            }}
            whileHover={{ 
              rotateY: 5,
              z: 50
            }}
            onHoverStart={() => !disabled && setHoveredIndex(index)}
            onHoverEnd={() => setHoveredIndex(null)}
            onClick={() => !disabled && item.onClick?.()}
            style={{
              perspective: '1000px',
              transformStyle: 'preserve-3d'
            }}
          >

            <div className="relative w-[230px] h-[288px] sm:w-[259px] sm:h-[346px] md:w-[288px] md:h-[396px] rounded-2xl overflow-hidden shadow-2xl">
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ 
                  backgroundImage: `url(${item.image})`,
                  filter: 'brightness(0.7)'
                }}
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Blue Glow Effect with Breathing */}
              <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.3) 0%, transparent 50%)',
                  boxShadow: hoveredIndex === index 
                    ? '0 0 40px rgba(59, 130, 246, 0.6), 0 0 80px rgba(59, 130, 246, 0.4), inset 0 0 20px rgba(59, 130, 246, 0.2)'
                    : '0 0 0px rgba(59, 130, 246, 0)',
                }}
                animate={{
                  opacity: hoveredIndex === index ? 1 : [0, 0.1, 0], // Subtle breathing glow
                }}
                transition={{ 
                  duration: 0.3,
                  opacity: hoveredIndex === index ? { duration: 0.3 } : { 
                    duration: 4 + index * 0.6, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }
                }}
              />
              
              {/* Animated border glow */}
              <motion.div
                className="absolute inset-0 rounded-2xl border-2"
                style={{
                  borderColor: hoveredIndex === index ? 'rgba(59, 130, 246, 0.8)' : 'transparent',
                  boxShadow: hoveredIndex === index 
                    ? 'inset 0 0 30px rgba(59, 130, 246, 0.3)' 
                    : 'none'
                }}
                animate={{
                  borderColor: hoveredIndex === index ? 'rgba(59, 130, 246, 0.8)' : 'transparent',
                }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Blob-like animation overlay */}
              {hoveredIndex === index && (
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-30"
                  style={{
                    background: `radial-gradient(circle at ${Math.random() * 100}% ${Math.random() * 100}%, rgba(59, 130, 246, 0.4) 0%, transparent 50%)`
                  }}
                  animate={{
                    background: [
                      `radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.4) 0%, transparent 50%)`,
                      `radial-gradient(circle at 80% 30%, rgba(59, 130, 246, 0.4) 0%, transparent 50%)`,
                      `radial-gradient(circle at 30% 80%, rgba(59, 130, 246, 0.4) 0%, transparent 50%)`,
                      `radial-gradient(circle at 70% 70%, rgba(59, 130, 246, 0.4) 0%, transparent 50%)`,
                      `radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.4) 0%, transparent 50%)`
                    ]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              )}
              
              {/* Text Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                <motion.h3 
                  className="text-white font-bold text-xl md:text-2xl lg:text-3xl drop-shadow-lg"
                  style={{ 
                    fontFamily: "'Apple Garamond ITC', Georgia, serif",
                    textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                  }}
                  animate={{
                    scale: hoveredIndex === index ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {item.text}
                </motion.h3>
                
                {/* Click indicator */}
                <motion.p 
                  className="text-white/80 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}
                >
                  Click to explore
                </motion.p>
              </div>
              
              {/* Floating particles effect on hover */}
              {hoveredIndex === index && (
                <>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-60"
                      style={{
                        left: `${20 + i * 15}%`,
                        top: `${20 + (i % 3) * 20}%`,
                      }}
                      animate={{
                        y: [-10, -30, -10],
                        x: [0, Math.sin(i) * 20, 0],
                        opacity: [0.6, 0.2, 0.6],
                        scale: [1, 1.5, 1]
                      }}
                      transition={{
                        duration: 2 + i * 0.3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </>
              )}
            </div>
            
            {/* Floating Shadow */}
            <motion.div
              className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-48 h-6 bg-black/20 rounded-full blur-lg"
              animate={{
                scale: hoveredIndex === index ? 1.2 : [1, 0.9, 1],
                opacity: hoveredIndex === index ? 0.4 : [0.2, 0.15, 0.2],
                x: [0, Math.sin(index * 2) * 5, 0] // Shadow follows the card movement
              }}
              transition={{ 
                duration: 0.3,
                scale: hoveredIndex === index ? { duration: 0.3 } : { 
                  duration: 3 + index * 0.5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                },
                opacity: hoveredIndex === index ? { duration: 0.3 } : { 
                  duration: 3 + index * 0.5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                },
                x: { 
                  duration: 4 + index * 0.3, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }
              }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
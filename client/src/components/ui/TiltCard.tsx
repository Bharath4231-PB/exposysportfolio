import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  tiltMaxAngleX?: number;
  tiltMaxAngleY?: number;
  perspective?: number;
  scale?: number;
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

export default function TiltCard({
  children,
  tiltMaxAngleX = 12,
  tiltMaxAngleY = 12,
  perspective = 1000,
  scale = 1.02,
  className = '',
  onClick,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse positions within the card
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  // Smooth springs
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Maps from normalized range [0, 1] to rotate angle range
  const rotateX = useTransform(springY, [0, 1], [tiltMaxAngleX, -tiltMaxAngleX]);
  const rotateY = useTransform(springX, [0, 1], [-tiltMaxAngleY, tiltMaxAngleY]);
  
  // Maps to scale
  const cardScale = useSpring(1, springConfig);

  // Maps to glare opacity & coordinates
  const glareOpacity = useMotionValue(0);
  const glareX = useTransform(springX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(springY, [0, 1], ['0%', '100%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalized position from center of card
    const x = (e.clientX - rect.left) / width;
    const y = (e.clientY - rect.top) / height;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    cardScale.set(scale);
    glareOpacity.set(0.15);
  };

  const handleMouseLeave = () => {
    cardScale.set(1);
    mouseX.set(0.5);
    mouseY.set(0.5);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        perspective: `${perspective}px`,
        rotateX,
        rotateY,
        scale: cardScale,
      }}
      className={`relative overflow-hidden transition-shadow duration-300 ${className}`}
      onClick={onClick}
    >
      {/* Glare overlay */}
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle 200px at ${glareX} ${glareY}, rgba(255, 255, 255, 0.4), transparent)`,
          opacity: glareOpacity,
          pointerEvents: 'none',
          zIndex: 99,
        }}
      />
      
      {/* Dynamic light glowing border effect */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          border: '1.5px solid transparent',
          background: `radial-gradient(circle 250px at ${glareX} ${glareY}, var(--color-primary), transparent 80%) border-box`,
          WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          pointerEvents: 'none',
          zIndex: 10,
          opacity: useTransform(glareOpacity, [0, 0.15], [0.15, 0.7]),
        }}
      />
      
      {/* Content wrapper with preserve-3d for floating text details */}
      <div style={{ transform: 'translateZ(10px)' }} className="h-full w-full">
        {children}
      </div>
    </motion.div>
  );
}

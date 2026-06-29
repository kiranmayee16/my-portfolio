import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const TiltCard = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const rX = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -12;
    const rY = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 12;
    setRotateX(rX);
    setRotateY(rY);
  };

  return (
    <motion.div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={() => { setRotateX(0); setRotateY(0); }}
      animate={{ rotateX, rotateY }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{ perspective: 1000, transformStyle: 'preserve-3d' }} className={`will-change-transform ${className}`}>
      <div style={{ transform: 'translateZ(30px)', height: '100%' }}>{children}</div>
    </motion.div>
  );
};
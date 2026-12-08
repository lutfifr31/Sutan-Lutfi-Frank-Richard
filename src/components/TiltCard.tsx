import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { DarkShowcaseCard } from '../types/portfolio';
import { ArtworkCanvas } from './ArtworkCanvas';

interface TiltCardProps {
  card: DarkShowcaseCard;
}

export const TiltCard = ({ card }: TiltCardProps) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 240, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 240, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ['9deg', '-9deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-9deg', '9deg']);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        borderColor: hovered ? card.borderHover : 'rgba(242, 242, 240, 0.16)',
        boxShadow: hovered ? `0 24px 60px -16px ${card.glow}` : 'none',
      }}
      className="relative bg-[#111111] border p-5 transition-colors duration-300 select-none"
    >
      <div className="font-mono-tech text-[11px] tracking-widest text-[#F2F2F0]/60 mb-4">
        {card.badge}
      </div>

      <div className="w-full aspect-[4/3] overflow-hidden border border-[#F2F2F0]/15 mb-5 bg-[#0D0D0D]">
        <ArtworkCanvas artKey={card.artKey} width={600} height={450} />
      </div>

      <h3 className="font-display text-xl font-bold tracking-tight text-[#F2F2F0] mb-1.5">
        {card.title}
      </h3>
      <p className="font-mono-tech text-xs text-[#F2F2F0]/65">{card.subtitle}</p>
    </motion.div>
  );
};
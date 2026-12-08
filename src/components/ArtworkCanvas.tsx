import { useEffect, useRef } from 'react';
import { renderAbstractArtworkToCanvas } from '../utils/artworkRenderer';

interface ArtworkCanvasProps {
  artKey: string;
  width?: number;
  height?: number;
  className?: string;
}

export const ArtworkCanvas = ({
  artKey,
  width = 640,
  height = 480,
  className = 'w-full h-full object-cover',
}: ArtworkCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const target = canvasRef.current;
    if (!target) return;

    const generated = renderAbstractArtworkToCanvas(artKey, width, height);
    target.width = width;
    target.height = height;
    const ctx = target.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(generated, 0, 0);
    }
  }, [artKey, width, height]);

  return <canvas ref={canvasRef} className={className} />;
};
import React, { useEffect, useRef } from 'react';

interface ParticleCanvasProps {
  className?: string;
  particleCount?: number;
  interactive?: boolean;
  colorMode?: 'multi' | 'cyan' | 'light';
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({
  className = 'absolute inset-0 pointer-events-none z-0',
  particleCount = 60,
  interactive = true,
  colorMode = 'multi',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const mouse = {
      x: -1000,
      y: -1000,
      radius: 140,
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    if (interactive && canvas.parentElement) {
      canvas.parentElement.addEventListener('mousemove', handleMouseMove);
      canvas.parentElement.addEventListener('mouseleave', handleMouseLeave);
    }

    const colorPalette =
      colorMode === 'light'
        ? [
            { fill: 'rgba(2, 132, 199, 0.7)', glow: '#0284c7' }, // Sky
            { fill: 'rgba(147, 51, 234, 0.7)', glow: '#9333ea' }, // Purple
            { fill: 'rgba(219, 39, 119, 0.7)', glow: '#db2777' }, // Pink
            { fill: 'rgba(13, 148, 136, 0.7)', glow: '#0d9488' }, // Teal
          ]
        : [
            { fill: 'rgba(56, 189, 248, 0.9)', glow: '#38bdf8' }, // Neon Cyan
            { fill: 'rgba(168, 85, 247, 0.9)', glow: '#a855f7' }, // Neon Purple
            { fill: 'rgba(244, 63, 94, 0.9)', glow: '#f43f5e' }, // Neon Rose
            { fill: 'rgba(52, 211, 153, 0.9)', glow: '#34d399' }, // Emerald
            { fill: 'rgba(251, 191, 36, 0.9)', glow: '#fbbf24' }, // Gold Amber
          ];

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: { fill: string; glow: string };
      pulseSpeed: number;
      pulseAngle: number;
    }

    const particles: Particle[] = [];
    const count = Math.min(particleCount, Math.floor((width * height) / 14000) + 25);

    for (let i = 0; i < count; i++) {
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        size: Math.random() * 2.8 + 1.2,
        color,
        pulseSpeed: Math.random() * 0.04 + 0.02,
        pulseAngle: Math.random() * Math.PI * 2,
      });
    }

    // Packets traveling along network lines
    interface SignalPacket {
      fromIndex: number;
      toIndex: number;
      progress: number;
      speed: number;
      color: string;
    }
    const signalPackets: SignalPacket[] = [];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.pulseAngle += p.pulseSpeed;

        // Bounce on borders
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Mouse interaction
        if (interactive) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            p.x -= (dx / dist) * force * 2.0;
            p.y -= (dy / dist) * force * 2.0;
          }
        }

        const currentSize = p.size + Math.sin(p.pulseAngle) * 0.6;

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.5, currentSize), 0, Math.PI * 2);
        ctx.fillStyle = p.color.fill;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color.glow;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Connect with other particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = 135;
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);

            // Dynamic gradient line between node colors
            const grad = ctx.createLinearGradient(p.x, p.y, p2.x, p2.y);
            grad.addColorStop(0, p.color.glow);
            grad.addColorStop(1, p2.color.glow);

            ctx.strokeStyle = grad;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1.1;
            ctx.stroke();
            ctx.globalAlpha = 1.0;

            // Spawn dynamic laser packets
            if (Math.random() < 0.0012 && signalPackets.length < 12) {
              signalPackets.push({
                fromIndex: i,
                toIndex: j,
                progress: 0,
                speed: 0.018 + Math.random() * 0.025,
                color: p.color.glow,
              });
            }
          }
        }
      }

      // Draw active signal packets traveling between connected nodes
      for (let k = signalPackets.length - 1; k >= 0; k--) {
        const sp = signalPackets[k];
        const p1 = particles[sp.fromIndex];
        const p2 = particles[sp.toIndex];

        if (!p1 || !p2) {
          signalPackets.splice(k, 1);
          continue;
        }

        sp.progress += sp.speed;
        if (sp.progress >= 1) {
          signalPackets.splice(k, 1);
          continue;
        }

        const currX = p1.x + (p2.x - p1.x) * sp.progress;
        const currY = p1.y + (p2.y - p1.y) * sp.progress;

        ctx.beginPath();
        ctx.arc(currX, currY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = sp.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (interactive && canvas.parentElement) {
        canvas.parentElement.removeEventListener('mousemove', handleMouseMove);
        canvas.parentElement.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [colorMode, particleCount, interactive]);

  return <canvas ref={canvasRef} className={className} />;
};

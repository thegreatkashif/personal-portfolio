import { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

export function startTopologyCanvas(canvas: HTMLCanvasElement, view: Window = window) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motionPreference = view.matchMedia('(prefers-reduced-motion: reduce)');

  let width = 0;
  let height = 0;
  let nodes: NodePoint[] = [];
  let animationId: number | null = null;
  const nodeCount = 28;
  const mouse: { x: number | null; y: number | null; radius: number } = {
    x: null,
    y: null,
    radius: 115,
  };

  const createNodes = () => {
    nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2 + 1.5,
        color: i % 4 === 0 ? '#f43f5e' : i % 3 === 0 ? '#06b6d4' : '#8b5cf6',
      });
    }
  };

  const resize = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const dpr = Math.min(view.devicePixelRatio || 1, 2);
    width = parent.clientWidth;
    height = parent.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createNodes();
  };

  const handleMouseMove = (e: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  };

  const handleMouseLeave = () => {
    mouse.x = null;
    mouse.y = null;
  };

  const drawFrame = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 85) {
          ctx.strokeStyle = `rgba(139, 92, 246, ${Math.max(0.06, 1 - (dist / 85) * 0.85)})`;
          ctx.lineWidth = 0.65;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }

      if (mouse.x !== null && mouse.y !== null) {
        const mdx = nodes[i].x - mouse.x;
        const mdy = nodes[i].y - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < mouse.radius) {
          ctx.strokeStyle = `rgba(244, 63, 94, ${1 - mdist / mouse.radius})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = nodes[i].color;
      ctx.beginPath();
      ctx.arc(nodes[i].x, nodes[i].y, nodes[i].radius, 0, Math.PI * 2);
      ctx.fill();

      if (!motionPreference.matches) {
        nodes[i].x += nodes[i].vx;
        nodes[i].y += nodes[i].vy;

        if (nodes[i].x < 0 || nodes[i].x > width) nodes[i].vx *= -1;
        if (nodes[i].y < 0 || nodes[i].y > height) nodes[i].vy *= -1;
      }
    }

    if (!motionPreference.matches) {
      animationId = view.requestAnimationFrame(drawFrame);
    }
  };

  const redraw = () => {
    if (animationId !== null) view.cancelAnimationFrame(animationId);
    animationId = null;
    drawFrame();
  };

  const handleResize = () => {
    resize();
    // Resetting dimensions clears the bitmap, including static reduced-motion frames.
    redraw();
  };

  canvas.addEventListener('mousemove', handleMouseMove);
  canvas.addEventListener('mouseleave', handleMouseLeave);
  view.addEventListener('resize', handleResize);
  motionPreference.addEventListener('change', redraw);

  handleResize();

  return () => {
    if (animationId !== null) view.cancelAnimationFrame(animationId);
    canvas.removeEventListener('mousemove', handleMouseMove);
    canvas.removeEventListener('mouseleave', handleMouseLeave);
    view.removeEventListener('resize', handleResize);
    motionPreference.removeEventListener('change', redraw);
  };
}

export function TopologyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (canvasRef.current) return startTopologyCanvas(canvasRef.current);
  }, []);

  return (
    <div className="w-full max-w-md aspect-square relative rounded-2xl bg-[#100e18] border border-[#232038] p-3 overflow-hidden shadow-2xl glow-hover">
      <canvas
        ref={canvasRef}
        aria-label="Interactive network topology visualization"
        className="absolute inset-0 w-full h-full pointer-events-auto"
      />

      <div className="relative z-10 w-full h-full border border-[#232038]/60 rounded-xl bg-[#07060b]/75 backdrop-blur-sm p-5 flex flex-col justify-between pointer-events-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-[#8b5cf6] animate-ping" />
            <span className="text-slate-300">NODE_01 :: KASHIF</span>
          </span>
          <span>REV 2.827 // SRM</span>
        </div>

        <div className="my-auto text-center relative py-6">
          <div className="mx-auto w-24 h-24 rounded-full border border-dashed border-[#8b5cf6]/60 flex items-center justify-center relative animate-spin-slow">
            <div className="w-16 h-16 rounded-full border border-[#f43f5e]/40" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center -translate-y-7">
            <div className="w-12 h-12 rounded-full bg-[#8b5cf6]/20 border border-[#8b5cf6] flex items-center justify-center font-mono text-[#8b5cf6] font-bold text-lg shadow-inner">
              KR
            </div>
          </div>

          <div className="mt-4 font-mono text-xs text-white font-semibold tracking-wide">
            Kashif Rather
          </div>
          <div className="text-[10px] font-mono text-slate-400">Systems &amp; Security Lead</div>
          <div className="text-[9px] font-mono text-slate-500">Univ. of Kashmir · &apos;27</div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
          <div className="p-2 rounded bg-[#13111f]/90 border border-[#232038] text-slate-300">
            <span className="text-slate-500 block text-[8px]">SPECIALTY</span>
            Firmware &amp; Kernels
          </div>
          <div className="p-2 rounded bg-[#13111f]/90 border border-[#232038] text-slate-300">
            <span className="text-slate-500 block text-[8px]">EXECUTIVE</span>
            Zykash Pharma
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#232038]/40 text-[9px] font-mono text-slate-500">
          <span>FPGA / ARM / LINUX</span>
          <span className="text-[#10b981]">ONLINE // 60 FPS</span>
        </div>
      </div>
    </div>
  );
}

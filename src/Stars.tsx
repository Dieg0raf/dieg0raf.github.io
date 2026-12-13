import { useEffect, useRef } from "react";

// Faint drifting dots behind the page. A few are orange to match the YC tag.
// They shift slightly with the cursor and hold still for "reduce motion".
export default function Stars() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, mx = 0, my = 0, t = 0, raf = 0;
    let stars: { x: number; y: number; z: number; vx: number; vy: number; p: number; orange: boolean }[] = [];

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.round((w * h) / 5200) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random(),
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        p: Math.random() * Math.PI * 2,
        orange: Math.random() < 0.04,
      }));
    }

    function draw() {
      t++;
      ctx.clearRect(0, 0, w, h);
      const px = mx / w - 0.5, py = my / h - 0.5;
      for (const s of stars) {
        if (!still) {
          s.x += s.vx * (0.3 + s.z);
          s.y += s.vy * (0.3 + s.z) - 0.04 * s.z;
          if (s.y < -5) s.y = h + 5;
          if (s.y > h + 5) s.y = -5;
          if (s.x < -5) s.x = w + 5;
          if (s.x > w + 5) s.x = -5;
        }
        const twinkle = still ? 1 : 0.55 + 0.45 * Math.sin(t * 0.02 + s.p);
        ctx.fillStyle = s.orange
          ? `rgba(232,89,12,${0.55 * twinkle})`
          : `rgba(60,60,56,${(0.1 + 0.22 * s.z) * twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x - px * 14 * s.z, s.y - py * 14 * s.z, 0.5 + s.z * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!still) raf = requestAnimationFrame(draw);
    }

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (still) draw();
    };

    resize();
    mx = w / 2;
    my = h / 2;
    draw();
    const onResize = () => {
      resize();
      if (still) draw();
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="stars" aria-hidden="true" />;
}

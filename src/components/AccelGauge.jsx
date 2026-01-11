import { useEffect, useRef, useState } from "react";

export default function AccelGauge() {
  const canvasRef = useRef(null);
  const prev = useRef(0);
  const [value, setValue] = useState(0);

  const max = 10;

  const getColor = v => {
    if (v < 3) return "#22c55e";
    if (v < 7) return "#38bdf8";
    return "#ef4444";
  };

  // Fake data
  useEffect(() => {
    const i = setInterval(() => {
      setValue(Math.random() * max);
    }, 1500);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const duration = 650;
    let start = null;

    const lerp = (a, b, t) => a + (b - a) * t;

    const draw = (ts, target) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const v = lerp(prev.current, target, p);
      const safeValue = Math.min(Math.max(v, 0), max);
      const color = getColor(safeValue);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height * 0.74;
      const r = Math.min(canvas.width, canvas.height) * 0.48;

      /* ====== القوس ====== */
      const GAP = Math.PI * 0.12;
      const START = Math.PI + GAP;
      const END = Math.PI * 2 - GAP;
      const angle = START + (safeValue / max) * (END - START);

      // Background Arc
      ctx.beginPath();
      ctx.arc(cx, cy, r, START, END);
      ctx.lineWidth = 18;
      ctx.strokeStyle = "#1e293b";
      ctx.lineCap = "round";
      ctx.stroke();

      // Active Arc
      ctx.beginPath();
      ctx.arc(cx, cy, r, START, angle);
      ctx.strokeStyle = color;
      ctx.lineWidth = 18;
      ctx.lineCap = "round";
      ctx.stroke();

      /* ====== Needle ====== */
      const nx = cx + Math.cos(angle) * r * 0.65;
      const ny = cy + Math.sin(angle) * r * 0.65;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(nx, ny);
      ctx.lineWidth = 4;
      ctx.strokeStyle = color;
      ctx.lineCap = "round";
      ctx.stroke();

      // Center Dot
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      /* ====== Value Text فوق القوس مع مسافة بسيطة ====== */
      ctx.fillStyle = "#fff";
      ctx.font = `${Math.round(canvas.height * 0.22)}px Segoe UI`;
      ctx.textAlign = "center";
      ctx.fillText(safeValue.toFixed(1), cx, cy - r - 20); // مسافة 20px فوق القوس

      /* ====== Unit Text أسفل القيمة مع نفس المسافة ====== */
      ctx.fillStyle = "#94a3b8";
      ctx.font = `${Math.round(canvas.height * 0.055)}px Segoe UI`;
      ctx.fillText("m/s²", cx, cy - r + 20);

      if (p < 1) requestAnimationFrame(t => draw(t, target));
      else prev.current = target;
    };

    const resize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
      start = null;
      requestAnimationFrame(t => draw(t, value));
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [value]);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}

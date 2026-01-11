import { useEffect, useRef, useState } from "react";

export default function SpeedOnlyGauge() {
  const canvasRef = useRef(null);
  const prev = useRef(0);
  const [value, setValue] = useState(0);

  const max = 40;

  const getColor = v => {
    if (v < 15) return "#22c55e";
    if (v < 28) return "#38bdf8";
    return "#ef4444";
  };

  // Fake data
  useEffect(() => {
    const i = setInterval(() => {
      setValue(8 + Math.random() * 30);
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
      const GAP = Math.PI * 0.1;
      const START = Math.PI + GAP;
      const END = Math.PI * 2 - GAP;

      const angle = START + (safeValue / max) * (END - START);

      // Background Arc
      ctx.beginPath();
      ctx.arc(cx, cy, r, START, END);
      ctx.lineWidth = 22;
      ctx.strokeStyle = "#1e293b";
      ctx.lineCap = "round";
      ctx.stroke();

      // Active Arc
      ctx.beginPath();
      ctx.arc(cx, cy, r, START, angle);
      ctx.strokeStyle = color;
      ctx.lineWidth = 22;
      ctx.lineCap = "round";
      ctx.stroke();

      // Needle
      const nx = cx + Math.cos(angle) * r * 0.62;
      const ny = cy + Math.sin(angle) * r * 0.62;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(nx, ny);
      ctx.lineWidth = 4;
      ctx.strokeStyle = color;
      ctx.lineCap = "round";
      ctx.stroke();

      // Center Dot
      ctx.beginPath();
      ctx.arc(cx, cy, 7, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      /* ====== Value Text فوق القوس (مسافة مظبوطة) ====== */
      const valueY = cy - r - Math.round(canvas.height * 0.07); // مسافة محسوبة ديناميكي
      ctx.fillStyle = "#fff";
      ctx.font = `${Math.round(canvas.height * 0.18)}px Segoe UI`;
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.shadowColor = "rgba(0,0,0,0.25)";
      ctx.shadowBlur = 4;
      ctx.fillText(safeValue.toFixed(1), cx, valueY);
      ctx.shadowBlur = 0;

      /* ====== Unit Text أسفل الرقم مباشرة ====== */
      ctx.fillStyle = "#94a3b8";
      ctx.font = `${Math.round(canvas.height * 0.055)}px Segoe UI`;
      ctx.textBaseline = "top";
      ctx.fillText("km/h", cx, valueY + 32); // شوية تحت الرقم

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
